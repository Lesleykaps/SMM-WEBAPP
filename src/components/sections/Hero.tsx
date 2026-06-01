import Link from "next/link";
import { siteConfig } from "@/data/site";
import { FloralSvg } from "@/components/ui/FloralSvg";

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-margin-mobile pt-20 overflow-hidden"
    >
      <FloralSvg
        variant="petal"
        className="top-10 left-[-5%] w-80 h-80"
      />
      <FloralSvg
        variant="star"
        className="bottom-10 right-[-5%] w-96 h-96"
      />

      <div className="relative z-10 max-w-4xl">
        <span className="text-label-caps text-on-surface-variant mb-stack-md block uppercase">
          {siteConfig.title}
        </span>
        <h1 className="text-headline-lg-mobile md:text-display-xl mb-stack-md leading-none">
          CRAFTING DIGITAL{" "}
          <br />
          <span className="inline-block px-4 py-2 border-2 border-primary rounded-xl mt-2">
            LEGACIES
          </span>
        </h1>
        <p className="text-body-lg text-on-surface-variant max-w-xl mx-auto mb-stack-lg">
          {siteConfig.heroSubtitle}
        </p>
        <Link
          href="/contact"
          className="inline-block bg-primary text-on-primary px-stack-lg py-stack-md rounded-full text-body-md font-bold hover:scale-105 transition-transform"
        >
          Let&apos;s work together!
        </Link>
      </div>
    </section>
  );
}
