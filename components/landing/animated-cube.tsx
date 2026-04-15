"use client";

import { useEffect, useRef } from "react";

export function AnimatedCube() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const chars = "░▒▓█▀▄▌▐│─┤├┴┬╭╮╰╯";
    let time = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener("resize", resize);

    // Cube vertices (centered at origin, size 2)
    const vertices = [
      { x: -1, y: -1, z: -1 }, // 0: back bottom left
      { x: 1, y: -1, z: -1 },  // 1: back bottom right
      { x: 1, y: 1, z: -1 },   // 2: back top right
      { x: -1, y: 1, z: -1 },  // 3: back top left
      { x: -1, y: -1, z: 1 },  // 4: front bottom left
      { x: 1, y: -1, z: 1 },   // 5: front bottom right
      { x: 1, y: 1, z: 1 },    // 6: front top right
      { x: -1, y: 1, z: 1 },   // 7: front top left
    ];

    // Edges connecting vertices
    const edges = [
      // Back face
      [0, 1], [1, 2], [2, 3], [3, 0],
      // Front face
      [4, 5], [5, 6], [6, 7], [7, 4],
      // Connecting edges
      [0, 4], [1, 5], [2, 6], [3, 7],
    ];

    // Faces for filling with points
    const faces = [
      [0, 1, 2, 3], // Back
      [4, 5, 6, 7], // Front
      [0, 1, 5, 4], // Bottom
      [2, 3, 7, 6], // Top
      [0, 3, 7, 4], // Left
      [1, 2, 6, 5], // Right
    ];

    const rotateY = (point: { x: number; y: number; z: number }, angle: number) => ({
      x: point.x * Math.cos(angle) - point.z * Math.sin(angle),
      y: point.y,
      z: point.x * Math.sin(angle) + point.z * Math.cos(angle),
    });

    const rotateX = (point: { x: number; y: number; z: number }, angle: number) => ({
      x: point.x,
      y: point.y * Math.cos(angle) - point.z * Math.sin(angle),
      z: point.y * Math.sin(angle) + point.z * Math.cos(angle),
    });

    const rotateZ = (point: { x: number; y: number; z: number }, angle: number) => ({
      x: point.x * Math.cos(angle) - point.y * Math.sin(angle),
      y: point.x * Math.sin(angle) + point.y * Math.cos(angle),
      z: point.z,
    });

    const render = () => {
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const scale = Math.min(rect.width, rect.height) * 0.35;

      ctx.font = "18px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const points: { x: number; y: number; z: number; char: string }[] = [];

      // Generate points along edges
      edges.forEach(([i, j]) => {
        const v1 = vertices[i];
        const v2 = vertices[j];

        for (let t = 0; t <= 1; t += 0.05) {
          let point = {
            x: v1.x + (v2.x - v1.x) * t,
            y: v1.y + (v2.y - v1.y) * t,
            z: v1.z + (v2.z - v1.z) * t,
          };

          // Apply rotations
          point = rotateY(point, time * 0.4);
          point = rotateX(point, time * 0.3);
          point = rotateZ(point, time * 0.2);

          const depth = (point.z + 2) / 4;
          const charIndex = Math.floor(depth * (chars.length - 1));

          points.push({
            x: centerX + point.x * scale,
            y: centerY - point.y * scale,
            z: point.z,
            char: chars[Math.min(charIndex, chars.length - 1)],
          });
        }
      });

      // Generate points on faces for a filled look
      faces.forEach(([i, j, k, l]) => {
        const v1 = vertices[i];
        const v2 = vertices[j];
        const v3 = vertices[k];
        const v4 = vertices[l];

        for (let u = 0; u <= 1; u += 0.12) {
          for (let v = 0; v <= 1; v += 0.12) {
            // Bilinear interpolation for quad faces
            const topX = v1.x + (v2.x - v1.x) * u;
            const topY = v1.y + (v2.y - v1.y) * u;
            const topZ = v1.z + (v2.z - v1.z) * u;
            
            const bottomX = v4.x + (v3.x - v4.x) * u;
            const bottomY = v4.y + (v3.y - v4.y) * u;
            const bottomZ = v4.z + (v3.z - v4.z) * u;

            let point = {
              x: topX + (bottomX - topX) * v,
              y: topY + (bottomY - topY) * v,
              z: topZ + (bottomZ - topZ) * v,
            };

            // Apply rotations
            point = rotateY(point, time * 0.4);
            point = rotateX(point, time * 0.3);
            point = rotateZ(point, time * 0.2);

            const depth = (point.z + 2) / 4;
            const charIndex = Math.floor(depth * (chars.length - 1));

            points.push({
              x: centerX + point.x * scale,
              y: centerY - point.y * scale,
              z: point.z,
              char: chars[Math.min(charIndex, chars.length - 1)],
            });
          }
        }
      });

      // Sort by z for depth
      points.sort((a, b) => a.z - b.z);

      // Draw points
      points.forEach((point) => {
        const alpha = 0.15 + (point.z + 2) * 0.2;
        ctx.fillStyle = `rgba(0, 0, 0, ${Math.min(alpha, 0.9)})`;
        ctx.fillText(point.char, point.x, point.y);
      });

      time += 0.015;
      frameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full"
      style={{ display: "block" }}
    />
  );
}
