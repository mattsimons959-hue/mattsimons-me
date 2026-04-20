"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Shield, Target, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const products = [
  {
    id: "ai-safe-cyber",
    number: "01",
    name: "AI Safe Cyber",
    tagline: "Stay safe online. Without the stress.",
    description:
      "AI Safe Cyber teaches you a simple, research-backed three-step method to spot and stop scams — before they do any damage. Built for real people, not tech experts.",
    icon: Shield,
    audience: "Consumers & Individuals",
    features: [
      "Three-step scam detection method",
      "Research-backed approach",
      "Built for non-technical users",
      "Available via Apple TestFlight",
    ],
    color: "#1a4d5c",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-04-16%20at%2009.20.18-980tebfJZboZS4B9DUBf43R4RuHMGf.png",
    link: "https://www.aisafecyber.app/",
  },
  {
    id: "ai-armory-defense",
    number: "02",
    name: "AI Armory Defense",
    tagline: "Train humans to protect.",
    description:
      "If you live in human-vector testing, you are living through a buyer shift—from convenient SaaS bundles to tailored, AI-shaped programmes. AI Armory Defense helps you keep the relationships you have already earned while you evolve the stack, and win the next mandate with simulations that feel sharper, faster, and unmistakably yours.",
    icon: Target,
    audience: "Pen testers, consultancies & MSPs",
    features: [
      "Retain clients through the SaaS-to-tailored-AI transition",
      "Win new work with differentiated AI simulation depth",
      "Phishing, smishing, vishing, and quishing coverage",
      "MSP, consultancy, and OEM-ready delivery",
    ],
    color: "#1a1a1a",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-04-16%20at%2009.19.20.png-1T0t0zHk93tu60S7f8QSfbDIIVNN6S.jpeg",
    link: "https://www.armourydefense.com/",
  },
  {
    id: "ai-stranger-danger",
    number: "03",
    name: "AI for Carers",
    tagline: "Protecting the vulnerable.",
    description:
      "Assisting NDIS care workers to guide the elderly and vulnerable in online scams, keeping them safe from digital threats with compassionate AI-enabled support.",
    icon: Heart,
    audience: "NDIS & Care Providers",
    features: [
      "NDIS care worker support",
      "Elderly protection focus",
      "Vulnerable population safety",
      "AI-enabled care solutions",
    ],
    color: "#4a6741",
    image: "/ai-carer-hero.png",
    link: "https://www.ai-carer.com/",
  },
];

function ProductCard({ product, index }: { product: typeof products[0]; index: number }) {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );

    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  const Icon = product.icon;

  return (
    <div
      ref={cardRef}
      className={`group relative transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 py-16 lg:py-24 border-b border-foreground/10">
        {/* Content */}
        <div className={`flex flex-col justify-center ${index % 2 === 1 ? "lg:order-2" : ""}`}>
          <div className="flex items-center gap-4 mb-6">
            <span className="font-mono text-sm text-muted-foreground">{product.number}</span>
            <span
              className="px-3 py-1 text-xs font-mono rounded-full"
              style={{ backgroundColor: `${product.color}15`, color: product.color }}
            >
              {product.audience}
            </span>
          </div>

          <h3 className="text-3xl lg:text-5xl font-display mb-4 group-hover:translate-x-2 transition-transform duration-500">
            {product.name}
          </h3>

          <p
            className="text-2xl lg:text-3xl font-display mb-6"
            style={{ color: product.color }}
          >
            {product.tagline}
          </p>

          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            {product.description}
          </p>

          <ul className="grid grid-cols-2 gap-3 mb-8">
            {product.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: product.color }} />
                {feature}
              </li>
            ))}
          </ul>

          <div>
            {product.link ? (
              <Button
                variant="outline"
                className="rounded-full border-foreground/20 hover:bg-foreground/5 group/btn"
                asChild
              >
                <a href={product.link} target="_blank" rel="noopener noreferrer">
                  Visit website
                  <ArrowUpRight className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </a>
              </Button>
            ) : (
              <Button
                variant="outline"
                className="rounded-full border-foreground/20 hover:bg-foreground/5 cursor-default opacity-60"
                disabled
              >
                Coming soon
              </Button>
            )}
          </div>
        </div>

        {/* Visual */}
        <div className={`flex items-center justify-center ${index % 2 === 1 ? "lg:order-1" : ""}`}>
          {product.image ? (
            <div className="relative w-full max-w-lg overflow-hidden rounded-lg border border-foreground/10 shadow-2xl">
              <Image
                src={product.image}
                alt={`${product.name} screenshot`}
                width={600}
                height={400}
                className="w-full h-auto"
              />
            </div>
          ) : (
            <div
              className="w-full max-w-lg aspect-[4/3] rounded-lg border border-foreground/10 flex items-center justify-center"
              style={{ backgroundColor: `${product.color}08` }}
            >
              <div className="text-center">
                <Icon
                  className="w-24 h-24 mx-auto mb-6 opacity-30"
                  style={{ color: product.color }}
                />
                <p className="text-sm font-mono text-muted-foreground">Coming Soon</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function ProductsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="products"
      ref={sectionRef}
      className="relative py-24 lg:py-32 border-t border-foreground/10"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16 lg:mb-8">
          <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
            <span className="w-8 h-px bg-foreground/30" />
            AI Product Portfolio
          </span>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
            <h2
              className={`text-4xl lg:text-6xl font-display tracking-tight transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              Three platforms.
              <br />
              <span className="text-muted-foreground">One mission.</span>
            </h2>
            <div
              className={`flex flex-col justify-end transition-all duration-700 delay-100 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed">
                Proprietary AI assets spanning critical domains including cyber security, 
                defensive AI systems, and AI-enabled care solutions. Designed with commercial 
                scalability, operational resilience, and real-world deployment in mind.
              </p>
            </div>
          </div>
        </div>

        {/* Products List */}
        <div>
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
