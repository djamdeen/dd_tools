import { siteConfig, siteLinks } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-secondary/5 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-secondary/60 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p>
            {siteConfig.name} — outils simples, gratuits et open source.
          </p>
          <a
            href={siteLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-secondary transition-colors hover:text-primary"
          >
            Voir le dépôt GitHub
          </a>
        </div>
        <p>
          Contact :{" "}
          <a
            href={siteLinks.contact}
            className="font-medium text-secondary transition-colors hover:text-primary"
          >
            {siteConfig.contactEmail}
          </a>
        </p>
      </div>
    </footer>
  );
}
