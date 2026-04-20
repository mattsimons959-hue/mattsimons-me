"use client";

import { useEffect, useRef, useState } from "react";
import { GraduationCap, Shield, Brain, Award } from "lucide-react";

const credentials = [
  {
    icon: GraduationCap,
    title: "MBA",
    institution: "Bond University",
    description: "Advanced business strategy and leadership",
  },
  {
    icon: Award,
    title: "Doctoral Candidate",
    institution: "University of Southern Queensland",
    description: "AI integration in security and defence environments",
  },
  {
    icon: Shield,
    title: "Cyber Security Analyst",
    institution: "Doctoral Research Focus",
    description: "Human-centric and adaptive security systems",
  },
  {
    icon: Brain,
    title: "AI Asset Owner",
    institution: "3 Proprietary Platforms",
    description: "Commercial-grade AI security solutions",
  },
];

export function AboutSection() {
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
      id="about"
      ref={sectionRef}
      className="relative py-24 lg:py-32 border-t border-foreground/10"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16 lg:mb-24">
          <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
            <span className="w-8 h-px bg-foreground/30" />
            About
          </span>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
            <h2
              className={`text-4xl lg:text-6xl font-display tracking-tight transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              Research meets
              <br />
              <span className="text-muted-foreground">real-world impact.</span>
            </h2>
            <div
              className={`flex flex-col justify-end transition-all duration-700 delay-100 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed">
                Matt Simons is a Cyber Security Doctoral Candidate with advanced academic and applied 
                expertise in artificial intelligence and cyber defence. His doctoral research focuses 
                on the integration of AI within security and defence environments, with a strong 
                emphasis on human-centric and adaptive systems.
              </p>
            </div>
          </div>
        </div>

        {/* Bio section */}
        <div className="mb-16 lg:mb-24 py-12 lg:py-16 border-y border-foreground/10">
          <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
            <div
              className={`transition-all duration-700 delay-200 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <h3 className="font-mono text-sm text-muted-foreground uppercase tracking-wider mb-4">
                Research Focus
              </h3>
              <p className="text-lg leading-relaxed">
                Integration of AI within security and defence environments, developing human-centric 
                and adaptive systems that respond to evolving threat landscapes.
              </p>
            </div>
            <div
              className={`transition-all duration-700 delay-300 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <h3 className="font-mono text-sm text-muted-foreground uppercase tracking-wider mb-4">
                Asset Portfolio
              </h3>
              <p className="text-lg leading-relaxed">
                Owner and developer of three proprietary AI assets spanning cyber security, 
                defensive AI systems, and AI-enabled care solutions designed for commercial 
                scalability and operational resilience.
              </p>
            </div>
            <div
              className={`transition-all duration-700 delay-400 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <h3 className="font-mono text-sm text-muted-foreground uppercase tracking-wider mb-4">
                Unique Position
              </h3>
              <p className="text-lg leading-relaxed">
                A unique capability to translate cutting-edge research into high-value, 
                market-ready AI solutions positioned at the intersection of advanced 
                research and enterprise-grade application.
              </p>
            </div>
          </div>
        </div>

        {/* Founder commitment */}
        <div
          className={`mb-16 lg:mb-24 transition-all duration-700 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
            <span className="w-8 h-px bg-foreground/30" />
            Founder commitment
          </span>
          <h3 className="text-3xl lg:text-4xl font-display tracking-tight mb-4 max-w-3xl">
            Ongoing service for purchasers of our AI
          </h3>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mb-10">
            This applies to buyers of Matt’s proprietary AI platforms: the relationship does not end at go-live.
          </p>
          <blockquote className="border-l-2 border-foreground/25 pl-6 lg:pl-10 py-1 max-w-3xl">
            <p className="text-lg lg:text-xl leading-relaxed text-foreground/90">
              As founder, I will provide ongoing services to purchasers. That includes continuous updates
              to the AI library—so you always benefit from the latest advancements and improvements we ship
              into the field.
            </p>
            <footer className="mt-6 text-sm font-mono text-muted-foreground">
              — Matt Simons, Founder
            </footer>
          </blockquote>
        </div>

        {/* Credentials Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {credentials.map((credential, index) => {
            const Icon = credential.icon;
            return (
              <div
                key={credential.title}
                className={`group p-8 border border-foreground/10 hover:border-foreground/30 transition-all duration-500 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${(index + 3) * 100}ms` }}
              >
                <Icon className="w-8 h-8 mb-6 text-foreground/60 group-hover:text-foreground transition-colors" />
                <h3 className="text-xl font-display mb-2">{credential.title}</h3>
                <p className="text-sm font-mono text-muted-foreground mb-3">{credential.institution}</p>
                <p className="text-sm text-muted-foreground">{credential.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
