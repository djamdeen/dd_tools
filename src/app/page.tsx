import { ToolCard } from "@/components/home/ToolCard";
import { tools } from "@/lib/tools";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <section className="mb-12 max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight text-secondary sm:text-4xl">
          Des outils simples pour le quotidien
        </h1>
        <p className="mt-4 text-base leading-relaxed text-secondary/70 sm:text-lg">
          DD Tools regroupe des utilitaires gratuits, rapides et sans inscription.
          Choisissez un outil ci-dessous et obtenez un résultat clair en quelques
          clics.
        </p>
      </section>

      <section aria-label="Liste des outils">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>
    </div>
  );
}
