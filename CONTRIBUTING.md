# Guide de contribution

Merci de contribuer à DD Tools. Ce document explique comment faire évoluer le projet de manière cohérente, même sans l'auteur original.

## Principes

- **Simplicité** : chaque outil répond à un besoin précis, sans fonctionnalités superflues.
- **Isolation** : la logique d'un outil reste dans son propre dossier.
- **Traitement local** : privilégier le navigateur pour les fichiers utilisateur (aucun stockage serveur).
- **Cohérence visuelle** : respecter l'identité définie dans `style.txt` (couleurs, typographie, minimalisme).

## Prérequis

```bash
npm install
npm run dev
```

## Ajouter un nouvel outil

### 1. Créer le dossier

```txt
src/tools/mon-outil/
  constants.ts          # TOOL_ID et constantes
  ma-logique.ts         # Fonctions pures (logique métier)
  MonOutilTool.tsx      # Composant React ("use client" si interactif)
  index.ts              # Exports publics
```

### 2. Déclarer l'outil

Ajouter une entrée dans `src/lib/tools.ts` :

```typescript
{
  id: "mon-outil",
  name: "Mon outil",
  description: "Description courte.",
  href: "/tools/mon-outil",
  icon: MonIcone, // depuis lucide-react
}
```

### 3. Enregistrer le composant

Dans `src/components/tools/ToolRenderer.tsx`, ajouter un `case` dans le `switch` :

```typescript
case "mon-outil":
  return <MonOutilTool />;
```

Ajouter aussi l'identifiant dans `src/lib/registered-tools.ts`.

La page `/tools/mon-outil` sera générée automatiquement.

## Conventions de code

### Composants UI

Réutiliser les composants existants dans `src/components/ui/` :

- `Button`, `Input`, `Select`, `Checkbox`, `Textarea`
- `Card`, `Alert`, `CopyButton`, `FileInput`

Ne pas créer de styles ad hoc si un composant partagé existe déjà.

### Structure d'une page outil

Chaque outil suit le même parcours :

1. Formulaire ou zone d'interaction
2. Résultat affiché clairement
3. Actions utiles (copier, télécharger, réinitialiser)

Le layout commun (`ToolPageLayout`) gère le titre, la description et le lien retour.

### Logique métier

- Placer les fonctions pures dans des fichiers dédiés (`generate-*.ts`, `convert-*.ts`, etc.)
- Garder les composants React focalisés sur l'interface et l'état
- Utiliser `src/lib/` uniquement pour les utilitaires **partagés** entre plusieurs outils

### TypeScript

- Typer les props et les retours de fonctions
- Éviter `any`
- Exporter les types utiles depuis le dossier de l'outil

### Accessibilité

- Labels associés aux champs de formulaire
- `aria-label` sur les boutons icon-only
- Messages d'erreur via le composant `Alert`
- Tester la navigation au clavier

## Fichiers de configuration

| Fichier | Rôle |
|---|---|
| `src/lib/site-config.ts` | Nom du site, lien GitHub, email de contact |
| `.env.example` | Variables d'environnement documentées |
| `style.txt` | Identité visuelle à respecter |

## Vérifications avant une pull request

```bash
npm run lint
npm run build
```

Tester manuellement :

- L'outil ajouté ou modifié
- Le responsive (mobile, tablette, desktop)
- La page d'accueil et la navigation

## Contact

Pour toute question : [djamal.madougou@gmail.com](mailto:djamal.madougou@gmail.com)
