"use client";

import { MattSimonsLogoMark } from "@/components/brand/matt-simons-logo-mark";
import { ArrowUpRight } from "lucide-react";
import { AnimatedWave } from "./animated-wave";

const footerLinks = {
  Portfolio: [
    { name: "AI Safe Cyber", href: "#products" },
    { name: "AI Armory Defense", href: "#products" },
    { name: "AI for Carers", href: "#products" },
  ],
  About: [
    { name: "Background", href: "#about" },
    { name: "Research", href: "#about" },
    { name: "Credentials", href: "#about" },
  ],
  Connect: [
    { name: "Email", href: "mailto:mattsimons959@gmail.com" },
    { name: "Contact", href: "#contact" },
  ],
};

const socialLinks = [
  { name: "Email", href: "mailto:mattsimons959@gmail.com" },
];

export function FooterSection() {
  return (
    <footer className="relative border-t border-foreground/10">
      {/* Animated wave background */}
      <div className="absolute inset-0 h-64 opacity-20 pointer-events-none overflow-hidden">
        <AnimatedWave />
      </div>
      
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Main Footer */}
        <div className="py-16 lg:py-24">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-12 lg:gap-8">
            {/* Brand Column */}
            <div className="col-span-2">
              <a href="#" className="inline-flex items-center gap-3 mb-6">
                <MattSimonsLogoMark className="w-8 h-8 text-primary shrink-0" />
                <span className="text-2xl font-display tracking-tight">Matt Simons</span>
              </a>

              <p className="text-muted-foreground leading-relaxed mb-4 max-w-xs">
                Cyber Security Doctoral Candidate | AI Founder & Asset Owner
              </p>
              
              <p className="text-sm text-muted-foreground leading-relaxed mb-8 max-w-xs">
                Translating cutting-edge research into high-value, market-ready AI security solutions.
              </p>

              {/* Social Links */}
              <div className="flex gap-6">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1 group"
                  >
                    {link.name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </a>
                ))}
              </div>
            </div>

            {/* Link Columns */}
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h3 className="text-sm font-medium mb-6">{title}</h3>
                <ul className="space-y-4">
                  {links.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-2"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-8 border-t border-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            2025 Matt Simons. All rights reserved.
          </p>

          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <span>MBA (Bond) | DBA Candidate (USQ)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
