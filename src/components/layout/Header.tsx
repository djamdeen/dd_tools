import { siteConfig, siteLinks } from "@/lib/site-config";
import Link from "next/link";

export function Header() {
  return (
    <header className="border-b border-secondary/5 bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2"
          aria-label={`${siteConfig.name} — Retour à l'accueil`}
        >
          <span
            className="flex size-8 items-center justify-center rounded-lg bg-primary text-sm font-semibold text-white"
            aria-hidden="true"
          >
            DD
          </span>
          <span className="text-lg font-semibold text-secondary transition-colors group-hover:text-primary">
            {siteConfig.name}
          </span>
        </Link>
        <a
          href={siteLinks.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-secondary/70 transition-colors hover:text-primary"
        >
          Open source
        </a>
      </div>
    </header>
  );
}
