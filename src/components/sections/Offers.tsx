import Link from "next/link";
import { offers } from "@/data/offers";
import { Calendar, Heart, BarChart3 } from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Calendar,
  Heart,
  BarChart3,
};

export function Offers() {
  return (
    <section className="py-section-gap px-margin-mobile md:px-margin-desktop bg-surface-container text-center">
      <div className="max-w-container-max mx-auto bg-surface-container-low rounded-3xl p-margin-mobile md:p-margin-desktop border border-outline-variant shadow-2xl">
        <h2 className="text-headline-lg mb-stack-sm">MY OFFERS</h2>
        <p className="text-body-md text-on-surface-variant mb-section-gap">
          I propose my services with different focuses to suit your brand needs.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {offers.map((offer) => {
            const Icon = iconMap[offer.icon];
            return (
              <div
                key={offer.title}
                className="bg-surface-container-highest p-stack-lg rounded-2xl flex flex-col items-center group hover:-translate-y-2 transition-transform"
              >
                <div className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center mb-stack-md group-hover:bg-primary group-hover:text-surface-dim transition-colors">
                  {Icon && <Icon className="w-5 h-5" />}
                </div>
                <h3 className="text-headline-md mb-stack-md">
                  {offer.title.toUpperCase()}
                </h3>
                <p className="text-body-md text-on-surface-variant">
                  {offer.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-section-gap">
          <Link
            href="/contact"
            className="inline-block bg-primary text-on-primary px-stack-lg py-stack-md rounded-full text-body-md font-bold hover:scale-105 transition-transform"
          >
            Let&apos;s work together!
          </Link>
        </div>
      </div>
    </section>
  );
}
