import { featuredBrands } from "@/data/brands";
import { Tag } from "@/components/ui/Tag";

export function SelectedWork() {
  const [brand1, brand2, brand3] = featuredBrands;

  return (
    <section
      id="work"
      className="py-section-gap px-margin-mobile md:px-margin-desktop bg-surface-container-lowest"
    >
      <div className="max-w-container-max mx-auto">
        <div className="text-center mb-section-gap">
          <h2 className="text-headline-lg mb-stack-sm">MY WORK</h2>
          <p className="text-body-md text-on-surface-variant">
            Selected projects from a diverse range of creative sectors.
          </p>
          {/* Filter pills — decorative */}
          <div className="flex flex-wrap justify-center gap-stack-sm mt-stack-lg">
            <Tag active>ALL</Tag>
            <Tag>HOSPITALITY</Tag>
            <Tag>TRAVEL</Tag>
            <Tag>HEALTH</Tag>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          {/* Project 1 */}
          {brand1 && (
            <div className="md:col-span-4 bg-surface-container-low rounded-xl p-stack-md border border-outline-variant hover:border-primary/30 transition-all group overflow-hidden">
              <div className="flex flex-col gap-stack-md h-full">
                <div className="w-full aspect-[4/5] bg-surface-container-high rounded-lg flex items-center justify-center group-hover:bg-surface-container-highest transition-colors">
                  <span className="text-on-surface-variant text-body-md opacity-50">
                    {brand1.name}
                  </span>
                </div>
                <div className="mt-auto">
                  <h3 className="text-headline-md mb-2">{brand1.name.toUpperCase()}</h3>
                  <div className="flex flex-wrap gap-2">
                    {brand1.tags?.map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Project 2 — Featured Large */}
          {brand2 && (
            <div className="md:col-span-5 bg-surface-container-low rounded-xl p-stack-md border border-outline-variant hover:border-primary/30 transition-all group">
              <div className="flex flex-col gap-stack-md h-full">
                <div className="w-full aspect-video bg-surface-container-high rounded-lg flex items-center justify-center group-hover:bg-surface-container-highest transition-colors">
                  <span className="text-on-surface-variant text-body-md opacity-50">
                    {brand2.name}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="aspect-square bg-surface-container-high rounded-lg"></div>
                  <div className="aspect-square bg-surface-container-high rounded-lg"></div>
                </div>
                <div className="mt-auto pt-stack-md">
                  <h3 className="text-headline-md mb-2">{brand2.name.toUpperCase()}</h3>
                  <div className="flex flex-wrap gap-2">
                    {brand2.tags?.map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Project 3 */}
          {brand3 && (
            <div className="md:col-span-3 bg-surface-container-low rounded-xl p-stack-md border border-outline-variant hover:border-primary/30 transition-all group">
              <div className="flex flex-col gap-stack-md h-full">
                <div className="w-full aspect-[3/4] bg-surface-container-high rounded-lg flex items-center justify-center group-hover:bg-surface-container-highest transition-colors">
                  <span className="text-on-surface-variant text-body-md opacity-50">
                    {brand3.name}
                  </span>
                </div>
                <div className="mt-auto">
                  <h3 className="text-headline-md mb-2">
                    {brand3.name.toUpperCase()}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {brand3.tags?.map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
