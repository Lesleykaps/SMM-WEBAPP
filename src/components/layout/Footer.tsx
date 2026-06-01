import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="w-full py-stack-lg bg-surface-container-low border-t border-outline-variant">
      <div className="flex flex-col md:flex-row justify-between items-center max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop gap-gutter text-body-md">
        <div className="text-headline-md text-primary font-bold">
          {siteConfig.name}
        </div>
        <div className="text-on-surface-variant">
          &copy; {new Date().getFullYear()} {siteConfig.name}. All rights
          reserved.
        </div>
        <div className="flex gap-stack-md">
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
    </footer>
  );
}
