# DD Tools - Brief projet pour l'agent IA

## Objectif du projet

DD Tools est une plateforme web gratuite et open source qui regroupe de petits outils utiles pour le quotidien. Le projet doit etre simple, rapide, clair et efficace. Chaque outil doit repondre a un besoin precis sans ajouter de complexite inutile.

La plateforme sera hebergee sur Vercel. Elle doit donc etre optimisee pour un deploiement web moderne, avec une interface responsive, rapide a charger et facile a maintenir.

## Vision generale

DD Tools doit donner l'impression d'un produit serieux, fiable, moderne et minimaliste. L'utilisateur doit comprendre immediatement ce qu'il peut faire, trouver rapidement l'outil dont il a besoin, l'utiliser sans inscription et obtenir un resultat clair.

Le site ne doit pas ressembler a une landing page marketing. La premiere page doit presenter directement les outils disponibles et permettre d'y acceder rapidement.

## Public cible

La plateforme s'adresse a tous les utilisateurs qui ont besoin d'outils simples :

- etudiants ;
- developpeurs ;
- freelances ;
- createurs de contenu ;
- professionnels ;
- utilisateurs occasionnels.

L'interface doit rester accessible a une personne non technique.

## Outils a realiser

### 1. Convertisseur de devises

Permettre a l'utilisateur de convertir un montant d'une devise vers une autre.

Fonctionnalites attendues :

- champ pour saisir le montant ;
- selection de la devise source ;
- selection de la devise cible ;
- affichage du resultat ;
- bouton pour inverser les devises.

L'outil doit rester simple. Ne pas ajouter de graphiques, historique complexe ou tableau financier avance.

### 2. Generateur de mots de passe

Permettre de generer rapidement un mot de passe securise.

Fonctionnalites attendues :

- choix de la longueur ;
- options pour inclure majuscules, minuscules, chiffres et caracteres speciaux ;
- bouton de generation ;
- bouton pour copier le resultat ;
- indication simple du niveau de robustesse.

L'outil doit privilegier la clarte. Les options doivent etre limitees aux reglages vraiment utiles.

### 3. Generateur de QR Code

Permettre de creer un QR Code a partir d'un texte ou d'une URL.

Fonctionnalites attendues :

- champ pour saisir le contenu ;
- generation du QR Code ;
- bouton pour telecharger l'image ;
- bouton pour copier ou reutiliser le contenu.

Ne pas ajouter de personnalisation avancee au debut. L'objectif est d'obtenir un QR Code rapidement.

### 4. Generateur de UUID

Permettre de generer un ou plusieurs UUID.

Fonctionnalites attendues :

- generation d'un UUID ;
- bouton pour copier ;
- option simple pour generer plusieurs UUID ;
- affichage propre des resultats.

L'outil doit etre direct et tres rapide a utiliser.

### 5. Compresseur d'images

Permettre de reduire le poids d'une image.

Fonctionnalites attendues :

- zone d'import d'image ;
- affichage du poids original ;
- compression cote navigateur si possible ;
- affichage du nouveau poids ;
- bouton de telechargement de l'image compressee.

L'outil doit rester simple. Pas besoin d'editeur photo avance.

### 6. Redimensionneur d'images

Permettre de modifier les dimensions d'une image.

Fonctionnalites attendues :

- import d'image ;
- champs largeur et hauteur ;
- option pour conserver les proportions ;
- apercu simple ;
- bouton de telechargement.

L'experience doit etre fluide, sans panneau de reglages complexe.

### 7. Fusionner plusieurs PDF

Permettre de combiner plusieurs fichiers PDF en un seul.

Fonctionnalites attendues :

- import de plusieurs fichiers PDF ;
- affichage de la liste des fichiers ;
- possibilite de supprimer un fichier de la liste ;
- fusion des PDF ;
- telechargement du PDF final.

L'ordre des fichiers doit etre clair. Si le glisser-deposer pour changer l'ordre est simple a implementer, l'ajouter. Sinon, garder une liste simple.

### 8. Convertisseur d'heure

Permettre de convertir une heure entre plusieurs fuseaux horaires.

Fonctionnalites attendues :

- selection d'une date et d'une heure ;
- choix du fuseau horaire source ;
- choix du fuseau horaire cible ;
- affichage de l'heure convertie.

L'outil doit rester lisible et ne pas devenir un calendrier complexe.

### 9. Chronometre

Permettre a l'utilisateur de mesurer simplement une duree.

Fonctionnalites attendues :

- bouton demarrer ;
- bouton pause ;
- bouton reprendre ;
- bouton reinitialiser ;
- affichage clair du temps ecoule ;
- option simple pour enregistrer des tours si cela reste facile a implementer.

L'outil doit rester tres direct. Il ne doit pas devenir une application de gestion du temps complexe.

### 10. Convertisseur de mesure

Permettre de convertir rapidement une valeur entre plusieurs unites de mesure.

Fonctionnalites attendues :

- champ pour saisir la valeur ;
- choix du type de mesure, par exemple longueur, poids, temperature ou volume ;
- selection de l'unite source ;
- selection de l'unite cible ;
- affichage du resultat.

Commencer avec les conversions les plus courantes. Ne pas chercher a couvrir toutes les unites possibles des la premiere version.

## Structure recommandee du site

### Page d'accueil

La page d'accueil doit afficher directement les outils.

Elements attendus :

- en-tete simple avec le nom DD Tools ;
- courte phrase de presentation ;
- grille d'outils ;
- acces rapide a chaque outil ;
- lien vers le depot open source si disponible.

La page doit etre utile des le premier ecran. Eviter les grandes sections decoratives ou les textes marketing longs.

### Pages d'outils

Chaque outil doit avoir sa propre page ou son propre espace dedie.

Structure recommandee :

- titre de l'outil ;
- courte description ;
- formulaire principal ;
- resultat ;
- actions utiles comme copier, telecharger ou reinitialiser.

Les outils doivent avoir une structure visuelle coherente pour que l'utilisateur retrouve toujours la meme logique.

## Contraintes de style

Respecter strictement l'identite visuelle definie dans `style.txt`.

### Personnalite

La marque doit etre :

- serieuse ;
- fiable ;
- elegante ;
- moderne ;
- minimaliste.

Elle ne doit pas etre :

- ludique ;
- enfantine ;
- surchargee ;
- tape-a-l'oeil ;
- excessivement luxueuse.

### Couleurs

Utiliser uniquement ces couleurs permanentes :

- couleur principale : `#f88112` ;
- couleur secondaire : `#111111` ;
- couleur de fond : `#FAFAFA` ;
- blanc pour les cartes et zones de contenu.

Les couleurs de succes, d'erreur ou d'avertissement doivent etre reservees aux messages systeme.

Ne pas utiliser de degrade.

### Typographie

Police principale : SF Pro Display.

Si elle n'est pas disponible, utiliser une pile systeme proche :

```css
font-family: "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
```

Styles :

- titres en SemiBold ;
- sous-titres en Medium ;
- textes courants en Regular.

Ne pas utiliser de police decorative.

### Composants

Boutons :

- simples ;
- coins arrondis ;
- couleur principale pour les actions importantes ;
- pas de degrade ;
- pas d'effet brillant.

Cartes :

- fond blanc ;
- ombres tres legeres ;
- espacement genereux ;
- coins arrondis moderes.

Icones :

- modernes ;
- professionnelles ;
- uniformes ;
- pas de stickers ;
- utiliser une bibliotheque comme Lucide Icons si possible.

Animations :

- rapides ;
- fluides ;
- discretes ;
- uniquement quand elles ameliorent la comprehension.

## Principes UX

- L'utilisateur doit pouvoir utiliser un outil sans creer de compte.
- Chaque outil doit tenir dans un parcours court.
- Les actions importantes doivent etre visibles.
- Les resultats doivent etre faciles a copier ou telecharger.
- Les messages d'erreur doivent etre simples et utiles.
- L'interface doit etre responsive sur mobile, tablette et desktop.
- Eviter les options avancees inutiles.
- Privilegier la rapidite et la lisibilite.

## Contraintes techniques

Le projet doit etre compatible avec un hebergement sur Vercel.

Recommandations :

- utiliser une stack moderne adaptee a Vercel, par exemple Next.js ;
- garder les outils autant que possible cote navigateur ;
- eviter les dependances lourdes si une solution simple existe ;
- organiser le code pour pouvoir ajouter facilement de nouveaux outils ;
- mettre le code de chaque outil dans un dossier dedie ;
- garder chaque outil le plus independant possible des autres outils ;
- eviter de melanger la logique metier de plusieurs outils dans les memes fichiers ;
- prevoir des composants reutilisables pour les formulaires, boutons, cartes et actions de copie ;
- ne pas stocker de fichiers utilisateurs sur un serveur ;
- traiter les fichiers localement dans le navigateur lorsque c'est possible.

### Organisation par outil

Chaque outil doit avoir son propre dossier afin de pouvoir extraire facilement son code vers un depot separe. Cette organisation est importante car certains contributeurs pourront vouloir modifier ou ameliorer un outil individuellement sans toucher au reste de la plateforme.

Exemple d'organisation possible :

```txt
src/
  tools/
    password-generator/
    uuid-generator/
    qr-code-generator/
    currency-converter/
    time-converter/
    stopwatch/
    measurement-converter/
    image-compressor/
    image-resizer/
    pdf-merger/
```

Chaque dossier d'outil peut contenir :

- le composant principal de l'outil ;
- la logique de traitement ;
- les fonctions utilitaires propres a l'outil ;
- les types ou constantes propres a l'outil ;
- les tests de l'outil si le projet en contient.

Les composants vraiment communs, comme les boutons, champs de formulaire, cartes, messages systeme ou fonctions de copie, doivent rester dans un dossier partage.

## Open source

Le projet doit etre pense comme un projet open source propre.

Prevoir :

- un README clair ;
- une structure de code lisible ;
- des noms de fichiers explicites ;
- des composants simples a comprendre ;
- une licence open source ;
- une architecture facile a etendre.

## Phases de developpement

Le projet doit etre developpe en 5 phases maximum. Chaque phase doit produire un resultat utilisable, meme si certaines fonctionnalites restent simples au debut.

L'agent IA doit avancer progressivement et eviter de tout construire en meme temps. A la fin de chaque sprint, le projet doit rester propre, coherent et deployable sur Vercel.

### Sprint 1 - Base du projet et interface globale

Objectif : mettre en place les fondations du projet.

A realiser :

- initialiser le projet avec une stack compatible Vercel ;
- creer la structure globale du site ;
- mettre en place le design system minimaliste ;
- creer les composants communs : boutons, champs, cartes, messages, layout ;
- creer la page d'accueil avec la grille des outils ;
- preparer l'organisation `src/tools/` avec un dossier dedie par outil.

Resultat attendu :

- une base propre ;
- une page d'accueil fonctionnelle ;
- une navigation claire vers les pages d'outils ;
- un design coherent avec `style.txt`.

### Sprint 2 - Outils simples et rapides

Objectif : livrer les premiers outils faciles a implementer pour valider la structure.

A realiser :

- generateur de mots de passe ;
- generateur de UUID ;
- generateur de QR Code ;
- chronometre.

Resultat attendu :

- chaque outil a sa propre page ou son propre espace ;
- chaque outil a son dossier dedie ;
- les actions principales fonctionnent : generer, copier, telecharger ou reinitialiser selon le cas.

### Sprint 3 - Outils de conversion

Objectif : ajouter les outils bases sur des calculs ou conversions simples.

A realiser :

- convertisseur d'heure ;
- convertisseur de mesure ;
- convertisseur de devises.

Resultat attendu :

- les conversions sont claires et rapides ;
- les formulaires restent simples ;
- les resultats sont visibles immediatement ;
- le convertisseur de devises reste simple, sans graphique ni interface financiere complexe.

### Sprint 4 - Outils de fichiers

Objectif : ajouter les outils qui manipulent des fichiers tout en restant simples.

A realiser :

- redimensionneur d'images ;
- compresseur d'images ;
- fusion de PDF.

Resultat attendu :

- les fichiers sont traites localement dans le navigateur quand c'est possible ;
- aucun fichier utilisateur n'est stocke sur un serveur ;
- les interfaces d'import, d'apercu et de telechargement restent simples ;
- si une fonctionnalite devient trop complexe, livrer d'abord une version minimale fiable.

### Sprint 5 - Finition, qualite et preparation open source

Objectif : rendre le projet presentable, stable et pret pour le portfolio.

A realiser :

- verifier le responsive mobile, tablette et desktop ;
- harmoniser les espacements, les tailles et les etats visuels ;
- corriger les erreurs d'accessibilite evidentes ;
- ajouter les messages d'erreur utiles ;
- nettoyer le code ;
- verifier que chaque outil reste bien separe dans son dossier ;
- preparer le README, la licence et les informations open source ;
- tester le deploiement sur Vercel.

Resultat attendu :

- une plateforme utilisable ;
- un code lisible ;
- une structure facile a maintenir ;
- une presentation solide pour un portfolio.

## Resultat attendu

L'agent IA doit livrer une plateforme claire, minimaliste et fonctionnelle, avec des outils simples qui marchent bien. Le projet doit donner une bonne impression dans un portfolio : propre, utile, coherent, rapide et facile a comprendre.

L'objectif n'est pas de creer des outils ultra complexes. L'objectif est de montrer une execution propre, une bonne experience utilisateur et une base technique saine.
