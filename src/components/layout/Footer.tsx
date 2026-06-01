import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="w-full py-stack-lg bg-surface-container-low border-t border-outline-variant">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop text-body-md">
        {/* Mobile: name + socials side by side | Desktop: all in a row */}
        <div className="flex flex-row justify-between items-start md:items-center gap-gutter">
          <div>
            <div className="text-headline-md text-primary font-bold">
              {siteConfig.name}
            </div>
            <div className="text-on-surface-variant mt-2 text-sm">
              &copy; {new Date().getFullYear()} {siteConfig.name}.
              <span className="hidden sm:inline"> All rights reserved.</span>
            </div>
          </div>
          <div className="flex flex-col md:flex-row gap-2 md:gap-stack-md text-right md:text-left">
            <a
              href={siteConfig.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-on-surface-variant hover:text-primary transition-colors"
            >
              Instagram
            </a>
            <a
              href={siteConfig.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-on-surface-variant hover:text-primary transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-on-surface-variant hover:text-primary transition-colors"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
