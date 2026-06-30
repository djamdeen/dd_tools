# DD Tools

Plateforme web gratuite et open source qui regroupe des outils simples pour le quotidien. Sans inscription, rapide et traitement local dans le navigateur lorsque c'est possible.

**Dépôt :** [github.com/djamdeen/dd_tools](https://github.com/djamdeen/dd_tools)  
**Contact :** [djamal.madougou@gmail.com](mailto:djamal.madougou@gmail.com)

## Outils disponibles

| Outil | Route | Traitement |
|---|---|---|
| Convertisseur de devises | `/tools/currency-converter` | API serveur (ExchangeRate-API) |
| Générateur de mots de passe | `/tools/password-generator` | Navigateur |
| Générateur de QR Code | `/tools/qr-code-generator` | Navigateur |
| Générateur d'UUID | `/tools/uuid-generator` | Navigateur |
| Compresseur d'images | `/tools/image-compressor` | Navigateur |
| Redimensionneur d'images | `/tools/image-resizer` | Navigateur |
| Fusionneur de PDF | `/tools/pdf-merger` | Navigateur |
| Convertisseur d'heure | `/tools/time-converter` | Navigateur |
| Chronomètre | `/tools/stopwatch` | Navigateur |
| Convertisseur de mesure | `/tools/measurement-converter` | Navigateur |

## Stack technique

- [Next.js 16](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Lucide Icons](https://lucide.dev/)

## Prérequis

- Node.js 20 ou supérieur
- npm 10 ou supérieur

## Installation

```bash
git clone https://github.com/djamdeen/dd_tools.git
cd dd_tools
npm install
```

## Configuration

Copiez le fichier d'exemple puis renseignez les variables nécessaires :

```bash
cp .env.example .env.local
```

| Variable | Obligatoire | Description |
|---|---|---|
| `EXCHANGE_RATE_API_KEY` | Oui* | Clé API [ExchangeRate-API](https://www.exchangerate-api.com/) pour le convertisseur de devises |
| `NEXT_PUBLIC_SITE_URL` | Non | URL publique du site (ex. `https://votre-domaine.vercel.app`) |

\* Obligatoire uniquement pour le convertisseur de devises. Les autres outils fonctionnent sans clé API.

La clé ExchangeRate-API reste **côté serveur** via les routes `/api/exchange-rates/*` et n'est jamais exposée au navigateur.

## Scripts

```bash
npm run dev      # Serveur de développement (http://localhost:3000)
npm run build    # Build de production
npm run start    # Démarrer le build de production
npm run lint     # Vérification ESLint
```

## Structure du projet

```txt
src/
  app/                    # Routes Next.js et API
    api/exchange-rates/   # Proxy serveur pour les taux de change
    tools/[slug]/         # Pages dynamiques des outils
  components/
    home/                 # Composants de la page d'accueil
    layout/               # Header, Footer, layout des pages outils
    tools/                # Association outil -> composant React
    ui/                   # Design system (Button, Input, Card, etc.)
  lib/                    # Utilitaires et configuration partagés
    site-config.ts        # Liens, contact, métadonnées du site
    tools.ts              # Catalogue des outils
  tools/                  # Un dossier par outil (logique isolée)
    password-generator/
      PasswordGeneratorTool.tsx   # Interface
      generate-password.ts        # Logique métier
      constants.ts                # Constantes propres à l'outil
      index.ts                    # Exports publics
```

### Ajouter un nouvel outil

Voir le guide détaillé dans [CONTRIBUTING.md](./CONTRIBUTING.md).

En résumé :

1. Créer un dossier dans `src/tools/<tool-id>/`
2. Déclarer l'outil dans `src/lib/tools.ts`
3. Enregistrer le composant dans `src/components/tools/ToolRenderer.tsx` et `src/lib/registered-tools.ts`

## Déploiement sur Vercel

1. Importer le dépôt GitHub sur [Vercel](https://vercel.com/)
2. Ajouter la variable d'environnement `EXCHANGE_RATE_API_KEY`
3. (Optionnel) Ajouter `NEXT_PUBLIC_SITE_URL` avec l'URL de production
4. Déployer — aucune configuration supplémentaire requise

```bash
npm run build   # Vérifier le build en local avant déploiement
```

## Contribution

Les contributions sont les bienvenues. Consultez [CONTRIBUTING.md](./CONTRIBUTING.md) pour les conventions et le processus.

## Licence

Ce projet est sous licence [MIT](./LICENSE).

## Contact

Pour toute question ou suggestion : [djamal.madougou@gmail.com](mailto:djamal.madougou@gmail.com)
