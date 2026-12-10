# Case d'art

Site vitrine et catalogue d'une maison d'art : des pièces uniques à acquérir sur demande, sans paiement en ligne.

## Stack

- Next.js 16 (App Router, Turbopack) et TypeScript
- Tailwind CSS v4
- GSAP (ScrollTrigger, SplitText, Flip) et Lenis pour le scroll fluide
- Zustand pour la sélection et les favoris (gardés dans le navigateur)
- Icônes Phosphor, polices Rugis (titres) et Satoshi (texte)

## Commandes

```bash
pnpm install
pnpm build
pnpm start
```

## Contenu

- Catalogue des œuvres : `lib/data.ts`
- Textes FR / EN : `lib/i18n.ts` (le bouton FR € / EN $ change la langue et la devise)
- Images : `public/images` (photos Pexels, libres de droits)

## SEO

Métadonnées complètes, images Open Graph générées (`/opengraph-image` et une par œuvre), `sitemap.xml`, `robots.txt`, manifeste et données structurées (ArtGallery, VisualArtwork). L'URL de production est définie dans `SITE_URL` (`lib/data.ts`).
