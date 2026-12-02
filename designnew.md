# SHA-YO AUTO — Design system actuel (audit code)

**Date de l’audit :** 25 novembre 2026  
**Périmètre :** site statique multipage Vite — `index.html`, `showroom.html`, `catalogue.html`, `services.html`, `a-propos.html`  
**Sources analysées :** `src/runway.css`, `src/sections.css`, `src/request-configurator.css`, `src/main.ts`, `src/request-configurator.ts`, `src/site.js`, `vite.config.ts`, balisage des pages, captures de contrôle à 1440 / 1024 / 768 / 390 / 360 px.

> Ce document décrit **le design system réellement implémenté**, pas l’ancien document `doc shayo/design (9).md`. En cas de conflit, le code source fait foi.

---

## 1. État des lieux

Le site repose aujourd’hui sur **trois couches CSS distinctes** qui cohabitent :

| Couche | Fichier | Rôle |
|---|---|---|
| Base globale + Showroom | `src/runway.css` | Reset, en-tête, panier, composants Showroom (`.rw__*`), variables `--rw-*`,responsive Showroom |
| Pages éditoriales | `src/sections.css` | Pages Accueil, Catalogue, Services, À propos : grilles, titres, boutons, cartes, modales, footer, marque de marques |
| Configurateur | `src/request-configurator.css` | Assistant de recherche en 4 étapes injecté dans le Showroom |

Il existe donc **deux namespaces de tokens** :

- `--rw-*` : Showroom et configurateur ;
- `--sy-*` : pages éditoriales.

Ils partagent les mêmes valeurs de base mais ne sont pas encore unifiés. Une troisième série de variables « template » (`--font-body--family`, `--color-primary-button-background`, `--style-border-radius-buttons-primary`) alimente encore `runway.css`.

**Stack :** Vite multipage, TypeScript pour le Showroom, JavaScript natif pour les interactions éditoriales, WebP pour les visuels, Google Fonts pour Plus Jakarta Sans. Aucune bibliothèque UI n’est utilisée dans les composants décrits ici.

---

## 2. Direction artistique

### Intention

Interface **automobile premium, éditoriale et minimaliste**. L’élégance vient de la typographie, des proportions, des espaces blancs et de la photographie automobile — pas d’effets décoratifs.

### Signatures de marque

- « L’automobile autrement. »
- « Qualité, confiance, élégance. »

### Mots-clés

`Premium` · `Sobre` · `Précis` · `Confiance` · `Automobile` · `Contemporain` · `Ouagadougou`

### Règles visuelles observées

- Fond blanc dominant, quelques bandeaux anthracite (`#mot-du-president`, footer).
- Pas de dégradé, pas de texture, pas d’ombre portée sur les conteneurs éditoriaux.
- Rayons généralement **carrés** (`--sy-radius: 0px`, `--rw-radius: 0px`).
- Rouge de marque utilisé comme accent rare : CTA principal, état actif, petits repères.
- Images de véhicules cadrées sur fond blanc, ratio constant.

---

## 3. Tokens

### 3.1 Tokens éditoriaux (`src/sections.css`)

```css
:root {
  --sy-font: "Plus Jakarta Sans", Helvetica, Arial, sans-serif;

  --sy-bg: #ffffff;
  --sy-surface: #ffffff;
  --sy-ink: #151413;
  --sy-muted: #66625c;
  --sy-line: #c8c8c8;
  --sy-soft: #dfdfdf;

  --sy-accent: #0e0e0e;
  --sy-accent-hover: #2b2a27;
  --sy-red: #e10600;
  --sy-red-hover: #c00500;
  --sy-on-accent: #ffffff;

  --sy-container: 1360px;
  --sy-radius: 0px;
  --sy-pill-radius: 30px;

  --sy-fast: 160ms ease-out;
  --sy-standard: 200ms ease-out;
}
```

### 3.2 Palette fonctionnelle

| Rôle | Valeur | Token |
|---|---|---|
| Fond de page / surface | `#ffffff` | `--sy-bg`, `--sy-surface` |
| Texte principal / anthracite | `#151413` | `--sy-ink` |
| Texte secondaire | `#66625c` | `--sy-muted` |
| Bordure fine | `#c8c8c8` | `--sy-line` |
| Surface secondaire | `#dfdfdf` | `--sy-soft` |
| CTA neutre | `#0e0e0e` | `--sy-accent` |
| CTA neutre survol | `#2b2a27` | `--sy-accent-hover` |
| Accent rouge de marque | `#e10600` | `--sy-red` |
| Accent rouge survol | `#c00500` | `--sy-red-hover` |
| Texte sur accent | `#ffffff` | `--sy-on-accent` |

Le rouge `#e10600` est la valeur **réellement utilisée** dans le code. L’ancien document (`design (9).md`) propose `#D64234` : cette valeur est obsolète.

### 3.3 Tokens Showroom (`runway.css` + inline `showroom.html`)

Le composant `<runway-section>` reçoit ses valeurs via un `style` inline long, qui sert de fournisseur de tokens :

```css
--rw-c-stage:#ffffff;
--rw-c-panel:#ffffff;
--rw-c-text:#151413;
--rw-c-muted:#66625c;
--rw-c-accent:#0e0e0e;
--rw-c-on-accent:#ffffff;
--rw-c-line:#c8c8c8;
--rw-panel-w:380px;
--rw-panel-pad-d:32px;
--rw-panel-pad-m:20px;
--rw-bar-r:20px;
--rw-speed:5s;
```

`runway.css` mappe ensuite ces valeurs :

```css
--rw-stage: var(--rw-c-stage, #ffffff);
--rw-panel: var(--rw-c-panel, #ffffff);
--rw-text: var(--rw-c-text, #151413);
--rw-muted: var(--rw-c-muted, #66625c);
--rw-accent: var(--rw-c-accent, #0e0e0e);
--rw-line: var(--rw-c-line, #c8c8c8);
```

Autres tokens notables : `--rw-h-d: 46px`, `--rw-h-m: 24px`, `--rw-ph-d: 18px`, `--rw-ph-m: 16px`, `--rw-thumb-d: 92px`, `--rw-thumb-m: 62px`, `--rw-ease: cubic-bezier(.16, 1, .3, 1)`.

---

## 4. Typographie

**Famille unique :** Plus Jakarta Sans, charges 400 / 500 / 600, chargée via Google Fonts sur toutes les pages.

### Échelle éditoriale

| Classe | Taille | Interlignage | Poids | Usage |
|---|---:|---:|---:|---|
| `.sy-eyebrow` | 10 px | 1.4 | 400 | Sur-titre uppercase, `letter-spacing: .16em` |
| `.sy-h1`, `.sy-h2` | 46 px | 1 | 400 | Titres de page et de section |
| `.sy-h3` | 18 px | 1.35 | 500 | Titres de cartes |
| `.sy-lead` | 14 px | 1.6 | 400 | Introduction section, `max-width: 62ch` |
| `.sy-text` | 13 px | 1.65 | 400 | Texte courant, `max-width: 62ch` |
| `.sy-note` | 11 px | 1.6 | 400 | Notes légales / réserves |
| `.sy-btn` | 13 px | 1.2 | 500 | Libellés de boutons |

Les titres utilisent `letter-spacing: -0.02em`. Sur mobile, `.sy-h1` et `.sy-h2` passent à **24 px**.

### Échelle Showroom

Le Showroom paramètre finement sa typographie via variables : titre 46 px desktop / 24 px mobile, sous-titre 12 px, labels 10 px desktop / 9 px mobile, prix 12 px, nom de pièce 13 px desktop / 12 px mobile.

---

## 5. Espacement, grille et rythme

### Conteneur

- Largeur maximale : **1360 px** (`.sy-wrap`).
- Padding horizontal : **40 px** desktop, **24 px** sous 1023 px, **20 px** sous 749 px.
- Les sections utilisent `padding: 96px 0` ; variante `.sy-section--tight` à `48px 0`. Sur mobile, les sections passent généralement à `56px 0` et les sections tight à `24px 0`.

### Grilles

- `.sy-grid` : grille 12 colonnes, `gap: 24px`, `gap: 16px` sous 749 px.
- `.sy-grid--2` : 6 colonnes par élément.
- `.sy-grid--3` : 4 colonnes par élément (puis 6 sous 1099 px, pleine largeur sous 749 px).
- `.sy-grid--4` : 3 colonnes par élément (puis 6 sous 1199 px).
- Variantes explicites `.sy-grid--cols-1 / 2 / 3` et `.gap-6` utilisées principalement par le catalogue.

### Rythme vertical observé

| Élément | Valeur courante |
|---|---:|
| `.sy-section-head` → contenu | 40 px (24 px mobile) |
| `.sy-actions` | margin-top 32 px |
| `.sy-dialog-inner` | gap 20 px, padding 24 px |
| `.sy-footer` | padding 80 px haut, 28 px bas |
| Boutons | min-height 44 px (42 px sur mobile dans l’accueil) |

---

## 6. Composants

### 6.1 En-tête

- Hauteur **88 px** desktop, **68 px** mobile ; **104 px** sur l’accueil mobile où la navigation passe sur une deuxième ligne.
- Structure en trois zones : logo à gauche, navigation au centre, actions à droite.
- Logo image : hauteur **64 px** desktop, **48 px** mobile, **40 px** sur l’accueil mobile.
- Navigation : 13 px desktop, 11 px mobile ; état actif souligné en `--sy-red`.
- Boutons d’action : cibles tactiles minimales **44 × 44 px** desktop, 38 px mobile.
- Barre inférieure : `1px solid #e4e4e4`.

### 6.2 Boutons

```css
.sy-btn { min-height:44px; padding:11px 20px; border:1px solid var(--sy-ink);
          border-radius:var(--sy-radius); font:500 13px var(--sy-font); }
```

Variantes :

- `.sy-btn--primary` : fond `--sy-accent`, texte blanc.
- `.sy-btn--ghost` : fond blanc, bordure anthracite.
- `.sy-btn--quiet` : bordure `--sy-line`.
- Accent rouge : un seul CTA de conversion par page reçoit `--sy-red` par défaut. Des exceptions locales existent : `.sy-location-actions .sy-btn--primary`, `.sy-about .sy-btn--primary`, `.sy-dialog--vehicle .sy-btn--primary`.

Le bouton principal du Showroom (`.rw__cta`) mesure **56 px** de haut (48 px pour le configurateur sur mobile), rayon 0, flèche animée au survol.

### 6.3 Titres de section

Motif standard :

```html
<div class="sy-section-head">
  <div>
    <span class="sy-eyebrow">…</span>
    <h2 class="sy-h2" id="…">…</h2>
  </div>
  <p class="sy-lead">…</p>
</div>
```

### 6.4 Cartes

- `.sy-card` : surface blanche, bordure 1 px `--sy-line`, rayon 0, padding 24 px.
- Cartes véhicule : image `.sy-card-img` 1200×760 recadrée en WebP, hauteur d’affichage 220 px desktop / 200 px mobile, corps `.sy-card-body` en flex colonne.
- Badge `.sy-badge` : fond `--sy-soft`, texte 10 px uppercase, rayon pilule 30 px.
- Lien d’action `.sy-card-cta` : `--sy-red`, 12 px, flèche `→`.
- Cartes de points de vente `.sy-location` : padding 32 px, min-height 220 px desktop, icône carrée 44 px avec fond rouge très léger `rgba(225,6,0,.08)`, CTA alignés en bas.

### 6.5 Filtres

`.sy-filter` : hauteur 44 px, bordure 1 px, rayon pilule ; état actif `aria-pressed="true"` en fond rouge avec texte blanc. Bouton de réinitialisation utilisant `.sy-btn--quiet`.

### 6.6 Bande de marques

- `.sy-marquee__track` : animation `sy-marquee 38s linear infinite`, translation `-50 %`.
- Deux groupes identiques, le second `aria-hidden="true"`.
- Logos : **140 × 40 px**, `object-fit: contain`, `filter: grayscale(1)`, `opacity: .58`.
- Pause au survol / focus ; défilement désactivé et remplacé par `overflow-x: auto` avec `prefers-reduced-motion`.

### 6.7 Modales

- `dialog.sy-dialog` : largeur `min(560px, 100vw - 32px)`, `max-height: 85dvh`, bordure `#d9d9d9`, rayon 0, `backdrop: #0005 + blur(4px)`.
- Variante véhicule : `min(760px, 100vw - 32px)`, `max-height: 92dvh` sur mobile, image 1200/760 `object-fit: contain`, métadonnées en 2 colonnes puis 1 colonne sur mobile.
- Deux usages métier : formulaire de devis/contact et fiche véhicule avec demande de prix WhatsApp.
- Fermeture : bouton, clic sur le backdrop, Échap ; focus rendu à l’élément déclencheur pour la fiche véhicule.

### 6.8 Formulaires

Champs à bordure fine, hauteur confortable, libellés 12–13 px, messages d’erreur `.sy-error`, note `.sy-form-note`. Validation côté client, puis ouverture de WhatsApp avec message encodé — aucun envoi serveur.

### 6.9 Footer

- Fond `--sy-ink`, texte blanc.
- Grille `1.6fr 1fr 1fr`, `gap: 48px`.
- Logo blanc officiel : **170 px** desktop, **130 px** mobile, sur fond anthracite.
- Liens secondaires `rgba(255,255,255,.86)`, notes `rgba(255,255,255,.5)`.

### 6.10 Showroom

- Deux modes de rendu définis dans `src/main.ts` : `ring` sur desktop et `classic` sur mobile.
- Ratio image constant : `CAR_AR = 1.58`.
- Scène plein écran, panneau latéral droit de 380 px sur desktop ; empilement vertical sur mobile.
- Quatre repères numérotés par véhicule : Motorisation + Transmission, État recherché, Budget estimatif, Couleur préférée.
- Assistant intégré `<request-configurator>` : 4 étapes, récapitulatif incluant le véhicule vu, réinitialisation au changement de modèle, envoi WhatsApp uniquement.
- Lightbox d’inspection, barre de progression, contrôles précédent/suivant, lecture automatique et état `aria-live`.

### 6.11 Éléments d’accessibilité présents

- Lien d’évitement `.sy-skip-link`.
- Classe `.sy-sr-only`.
- `aria-current` sur la navigation, `aria-pressed` sur les filtres, `aria-live` sur compteurs et statuts.
- Focus visible `outline: 2px solid #151413`, `outline-offset: 4px`.
- Cibles tactiles ≥ 44 px sur les composants principaux.
- `prefers-reduced-motion` pris en charge dans `runway.css` et `sections.css`.
- Contraste renforcé explicitement corrigé sur les CTA rouges.

---

## 7. Responsive

### Points de rupture utilisés

| Largeur | Rôle principal |
|---:|---|
| 1199 px | Grilles 4 colonnes → 2 colonnes |
| 1099 px | Grilles 3 colonnes → 2 colonnes ; adaptation Showroom tablette |
| 1023 px | Padding conteneur 24 px ; certaines grilles passent en 1 colonne |
| 749 px | Mobile : grilles 1 colonne, header compact, Showroom en mode `classic` |
| 374 px | Ajustements Showroom pour très petits écrans |

Autres requêtes : `min-width: 750px and max-height: 560px`, paysage ≤ 520 px, `hover: hover`, `hover: none`, `prefers-reduced-motion`.

### Comportements clés

- **Desktop** : sections larges, Showroom scindé en scène + panneau, cartes sur trois colonnes.
- **Tablette** : colonne logo réduite dans « Nous trouver », cartes sur deux colonnes, troisième carte en pleine largeur.
- **Mobile** : tout s’empile, logo centré, cartes pleine largeur, navigation horizontale, Showroom en une seule voiture active sans chevauchement.
- Aucun débordement horizontal détecté lors des contrôles à 1440, 1024, 768, 390 et 360 px.

---

## 8. Assets

| Type | Format | Convention observée |
|---|---|---|
| Véhicules catalogue | WebP | 1200 × 760, fond blanc normalisé |
| Véhicules Showroom | WebP | Ratio 1.58, cadrage centré, fond blanc |
| Logos marques | WebP | 140 × 40, transparent, grisé via CSS |
| Logo en-tête | WebP | Fond transparent, hauteur contrôlée par CSS |
| Logo footer | WebP | Version blanche, fond transparent, 170 / 130 px |
| Photos éditoriales | WebP | Façade SHA-YO, portrait du président |

Les fichiers dans `src/assets/images/` sont soit transformés par Vite, soit copiés tels quels dans `dist/` par le plugin `copy-unbundled-src-assets` de `vite.config.ts`.

---

## 9. Points forts

1. **Cohérence visuelle forte** : une seule police, une palette courte, des rayons carrés, beaucoup de blanc.
2. **Tokens explicites** pour les pages éditoriales et pour le Showroom.
3. **Composants réutilisables** : `.sy-section`, `.sy-wrap`, `.sy-section-head`, `.sy-btn`, `.sy-card`, `.sy-dialog`.
4. **Responsive travaillé**, notamment sur le Showroom où le mode mobile a été spécifiquement corrigé.
5. **Accessibilité intégrée** : skip link, ARIA, focus visible, reduced motion.
6. **Pas de dépendance UI externe** dans l’interface ; le CSS reste lisible et directement auditable.
7. **Contenu maîtrisé** : aucun prix, kilométrage ou témoignage inventé ; les demandes passent par WhatsApp.

---

## 10. Dette technique et incohérences relevées

| # | Constat | Impact | Recommandation |
|---:|---|---|---|
| 1 | `#mot-du-president .sy-eyebrow { color: #ff0000; }` est codé en dur dans `runway.css` | Rouge différent de `--sy-red` (`#e10600`) | Remplacer par `var(--sy-red)` |
| 2 | Deux namespaces de tokens (`--sy-*`, `--rw-*`) avec des valeurs redondantes | Risque de divergence | Créer des tokens globaux puis faire pointer les deux namespaces dessus |
| 3 | Variables template héritées (`--font-body--family`, `--color-primary-button-*`) encore actives | Tokens moins lisibles | Documenter leur rôle ou les migrer progressivement |
| 4 | Nombreux blocs `@media` dans `sections.css`, avec des surcharges `.sy-home` en fin de fichier | Difficile à maintenir | Regrouper par composant ou introduire des couches CSS |
| 5 | Espacements souvent en valeurs littérales (24, 32, 40, 64, 96 px) | Rythme moins systématique | Introduire `--sy-space-1` … `--sy-space-6` |
| 6 | Règle « un seul CTA rouge par page » déjà contournée par plusieurs exceptions locales | Accent moins prévisible | Formaliser une liste unique de destinations d’accent |
| 7 | Focus outline codé en dur à plusieurs endroits | Dérive possible | Tokeniser `--sy-focus-ring` |
| 8 | `vite.config.ts` charge Tailwind alors que le style est écrit à la main | Dépendance probablement vestigiale | Vérifier puis retirer si inutilisée |
| 9 | `showroom.html` et `metadata.json` contiennent encore « Maison Auto » dans certains titres | Incohérence de marque | Alignement éditorial à prévoir |
| 10 | Le rouge n’existe pas encore comme token partagé côté Showroom/configurateur | Le configurateur reste neutre alors que d’autres CTA sont rouges | Décider d’une règle unique et documenter les exceptions |

---

## 11. Règles d’usage recommandées

### À faire

- Utiliser `.sy-section` + `.sy-wrap` pour toute nouvelle section éditoriale.
- Utiliser `.sy-section-head` pour le couple titre + introduction.
- Utiliser `.sy-btn--primary` pour l’action principale et réserver le rouge aux CTA réellement stratégiques.
- Réutiliser `.sy-card`, `.sy-badge`, `.sy-filter`, `.sy-dialog` avant de créer un composant équivalent.
- Garder les illustrations de véhicules au ratio 1.58 avec fond blanc.
- Vérifier à 1440, 1024, 768, 390 et 360 px avant de livrer une modification.

### À éviter

- Introduire une nouvelle police ou un nouveau rouge.
- Ajouter des ombres, dégradés ou textures sur les sections éditoriales.
- Remplacer les tokens par des couleurs codées en dur.
- Modifier le `style` inline de `<runway-section>` sans mesurer l’impact sur tout le Showroom.
- Modifier la logique du configurateur sans vérifier la réinitialisation au changement de véhicule.
- Ajouter des données commerciales non validées (prix, kilométrage, disponibilité, témoignages).

---

## 12. Fichiers de référence

| Fichier | À consulter pour |
|---|---|
| `src/sections.css` | Tokens `--sy-*`, composants éditoriaux, responsive général |
| `src/runway.css` | Reset global, header, Showroom, animations, reduced motion |
| `src/request-configurator.css` | Styles de l’assistant 4 étapes |
| `src/main.ts` | Logique Showroom, rendu `ring` / `classic`, panier, configurateur |
| `src/request-configurator.ts` | Questions, récapitulatif, message WhatsApp |
| `src/site.js` | Filtres catalogue, fiche véhicule, formulaire de devis |
| `showroom.html` | Fournisseur inline des tokens `--rw-*` et structure du Showroom |
| `index.html` | Ordre des sections de la page d’accueil |
| `vite.config.ts` | Entrées multipages et copie des assets non bundlés |

---

## Conclusion

Le design system actuel est **cohérent et déjà solide** : palette courte, typographie unique, composants réutilisables, responsive vérifié et attention réelle à l’accessibilité. Sa principale faiblesse n’est pas visuelle mais **structurelle** : deux namespaces de tokens, des surcharges responsive dispersées et quelques valeurs codées en dur.

La priorité n’est donc pas de redessiner le site, mais de **consolider les tokens existants**, documenter les règles d’accent rouge et regrouper les surcharges responsive, tout en préservant le comportement du Showroom et la sobriété premium actuelle.
