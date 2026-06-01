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
        {/* Email CTA — pill on desktop, stacked card on mobile */}
        <div className="bg-tertiary-container text-on-tertiary-container rounded-2xl md:rounded-full overflow-hidden">
          <div className="flex flex-col md:flex-row justify-between items-center px-6 md:px-stack-lg py-6 md:py-stack-md gap-4">
            <div className="text-headline-md font-bold tracking-tight text-center md:text-left">
              INTERESTED? CONTACT ME!
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
              <span className="text-body-md md:text-body-lg break-all text-center">
                {siteConfig.email}
              </span>
              <button
                onClick={copyEmail}
                className="bg-surface-dim text-primary px-6 py-2.5 rounded-full text-label-caps text-xs hover:opacity-80 transition-opacity shrink-0"
              >
                {copied ? "COPIED!" : "COPY"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer info grid — bio full width, sitemap + contact side by side on mobile */}
      <div className="max-w-container-max mx-auto mb-section-gap">
        <div className="mb-10">
          <h4 className="text-headline-md text-primary mb-stack-md">
            {siteConfig.name}
          </h4>
          <p className="text-body-md text-on-surface-variant max-w-md">
            Specialist in digital marketing offering services to businesses
            looking to boost their social media strategy. Let&apos;s elevate your
            online presence together!
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 gap-8 md:max-w-2xl">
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
                <Phone className="w-4 h-4 shrink-0" />
                <span>{siteConfig.phone}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 shrink-0" />
                <span className="break-all">{siteConfig.email}</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>{siteConfig.location}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
