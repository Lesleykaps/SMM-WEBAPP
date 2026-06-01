import type { Metadata } from "next";
import Link from "next/link";
import { Target, Camera, Users, TrendingUp } from "lucide-react";
import { services, expertise } from "@/data/services";
import { AccordionItem } from "@/components/ui/Accordion";
import { FloralSvg } from "@/components/ui/FloralSvg";

export const metadata: Metadata = {
  title: "Services | Naomi Herbst",
  description:
    "Strategic social media management services: Social Strategy, Content Creation, Community Management, and Analytics & Reporting.",
};

const iconMap: Record<string, React.ElementType> = {
  Target,
  Camera,
  Users,
  TrendingUp,
};

export default function ServicesPage() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative min-h-[500px] flex items-center justify-center text-center px-margin-mobile md:px-margin-desktop overflow-hidden">
        <FloralSvg variant="leaf" className="-left-20 top-20 w-[400px] h-[400px]" />
        <FloralSvg
          variant="petal"
          className="-right-20 bottom-0 w-[400px] h-[400px] rotate-180"
        />
        <div className="max-w-4xl relative z-10">
          <span className="text-label-caps text-on-surface-variant uppercase tracking-[0.2em] mb-stack-md block">
            OFFERING EXCELLENCE
          </span>
          <h1 className="text-headline-lg-mobile md:text-display-xl text-primary mb-stack-md">
            Elevate Your Brand Presence
          </h1>
          <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            From strategic planning to community engagement, I provide bespoke
            social media solutions designed to turn followers into loyal
            advocates.
          </p>
        </div>
      </section>

      {/* Services Bento Grid */}
      <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-section-gap">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          {/* Social Strategy — Large */}
          <div className="md:col-span-8 bg-surface-container-low p-stack-lg rounded-xl flex flex-col justify-between min-h-[350px] border border-[#333] hover:bg-surface-container-high transition-all duration-300 hover:-translate-y-1 group">
            <div>
              {(() => {
                const Icon = iconMap[services[0].icon];
                return Icon ? (
                  <Icon className="w-10 h-10 text-primary mb-stack-md" />
                ) : null;
              })()}
              <h3 className="text-headline-lg text-primary mb-stack-sm">
                {services[0].title}
              </h3>
              <p className="text-body-md text-on-surface-variant max-w-lg">
                {services[0].description}
              </p>
            </div>
            {services[0].tags && (
              <div className="flex flex-wrap gap-stack-sm mt-stack-lg">
                {services[0].tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-1 bg-surface-container-highest rounded-full text-xs font-bold uppercase tracking-wider"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Content Creation — Image card */}
          <div className="md:col-span-4 bg-surface-container-low rounded-xl overflow-hidden border border-[#333] hover:bg-surface-container-high transition-all duration-300 hover:-translate-y-1 group">
            <div className="h-48 bg-surface-container-high flex items-center justify-center">
              <Camera className="w-12 h-12 text-on-surface-variant opacity-30" />
            </div>
            <div className="p-stack-md">
              <h3 className="text-headline-md text-primary mb-stack-sm">
                {services[1].title}
              </h3>
              <p className="text-body-md text-on-surface-variant">
                {services[1].description}
              </p>
            </div>
          </div>

          {/* Community Management */}
          <div className="md:col-span-4 bg-surface-container-low p-stack-md rounded-xl border border-[#333] hover:bg-surface-container-high transition-all duration-300 hover:-translate-y-1">
            {(() => {
              const Icon = iconMap[services[2].icon];
              return Icon ? (
                <Icon className="w-8 h-8 text-primary mb-stack-md" />
              ) : null;
            })()}
            <h3 className="text-headline-md text-primary mb-stack-sm">
              {services[2].title}
            </h3>
            <p className="text-body-md text-on-surface-variant">
              {services[2].description}
            </p>
          </div>

          {/* Analytics — with decorative chart */}
          <div className="md:col-span-8 bg-surface-container-low p-stack-md rounded-xl flex flex-col md:flex-row gap-gutter border border-[#333] hover:bg-surface-container-high transition-all duration-300 hover:-translate-y-1">
            <div className="flex-1">
              {(() => {
                const Icon = iconMap[services[3].icon];
                return Icon ? (
                  <Icon className="w-8 h-8 text-primary mb-stack-md" />
                ) : null;
              })()}
              <h3 className="text-headline-md text-primary mb-stack-sm">
                {services[3].title}
              </h3>
              <p className="text-body-md text-on-surface-variant">
                {services[3].description}
              </p>
            </div>
            <div className="flex-1 bg-surface-container rounded-lg p-stack-md flex items-end">
              <div className="flex items-end gap-2 w-full h-24">
                <div className="bg-primary/20 w-full h-[40%] rounded-t-sm" />
                <div className="bg-primary/40 w-full h-[60%] rounded-t-sm" />
                <div className="bg-primary/60 w-full h-[85%] rounded-t-sm" />
                <div className="bg-primary w-full h-[100%] rounded-t-sm" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Accordion */}
      <section className="bg-surface-container-low py-section-gap">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-2 gap-section-gap">
          <div>
            <h2 className="text-headline-lg text-primary mb-stack-md">
              Expertise That Drives Results
            </h2>
            <p className="text-body-lg text-on-surface-variant mb-stack-lg">
              I specialize in bridging the gap between creative vision and
              measurable ROI. My process is rooted in three core pillars of
              digital growth.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-primary text-on-primary px-margin-mobile py-4 rounded-full font-bold hover:opacity-80 transition-opacity"
            >
              Get In Touch
            </Link>
          </div>
          <div className="space-y-4">
            {expertise.map((item, i) => (
              <AccordionItem
                key={item.title}
                title={item.title}
                defaultOpen={i === 0}
              >
                {item.description}
              </AccordionItem>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-section-gap">
        <div className="bg-surface-container-highest rounded-2xl p-stack-lg md:p-24 text-center relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-headline-lg-mobile md:text-display-xl text-primary mb-stack-md font-extrabold">
              Ready to scale?
            </h2>
            <p className="text-body-lg text-on-surface-variant mb-stack-lg max-w-xl mx-auto">
              Let&apos;s build a social presence that reflects the true quality
              of your brand.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-stack-md">
              <Link
                href="/contact"
                className="bg-primary text-on-primary px-stack-lg py-4 rounded-full font-bold w-full md:w-auto hover:opacity-90 transition-opacity text-center"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
