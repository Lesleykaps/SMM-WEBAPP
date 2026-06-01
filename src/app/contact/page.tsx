"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  ExternalLink,
  Copy,
  Check,
  Link2,
  Briefcase,
  Palette,
} from "lucide-react";
import { siteConfig } from "@/data/site";

export default function ContactPage() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  }

  return (
    <main className="relative min-h-screen pt-20">
      {/* Atmospheric bg */}
      <div className="fixed inset-0 pointer-events-none opacity-40 z-0">
        <svg
          className="absolute top-0 right-0 w-[500px] h-[500px] text-outline-variant"
          viewBox="0 0 500 500"
          fill="none"
        >
          <path
            d="M100 400C150 300 250 200 400 100"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M50 450C120 350 280 150 450 50"
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle cx="400" cy="100" r="20" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>

      {/* Hero */}
      <section className="relative z-10 pt-stack-lg md:pt-section-gap pb-stack-lg max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="text-center max-w-2xl mx-auto space-y-stack-md">
          <span className="text-label-caps text-on-surface-variant uppercase">
            Reach Out
          </span>
          <h1 className="text-headline-lg-mobile md:text-display-xl leading-tight text-primary">
            Let&apos;s Collaborate
          </h1>
          <p className="text-body-lg text-on-surface-variant opacity-80">
            Ready to elevate your digital presence? I specialize in crafting
            visual stories that resonate. Drop a line below and let&apos;s start
            something extraordinary.
          </p>
        </div>
      </section>

      {/* Content Grid */}
      <section className="relative z-10 max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-12 gap-gutter pb-section-gap">
        {/* Sidebar */}
        <aside className="md:col-span-5 space-y-gutter">
          {/* Social Links Card */}
          <div className="bg-surface-container p-stack-lg rounded-xl border border-outline-variant/30">
            <h3 className="text-headline-md text-primary mb-stack-md">
              Digital Presence
            </h3>
            <ul className="space-y-stack-md">
              <li>
                <a
                  href={siteConfig.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-stack-md text-on-surface-variant hover:text-primary transition-colors group"
                >
                  <span className="p-2 bg-surface-container-high rounded-lg text-primary">
                    <Link2 className="w-5 h-5" />
                  </span>
                  <span className="text-body-lg">Instagram</span>
                  <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity ml-auto" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-stack-md text-on-surface-variant hover:text-primary transition-colors group"
                >
                  <span className="p-2 bg-surface-container-high rounded-lg text-primary">
                    <Briefcase className="w-5 h-5" />
                  </span>
                  <span className="text-body-lg">LinkedIn</span>
                  <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity ml-auto" />
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center gap-stack-md text-on-surface-variant hover:text-primary transition-colors group"
                >
                  <span className="p-2 bg-surface-container-high rounded-lg text-primary">
                    <Palette className="w-5 h-5" />
                  </span>
                  <span className="text-body-lg">Behance</span>
                  <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity ml-auto" />
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact Card */}
          <div className="bg-surface-container-low p-stack-lg rounded-xl border border-outline-variant/30">
            <h3 className="text-headline-md text-primary mb-stack-md">
              Direct Access
            </h3>
            <div className="space-y-stack-md">
              <div className="p-4 bg-surface-container-high rounded-lg flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Mail className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-label-caps text-[10px] text-on-tertiary-container uppercase">
                      Email Me
                    </p>
                    <p className="text-body-md text-primary">
                      {siteConfig.email}
                    </p>
                  </div>
                </div>
                <button
                  onClick={copyEmail}
                  className="text-on-surface-variant hover:text-primary transition-colors"
                >
                  {copied ? (
                    <Check className="w-5 h-5 text-green-500" />
                  ) : (
                    <Copy className="w-5 h-5" />
                  )}
                </button>
              </div>
              <div className="p-4 bg-surface-container-high rounded-lg flex items-center gap-4">
                <Phone className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-label-caps text-[10px] text-on-tertiary-container uppercase">
                    Call Me
                  </p>
                  <p className="text-body-md text-primary">{siteConfig.phone}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Placeholder image area */}
          <div className="hidden md:block rounded-xl overflow-hidden aspect-[4/3] relative bg-surface-container-high">
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-on-surface-variant opacity-30 text-body-md">
                Workspace Image
              </span>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
          </div>
        </aside>

        {/* Contact Form */}
        <div className="md:col-span-7">
          <form
            className="bg-surface-container-high p-stack-lg md:p-margin-mobile lg:p-margin-desktop rounded-2xl border border-outline-variant/50 space-y-stack-lg"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-md">
              <div className="space-y-2">
                <label className="text-label-caps text-on-surface-variant uppercase block">
                  Full Name
                </label>
                <input
                  className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg p-4 text-primary focus:ring-0 focus:border-primary transition-all outline-none"
                  placeholder="John Doe"
                  type="text"
                />
              </div>
              <div className="space-y-2">
                <label className="text-label-caps text-on-surface-variant uppercase block">
                  Email Address
                </label>
                <input
                  className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg p-4 text-primary focus:ring-0 focus:border-primary transition-all outline-none"
                  placeholder="john@example.com"
                  type="email"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-label-caps text-on-surface-variant uppercase block">
                Subject
              </label>
              <select className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg p-4 text-primary focus:ring-0 focus:border-primary transition-all outline-none appearance-none">
                <option>General Inquiry</option>
                <option>Project Collaboration</option>
                <option>Service Booking</option>
                <option>Freelance Opportunity</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-label-caps text-on-surface-variant uppercase block">
                Message
              </label>
              <textarea
                className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg p-4 text-primary focus:ring-0 focus:border-primary transition-all resize-none outline-none"
                placeholder="Tell me about your vision..."
                rows={6}
              />
            </div>
            <button
              type="submit"
              className="w-full bg-primary text-surface-dim py-5 rounded-full text-headline-md font-extrabold uppercase tracking-widest hover:opacity-90 transition-opacity"
            >
              Send Message
            </button>
          </form>

          {/* Trust Indicator */}
          <div className="mt-stack-lg flex items-center justify-center gap-stack-lg opacity-40">
            <span className="text-label-caps text-[14px]">Trusted by:</span>
            <div className="flex gap-stack-md">
              <div className="h-6 w-20 bg-on-surface-variant/20 rounded" />
              <div className="h-6 w-16 bg-on-surface-variant/20 rounded" />
              <div className="h-6 w-24 bg-on-surface-variant/20 rounded" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
