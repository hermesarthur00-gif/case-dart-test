export type Locale = "fr" | "en";
export type L = { fr: string; en: string };

export type CategoryKey = "painting" | "sculpture" | "photography" | "textile" | "ceramics" | "print";
export type SizeKey = "small" | "medium" | "large" | "monumental";
export type ColorKey = "black" | "white" | "grey" | "blue" | "ochre" | "earth" | "green" | "red";
export type TechniqueKey =
  | "oil"
  | "acrylic"
  | "ink"
  | "watercolor"
  | "bronze"
  | "wood"
  | "resin"
  | "silver"
  | "pigment"
  | "stoneware"
  | "wool"
  | "monotype";

export type Artwork = {
  slug: string;
  ref: string;
  title: L;
  category: CategoryKey;
  technique: TechniqueKey;
  medium: L;
  dimensions: string;
  size: SizeKey;
  color: ColorKey;
  price: number;
  year: number;
  available: boolean;
  framable: boolean;
  isNew: boolean;
  image: string;
  short: L;
  story: L;
  weight: string;
};

export const SITE_URL = "https://case-dart-test.vercel.app";

export const CATEGORIES: { key: CategoryKey; label: L; image: string }[] = [
  { key: "painting", label: { fr: "Peinture", en: "Painting" }, image: "/images/monochrome-i.jpg" },
  { key: "sculpture", label: { fr: "Sculpture", en: "Sculpture" }, image: "/images/masque-d-ogoun.jpg" },
  { key: "photography", label: { fr: "Photographie", en: "Photography" }, image: "/images/memoire.jpg" },
  { key: "textile", label: { fr: "Art textile", en: "Textile art" }, image: "/images/trame.jpg" },
  { key: "ceramics", label: { fr: "Céramique", en: "Ceramics" }, image: "/images/anneau.jpg" },
  { key: "print", label: { fr: "Estampe", en: "Print" }, image: "/images/diagonale.jpg" },
];

export const SIZES: { key: SizeKey; label: L; range: string }[] = [
  { key: "small", label: { fr: "Petit", en: "Small" }, range: "< 40 cm" },
  { key: "medium", label: { fr: "Moyen", en: "Medium" }, range: "40 – 80 cm" },
  { key: "large", label: { fr: "Grand", en: "Large" }, range: "80 – 120 cm" },
  { key: "monumental", label: { fr: "Monumental", en: "Monumental" }, range: "> 120 cm" },
];

export const COLORS: { key: ColorKey; label: L; hex: string }[] = [
  { key: "black", label: { fr: "Noir", en: "Black" }, hex: "#111111" },
  { key: "white", label: { fr: "Blanc", en: "White" }, hex: "#FAFAF7" },
  { key: "grey", label: { fr: "Gris", en: "Grey" }, hex: "#9A9A96" },
  { key: "blue", label: { fr: "Bleu", en: "Blue" }, hex: "#2340D8" },
  { key: "ochre", label: { fr: "Ocre", en: "Ochre" }, hex: "#C08A3E" },
  { key: "earth", label: { fr: "Terre", en: "Earth" }, hex: "#8A4B2F" },
  { key: "green", label: { fr: "Vert", en: "Green" }, hex: "#3E6B55" },
  { key: "red", label: { fr: "Rouge", en: "Red" }, hex: "#B3362C" },
];

export const TECHNIQUES: { key: TechniqueKey; label: L }[] = [
  { key: "oil", label: { fr: "Huile", en: "Oil" } },
  { key: "acrylic", label: { fr: "Acrylique", en: "Acrylic" } },
  { key: "ink", label: { fr: "Encre", en: "Ink" } },
  { key: "watercolor", label: { fr: "Aquarelle", en: "Watercolour" } },
  { key: "bronze", label: { fr: "Bronze", en: "Bronze" } },
  { key: "wood", label: { fr: "Bois", en: "Wood" } },
  { key: "resin", label: { fr: "Résine", en: "Resin" } },
  { key: "silver", label: { fr: "Argentique", en: "Silver print" } },
  { key: "pigment", label: { fr: "Pigmentaire", en: "Pigment print" } },
  { key: "stoneware", label: { fr: "Grès", en: "Stoneware" } },
  { key: "wool", label: { fr: "Laine", en: "Wool" } },
  { key: "monotype", label: { fr: "Monotype", en: "Monotype" } },
];

export const FRAMES: { key: string; label: L; add: number; color: string; mat: string }[] = [
  { key: "none", label: { fr: "Sans cadre", en: "No frame" }, add: 0, color: "transparent", mat: "transparent" },
  { key: "oak", label: { fr: "Chêne naturel", en: "Natural oak" }, add: 240, color: "#C8A67A", mat: "#FFFFFF" },
  { key: "black", label: { fr: "Noir mat", en: "Matte black" }, add: 220, color: "#1A1A1A", mat: "#FFFFFF" },
  { key: "white", label: { fr: "Blanc galerie", en: "Gallery white" }, add: 220, color: "#FFFFFF", mat: "#F3F3F0" },
];

const a = (x: Artwork) => x;

export const ARTWORKS: Artwork[] = [
  a({
    slug: "sentinelle", ref: "CDA-0142", title: { fr: "Sentinelle", en: "Sentinel" }, category: "sculpture", technique: "wood",
    medium: { fr: "Bois d'iroko sculpté", en: "Carved iroko wood" }, dimensions: "62 × 24 × 18 cm", size: "medium", color: "earth",
    price: 6200, year: 2023, available: true, framable: false, isNew: false, image: "/images/sentinelle.jpg", weight: "4,2 kg",
    short: { fr: "Taillé dans un seul bloc d'iroko, ce masque veille sur les seuils de la maison.", en: "Carved from a single block of iroko, this mask watches over the thresholds of the house." },
    story: { fr: "Ses lignes verticales et son visage fermé évoquent les gardiens des seuils, ceux qui protègent la maison. Le bois a été huilé à la main pendant trois semaines pour obtenir cette profondeur.", en: "Its vertical lines and closed face recall the guardians of thresholds, those who protect the home. The wood was hand-oiled for three weeks to reach this depth." },
  }),
  a({
    slug: "monochrome-i", ref: "CDA-0187", title: { fr: "Monochrome I", en: "Monochrome I" }, category: "painting", technique: "oil",
    medium: { fr: "Huile sur toile", en: "Oil on canvas" }, dimensions: "120 × 90 × 4 cm", size: "large", color: "black",
    price: 5600, year: 2024, available: true, framable: true, isNew: false, image: "/images/monochrome-i.jpg", weight: "6,5 kg",
    short: { fr: "Une huile épaisse, travaillée au couteau. Le noir se retire pour laisser passer la toile brute.", en: "Thick oil worked with a palette knife. The black recedes to let the raw canvas through." },
    story: { fr: "Première pièce d'une série de quatre, peinte pendant l'hiver 2024. Les couches successives d'huile, raclées puis reprises, laissent une surface en relief qui change selon l'heure et la lumière de la pièce.", en: "First piece of a series of four, painted in the winter of 2024. Successive layers of oil, scraped and reworked, leave a relief surface that shifts with the hour and the light of the room." },
  }),
  a({
    slug: "la-danseuse", ref: "CDA-0151", title: { fr: "La Danseuse", en: "The Dancer" }, category: "sculpture", technique: "bronze",
    medium: { fr: "Bronze patiné", en: "Patinated bronze" }, dimensions: "48 × 20 × 16 cm", size: "medium", color: "ochre",
    price: 4800, year: 2022, available: true, framable: false, isNew: false, image: "/images/la-danseuse.jpg", weight: "7,8 kg",
    short: { fr: "Un corps tendu vers le ciel, saisi au sommet du mouvement.", en: "A body reaching for the sky, caught at the peak of its movement." },
    story: { fr: "Fondue à la cire perdue, la pièce garde la trace des doigts du sculpteur. La patine brune, réchauffée au chalumeau, accroche la lumière sur chaque courbe.", en: "Cast using the lost-wax process, the piece keeps the trace of the sculptor's fingers. The brown patina, warmed with a torch, catches the light on every curve." },
  }),
  a({
    slug: "silence-blanc", ref: "CDA-0176", title: { fr: "Silence blanc", en: "White Silence" }, category: "painting", technique: "acrylic",
    medium: { fr: "Acrylique sur toile", en: "Acrylic on canvas" }, dimensions: "100 × 80 cm", size: "large", color: "white",
    price: 3400, year: 2024, available: true, framable: true, isNew: false, image: "/images/silence-blanc.jpg", weight: "4,1 kg",
    short: { fr: "Des blancs superposés, traversés d'un seul geste noir.", en: "Layered whites, crossed by a single black gesture." },
    story: { fr: "Une peinture lente, construite en douze couches de blanc. Le trait noir est venu en dernier, en une seule fois, sans retouche.", en: "A slow painting built from twelve layers of white. The black stroke came last, in one go, with no retouching." },
  }),
  a({
    slug: "masque-d-ogoun", ref: "CDA-0133", title: { fr: "Masque d'Ogoun", en: "Mask of Ogun" }, category: "sculpture", technique: "wood",
    medium: { fr: "Bois et pigments naturels", en: "Wood and natural pigments" }, dimensions: "40 × 22 × 12 cm", size: "medium", color: "earth",
    price: 3900, year: 2021, available: true, framable: false, isNew: true, image: "/images/masque-d-ogoun.jpg", weight: "2,3 kg",
    short: { fr: "Le visage calme du forgeron, entre force et retenue.", en: "The calm face of the blacksmith, between strength and restraint." },
    story: { fr: "Sculpté dans un bois dur puis teinté de pigments végétaux, le masque rend hommage à Ogoun, figure du travail du fer et des chemins ouverts.", en: "Carved in hardwood and tinted with plant pigments, the mask pays tribute to Ogun, figure of ironwork and open roads." },
  }),
  a({
    slug: "trait-d-encre", ref: "CDA-0190", title: { fr: "Trait d'encre", en: "Ink Stroke" }, category: "painting", technique: "ink",
    medium: { fr: "Encre et acrylique sur toile", en: "Ink and acrylic on canvas" }, dimensions: "90 × 70 cm", size: "large", color: "blue",
    price: 2900, year: 2025, available: true, framable: true, isNew: true, image: "/images/trait-d-encre.jpg", weight: "3,2 kg",
    short: { fr: "Un bleu nuit posé d'un seul souffle sur un fond d'écume.", en: "A midnight blue laid down in a single breath over a foam-white ground." },
    story: { fr: "L'encre a été versée puis guidée au balai large. Le hasard du séchage a dessiné les bords, que l'artiste a choisi de garder intacts.", en: "The ink was poured then guided with a wide broom. The chance of drying drew the edges, which the artist chose to keep intact." },
  }),
  a({
    slug: "floraison", ref: "CDA-0158", title: { fr: "Floraison", en: "Blooming" }, category: "sculpture", technique: "bronze",
    medium: { fr: "Bronze à patine sombre", en: "Dark patinated bronze" }, dimensions: "36 × 18 × 14 cm", size: "small", color: "black",
    price: 3750, year: 2023, available: true, framable: false, isNew: false, image: "/images/floraison.jpg", weight: "5,1 kg",
    short: { fr: "Un buste couronné de fleurs, entre portrait et ornement.", en: "A bust crowned with flowers, between portrait and ornament." },
    story: { fr: "Inspirée des bustes Art nouveau, la pièce mêle la douceur du visage à une chevelure végétale ciselée à la main.", en: "Inspired by Art Nouveau busts, the piece blends the softness of the face with hand-chiselled plant-like hair." },
  }),
  a({
    slug: "eclat", ref: "CDA-0181", title: { fr: "Éclat", en: "Burst" }, category: "painting", technique: "acrylic",
    medium: { fr: "Acrylique sur toile", en: "Acrylic on canvas" }, dimensions: "100 × 100 cm", size: "large", color: "blue",
    price: 4100, year: 2024, available: true, framable: true, isNew: false, image: "/images/eclat.jpg", weight: "4,4 kg",
    short: { fr: "Des aplats bleus et orange qui se heurtent et se répondent.", en: "Blue and orange fields that collide and answer each other." },
    story: { fr: "Peinte au couteau en une seule journée, la toile garde l'énergie du premier jet. Chaque couleur a été posée sans mélange.", en: "Painted with a knife in a single day, the canvas keeps the energy of the first draft. Each colour was laid down unmixed." },
  }),
  a({
    slug: "figure", ref: "CDA-0166", title: { fr: "Figure", en: "Figure" }, category: "sculpture", technique: "resin",
    medium: { fr: "Résine et bronze", en: "Resin and bronze" }, dimensions: "75 × 30 × 28 cm", size: "medium", color: "black",
    price: 7200, year: 2022, available: false, framable: false, isNew: false, image: "/images/figure.jpg", weight: "9,0 kg",
    short: { fr: "Une silhouette fragmentée, comme surprise en plein pas.", en: "A fragmented silhouette, as if caught mid-step." },
    story: { fr: "La pièce assemble des fragments moulés et des éléments de bronze. Elle est actuellement réservée par un collectionneur.", en: "The piece assembles cast fragments and bronze elements. It is currently reserved by a collector." },
  }),
  a({
    slug: "azur", ref: "CDA-0194", title: { fr: "Azur", en: "Azure" }, category: "painting", technique: "watercolor",
    medium: { fr: "Aquarelle sur papier coton", en: "Watercolour on cotton paper" }, dimensions: "70 × 50 cm", size: "medium", color: "blue",
    price: 1250, year: 2025, available: true, framable: true, isNew: true, image: "/images/azur.jpg", weight: "0,4 kg",
    short: { fr: "Des coulures bleues qui s'effacent dans le blanc du papier.", en: "Blue drips fading into the white of the paper." },
    story: { fr: "Une aquarelle mouillée sur mouillé, travaillée verticalement pour laisser la gravité tracer les lignes.", en: "A wet-on-wet watercolour, worked vertically to let gravity draw the lines." },
  }),
  a({
    slug: "regard-d-airain", ref: "CDA-0128", title: { fr: "Regard d'airain", en: "Bronze Gaze" }, category: "sculpture", technique: "bronze",
    medium: { fr: "Bronze, patine verte", en: "Bronze, green patina" }, dimensions: "55 × 38 × 30 cm", size: "medium", color: "green",
    price: 9500, year: 2020, available: true, framable: false, isNew: true, image: "/images/regard-d-airain.jpg", weight: "18 kg",
    short: { fr: "Un visage monumental aux yeux clos, patiné de vert-de-gris.", en: "A monumental face with closed eyes, patinated in verdigris." },
    story: { fr: "Le vert-de-gris a été obtenu par une oxydation lente, sur plusieurs mois. Chaque exemplaire de cette patine est unique.", en: "The verdigris was obtained through slow oxidation over several months. Every instance of this patina is unique." },
  }),
  a({
    slug: "diagonale", ref: "CDA-0199", title: { fr: "Diagonale", en: "Diagonal" }, category: "print", technique: "monotype",
    medium: { fr: "Monotype sur papier", en: "Monotype on paper" }, dimensions: "70 × 50 cm", size: "medium", color: "ochre",
    price: 950, year: 2025, available: true, framable: true, isNew: true, image: "/images/diagonale.jpg", weight: "0,3 kg",
    short: { fr: "Une seule ligne coupe la feuille entre jaune et gris.", en: "A single line splits the sheet between yellow and grey." },
    story: { fr: "Un monotype : une impression unique, impossible à reproduire. La plaque a été encrée puis nettoyée après un seul passage.", en: "A monotype: a single impression that cannot be reproduced. The plate was inked then wiped after one pass." },
  }),
  a({
    slug: "heritage", ref: "CDA-0112", title: { fr: "Héritage", en: "Heritage" }, category: "photography", technique: "silver",
    medium: { fr: "Tirage argentique", en: "Silver gelatin print" }, dimensions: "60 × 40 cm", size: "medium", color: "black",
    price: 1800, year: 2021, available: true, framable: true, isNew: false, image: "/images/heritage.jpg", weight: "0,6 kg",
    short: { fr: "Un portrait frontal, la force tranquille d'un regard.", en: "A frontal portrait, the quiet strength of a gaze." },
    story: { fr: "Tiré à la main en chambre noire, ce portrait est l'unique épreuve signée de sa prise de vue.", en: "Hand-printed in the darkroom, this portrait is the only signed proof of its shot." },
  }),
  a({
    slug: "memoire", ref: "CDA-0117", title: { fr: "Mémoire", en: "Memory" }, category: "photography", technique: "pigment",
    medium: { fr: "Tirage pigmentaire", en: "Pigment print" }, dimensions: "80 × 80 cm", size: "large", color: "grey",
    price: 2100, year: 2022, available: true, framable: true, isNew: true, image: "/images/memoire.jpg", weight: "0,9 kg",
    short: { fr: "Chaque ride raconte une vie. Un portrait d'une grande douceur.", en: "Every wrinkle tells a life. A portrait of great tenderness." },
    story: { fr: "Tiré sur papier baryté, pièce unique numérotée 1/1 et signée au dos.", en: "Printed on baryta paper, a unique piece numbered 1/1 and signed on the back." },
  }),
  a({
    slug: "contre-jour", ref: "CDA-0121", title: { fr: "Contre-jour", en: "Backlight" }, category: "photography", technique: "silver",
    medium: { fr: "Tirage argentique", en: "Silver gelatin print" }, dimensions: "50 × 70 cm", size: "medium", color: "black",
    price: 1450, year: 2020, available: true, framable: true, isNew: false, image: "/images/contre-jour.jpg", weight: "0,5 kg",
    short: { fr: "Un visage sculpté par l'ombre, dans un noir profond.", en: "A face sculpted by shadow, in deep black." },
    story: { fr: "Une seule source de lumière, un seul tirage. Le grain du film a été poussé pour accentuer la matière.", en: "One light source, one print. The film grain was pushed to emphasise texture." },
  }),
  a({
    slug: "anneau", ref: "CDA-0205", title: { fr: "Anneau", en: "Ring" }, category: "ceramics", technique: "stoneware",
    medium: { fr: "Grès émaillé", en: "Glazed stoneware" }, dimensions: "32 × 28 × 10 cm", size: "small", color: "white",
    price: 680, year: 2025, available: true, framable: false, isNew: true, image: "/images/anneau.jpg", weight: "1,6 kg",
    short: { fr: "Un vase en anneau, émail blanc satiné, tourné à la main.", en: "A ring-shaped vase in satin white glaze, hand-thrown." },
    story: { fr: "Tourné en deux parties puis assemblé, le vase a été cuit à 1 280 °C. Son émail laiteux varie légèrement selon la lumière.", en: "Thrown in two parts then joined, the vase was fired at 1,280 °C. Its milky glaze shifts slightly with the light." },
  }),
  a({
    slug: "terres", ref: "CDA-0209", title: { fr: "Terres", en: "Earths" }, category: "ceramics", technique: "stoneware",
    medium: { fr: "Grès brut, ensemble sculptural", en: "Raw stoneware, sculptural set" }, dimensions: "120 × 80 cm", size: "monumental", color: "earth",
    price: 1900, year: 2024, available: true, framable: false, isNew: false, image: "/images/terres.jpg", weight: "12 kg",
    short: { fr: "Un ensemble de récipients bruts pensé comme une seule œuvre.", en: "A set of raw vessels conceived as a single work." },
    story: { fr: "Chaque récipient est unique ; ensemble, ils forment une installation à disposer librement au sol ou sur une console.", en: "Each vessel is unique; together they form an installation to arrange freely on the floor or a console." },
  }),
  a({
    slug: "trame", ref: "CDA-0213", title: { fr: "Trame", en: "Weft" }, category: "textile", technique: "wool",
    medium: { fr: "Tissage laine et coton", en: "Wool and cotton weaving" }, dimensions: "140 × 90 cm", size: "monumental", color: "ochre",
    price: 2600, year: 2025, available: true, framable: true, isNew: true, image: "/images/trame.jpg", weight: "2,8 kg",
    short: { fr: "Trois bandes de matière : rose poudré, blanc écru et jaune solaire.", en: "Three bands of texture: powder pink, ecru white and solar yellow." },
    story: { fr: "Tissée sur un métier de haute lisse, la pièce alterne les points pour jouer avec le relief et la lumière rasante.", en: "Woven on a high-warp loom, the piece alternates stitches to play with relief and raking light." },
  }),
  a({
    slug: "kilim-d-atelier", ref: "CDA-0217", title: { fr: "Kilim d'atelier", en: "Studio Kilim" }, category: "textile", technique: "wool",
    medium: { fr: "Laine tissée main", en: "Hand-woven wool" }, dimensions: "180 × 120 cm", size: "monumental", color: "red",
    price: 3300, year: 2023, available: true, framable: false, isNew: false, image: "/images/kilim-d-atelier.jpg", weight: "6 kg",
    short: { fr: "Des motifs géométriques tissés à la main, à porter au mur.", en: "Hand-woven geometric motifs, made to hang on a wall." },
    story: { fr: "Teintes végétales, laine filée à la main : la pièce a demandé quatre mois de tissage.", en: "Plant dyes, hand-spun wool: the piece took four months of weaving." },
  }),
  a({
    slug: "fragments", ref: "CDA-0221", title: { fr: "Fragments", en: "Fragments" }, category: "print", technique: "monotype",
    medium: { fr: "Monotype sur papier", en: "Monotype on paper" }, dimensions: "60 × 60 cm", size: "medium", color: "blue",
    price: 1100, year: 2025, available: true, framable: true, isNew: false, image: "/images/fragments.jpg", weight: "0,3 kg",
    short: { fr: "Des formes découpées en bleu, rose et jaune, comme un collage.", en: "Cut-out shapes in blue, pink and yellow, like a collage." },
    story: { fr: "Chaque couleur correspond à un passage de presse. Le résultat est une épreuve unique, signée.", en: "Each colour is one pass of the press. The result is a unique, signed proof." },
  }),
];

export const getArtwork = (slug: string) => ARTWORKS.find((x) => x.slug === slug);
export const catLabel = (k: CategoryKey, l: Locale) => CATEGORIES.find((c) => c.key === k)!.label[l];
export const catCount = (k: CategoryKey) => ARTWORKS.filter((x) => x.category === k).length;
export const TOTAL_WORKS = ARTWORKS.length;
export const dimShort = (d: string) => d.replace(" cm", "").split(" × ").slice(0, 2).join(" × ") + " cm";
