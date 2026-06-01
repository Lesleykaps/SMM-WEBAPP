"use client";

import { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { Mail, Phone, MapPin } from "lucide-react";

export function ContactBanner() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: do nothing
    }
  }

  return (
    <section id="contact" className="pt-section-gap px-margin-mobile md:px-margin-desktop">
      <div className="max-w-container-max mx-auto mb-section-gap">
        {/* Email CTA pill */}
        <div className="bg-tertiary-container text-on-tertiary-container flex flex-col md:flex-row justify-between items-center px-stack-lg py-stack-md rounded-full gap-4">
          <div className="text-headline-md font-bold tracking-tight">
            INTERESTED? CONTACT ME!
          </div>
          <div className="flex items-center gap-4">
            <span className="text-body-lg">{siteConfig.email}</span>
            <button
              onClick={copyEmail}
              className="bg-surface-dim text-primary px-4 py-2 rounded-full text-label-caps text-xs hover:opacity-80 transition-opacity"
            >
              {copied ? "COPIED!" : "COPY"}
            </button>
          </div>
        </div>
      </div>

      {/* Footer info grid */}
      <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-3 gap-section-gap mb-section-gap">
        <div>
          <h4 className="text-headline-md text-primary mb-stack-md">
            {siteConfig.name}
          </h4>
          <p className="text-body-md text-on-surface-variant">
            Specialist in digital marketing offering services to businesses
            looking to boost their social media strategy. Let&apos;s elevate your
            online presence together!
          </p>
        </div>
        <div>
          <h4 className="text-label-caps text-on-surface-variant mb-stack-md uppercase">
            SITEMAP
          </h4>
          <ul className="space-y-2 text-body-md text-on-surface-variant">
            <li>
              <Link href="/work" className="hover:text-primary transition-colors">
                Work
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-primary transition-colors">
                Services
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-primary transition-colors">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-label-caps text-on-surface-variant mb-stack-md uppercase">
            CONTACT ME
          </h4>
          <ul className="space-y-4 text-body-md text-on-surface-variant">
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              {siteConfig.phone}
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              {siteConfig.email}
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              {siteConfig.location}
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
