import type { Metadata } from "next";
import Link from "next/link";
import { brands, sectorLabels, type BrandSector } from "@/data/brands";
import { Tag } from "@/components/ui/Tag";
import { ArrowRight, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "My Work | Naomi Herbst",
  description:
    "Selected projects and brand collaborations in Hospitality, Travel & Lifestyle, Health, and Fashion sectors.",
};

const featuredProjects = brands.filter((b) => b.featured);
const allSectors = [...new Set(brands.map((b) => b.sector))] as BrandSector[];

export default function WorkPage() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <header className="relative pt-20 md:pt-section-gap pb-20 overflow-hidden min-h-[500px] flex flex-col justify-center">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10 text-center md:text-left">
          <span className="text-label-caps text-secondary block mb-stack-md uppercase">
            PORTFOLIO
          </span>
          <h1 className="text-headline-lg-mobile md:text-display-xl mb-stack-md text-primary">
            Crafting{" "}
            <span className="bg-primary text-surface-dim px-4 rounded-xl">
              Narratives
            </span>{" "}
            <br className="hidden md:block" />
            That Convert.
          </h1>
          <p className="text-body-lg text-on-surface-variant max-w-2xl mb-stack-lg leading-relaxed">
            Strategic brand collaborations in Hospitality, Travel & Lifestyle,
            and Professional sectors. Turning digital presence into meaningful
            growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Link
              href="/contact"
              className="bg-primary text-surface-dim px-10 py-4 rounded-full font-bold text-lg hover:opacity-90 transition-opacity text-center"
            >
              Explore Projects
            </Link>
            <Link
              href="/services"
              className="border border-outline-variant text-primary px-10 py-4 rounded-full font-bold text-lg hover:bg-surface-container transition-colors text-center"
            >
              View Services
            </Link>
          </div>
        </div>
      </header>

      {/* Brand Banner */}
      <section className="py-stack-lg bg-surface-container-low border-y border-outline-variant/30">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop text-center">
          <span
            className="text-[48px] md:text-[80px] tracking-[0.25em] text-primary"
            style={{ fontFamily: "var(--font-script), cursive" }}
          >
            Naomi Herbst
          </span>
        </div>
      </section>

      {/* Work Gallery — Bento Grid */}
      <section className="py-section-gap max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-headline-lg mb-2">Selected Works</h2>
            <p className="text-body-md text-on-surface-variant">
              A curated showcase of recent digital strategies.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          {/* Large featured — La Parada */}
          <div className="md:col-span-8 group cursor-pointer">
            <div className="relative overflow-hidden rounded-xl aspect-[16/10] bg-surface-container-low border border-outline-variant/30 transition-all duration-500 hover:border-primary">
              <div className="w-full h-full bg-surface-container-high flex items-center justify-center">
                <span className="text-on-surface-variant text-headline-md opacity-30">
                  La Parada
                </span>
              </div>
              <div className="absolute bottom-0 left-0 p-8 w-full bg-gradient-to-t from-surface-dim via-surface-dim/40 to-transparent">
                <div className="flex gap-2 mb-4">
                  <Tag active>HOSPITALITY</Tag>
                  <Tag>STRATEGY</Tag>
                </div>
                <h3 className="text-headline-md text-primary mb-2">
                  La Parada
                </h3>
                <p className="text-body-md text-on-surface-variant line-clamp-1">
                  Social media strategy and content creation for a vibrant bar
                  de tapas experience.
                </p>
              </div>
            </div>
          </div>

          {/* Square — Alpha Jewellery */}
          <div className="md:col-span-4 group cursor-pointer">
            <div className="relative overflow-hidden rounded-xl aspect-square bg-surface-container-low border border-outline-variant/30 transition-all duration-500 hover:border-primary">
              <div className="w-full h-full bg-surface-container-high flex items-center justify-center">
                <span className="text-on-surface-variant text-headline-md opacity-30">
                  Alpha Jewellery
                </span>
              </div>
              <div className="absolute inset-0 flex flex-col justify-end p-8 bg-gradient-to-t from-surface-dim to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Tag active>FASHION</Tag>
                <h3 className="text-headline-md text-primary mt-4">
                  Alpha Jewellery
                </h3>
              </div>
            </div>
          </div>

          {/* Tall — The Smile Clinic */}
          <div className="md:col-span-4 group cursor-pointer">
            <div className="relative overflow-hidden rounded-xl aspect-[4/5] bg-surface-container-low border border-outline-variant/30 transition-all duration-500 hover:border-primary">
              <div className="w-full h-full bg-surface-container-high flex items-center justify-center">
                <span className="text-on-surface-variant text-headline-md opacity-30">
                  The Smile Clinic
                </span>
              </div>
              <div className="absolute inset-0 flex flex-col justify-end p-8 bg-gradient-to-t from-surface-dim to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Tag active>HEALTH</Tag>
                <h3 className="text-headline-md text-primary mt-4">
                  The Smile Clinic
                </h3>
              </div>
            </div>
          </div>

          {/* Large — Stars Holidays */}
          <div className="md:col-span-8 group cursor-pointer">
            <div className="relative overflow-hidden rounded-xl aspect-[16/10] bg-surface-container-low border border-outline-variant/30 transition-all duration-500 hover:border-primary">
              <div className="w-full h-full bg-surface-container-high flex items-center justify-center">
                <span className="text-on-surface-variant text-headline-md opacity-30">
                  Stars Holidays
                </span>
              </div>
              <div className="absolute bottom-0 left-0 p-8 w-full bg-gradient-to-t from-surface-dim via-surface-dim/40 to-transparent">
                <div className="flex gap-2 mb-4">
                  <Tag active>TRAVEL</Tag>
                  <Tag>BRANDING</Tag>
                </div>
                <h3 className="text-headline-md text-primary mb-2">
                  Stars Holidays
                </h3>
                <p className="text-body-md text-on-surface-variant line-clamp-1">
                  Full brand management and digital marketing for a leading
                  travel agency.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Study Deep Dive */}
      <section className="py-section-gap bg-surface-container-low">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-section-gap items-center">
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden border-8 border-surface-container-high shadow-2xl rotate-3 transition-transform hover:rotate-0 duration-500">
                <div className="w-full h-full bg-surface-container-highest flex items-center justify-center">
                  <span className="text-on-surface-variant opacity-30 text-headline-md">
                    Case Study Image
                  </span>
                </div>
              </div>
              <div className="absolute -bottom-10 -right-10 bg-primary text-surface-dim p-8 rounded-2xl hidden md:block max-w-[200px]">
                <span className="text-display-xl block leading-none">84%</span>
                <p className="text-label-caps mt-2">Increase in Engagement</p>
              </div>
            </div>
            <div className="flex flex-col gap-stack-lg">
              <span className="text-label-caps text-secondary uppercase">
                CASE STUDY DEEP DIVE
              </span>
              <h2 className="text-headline-lg text-primary">
                Transforming Digital Hospitality: The La Parada Project
              </h2>
              <p className="text-body-lg text-on-surface-variant">
                Our challenge was to take a vibrant hospitality brand and
                translate its tactile, premium experience into the digital realm.
                By focusing on emotional resonance through dark-aesthetic visual
                storytelling and seamless content strategy, we achieved
                record-breaking engagement levels.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-4 text-primary">
                  <CheckCircle className="w-5 h-5 text-secondary shrink-0" />
                  <span className="text-body-md">
                    Redefined visual brand guidelines for social platforms.
                  </span>
                </li>
                <li className="flex items-center gap-4 text-primary">
                  <CheckCircle className="w-5 h-5 text-secondary shrink-0" />
                  <span className="text-body-md">
                    Integrated data-driven customer sentiment analysis.
                  </span>
                </li>
                <li className="flex items-center gap-4 text-primary">
                  <CheckCircle className="w-5 h-5 text-secondary shrink-0" />
                  <span className="text-body-md">
                    Streamlined content calendar and publishing ecosystem.
                  </span>
                </li>
              </ul>
              <button className="flex items-center gap-2 text-headline-md text-primary group w-fit">
                Read Full Study
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-2" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-section-gap bg-primary text-surface-dim overflow-hidden relative">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop text-center relative z-10">
          <h2 className="text-[36px] md:text-display-xl mb-stack-lg leading-tight font-extrabold">
            Ready to transform <br /> your digital legacy?
          </h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-stack-md">
            <Link
              href="/contact"
              className="bg-surface-dim text-primary px-12 py-5 rounded-full font-bold text-xl hover:opacity-90 transition-opacity"
            >
              Let&apos;s Talk
            </Link>
            <span className="text-body-lg opacity-60">
              or browse my social channels
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}
