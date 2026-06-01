import Link from "next/link";
import { skills } from "@/data/skills";
import { AccordionItem } from "@/components/ui/Accordion";
import { FloralSvg } from "@/components/ui/FloralSvg";

export function Skills() {
  return (
    <section
      id="services"
      className="py-section-gap px-margin-mobile md:px-margin-desktop relative overflow-hidden"
    >
      <FloralSvg
        variant="leaf"
        className="top-[50%] left-[10%] w-64 h-64 -translate-y-1/2"
      />

      <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-2 gap-section-gap items-center">
        <div>
          <h2 className="text-headline-lg mb-stack-md">MY SKILLS</h2>
          <p className="text-body-lg text-on-surface-variant mb-stack-lg max-w-md">
            Explore my skills in content strategy, community engagement, and
            performance analysis as a senior Social Media Manager. I bridge the
            gap between creative vision and data-driven results.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-primary text-on-primary px-stack-lg py-stack-sm rounded-full text-sm font-bold hover:scale-105 transition-transform"
          >
            Let&apos;s work together!
          </Link>
        </div>

        <div className="space-y-4">
          {skills.map((skill, i) => (
            <AccordionItem key={skill.title} title={skill.title} defaultOpen={i === 0}>
              {skill.description}
            </AccordionItem>
          ))}
        </div>
      </div>
    </section>
  );
}
