export const p = (n: string) => `/photos/${n}.webp`;

export const studio = {
  name: "Kalyana Frames",
  tagline: "Indian Wedding Photography & Films",
  phone: "+91 90000 00000",
  email: "hello@kalyanaframes.in",
  city: "Hyderabad · Available across India & abroad",
};

export const nav = [
  { label: "Home", href: "/home" },
  { label: "Gallery", href: "/gallery" },
  { label: "Albums", href: "/albums" },
  { label: "Stories", href: "/stories" },
  { label: "Films", href: "/films" },
  { label: "Packages", href: "/packages" },
  { label: "Contact", href: "/contact" },
];

export type Cat = "Bride" | "Couple" | "Rituals" | "Haldi & Mehendi" | "Decor";
export type Photo = { src: string; cat: Cat; title: string; tall?: boolean };

export const photos: Photo[] = [
  { src: p("couple-lights"), cat: "Couple", title: "Under the fairy lights" },
  { src: p("bride-red-lehenga"), cat: "Bride", title: "The red lehenga", tall: true },
  { src: p("mandap-day"), cat: "Rituals", title: "Pheras in daylight" },
  { src: p("bride-closeup"), cat: "Bride", title: "Nath & kohl", tall: true },
  { src: p("haldi-fun"), cat: "Haldi & Mehendi", title: "Haldi laughter" },
  { src: p("couple-laughing"), cat: "Couple", title: "Garlands & giggles" },
  { src: p("bride-south"), cat: "Bride", title: "Temple gold", tall: true },
  { src: p("henna-hands"), cat: "Haldi & Mehendi", title: "Hands that hold" },
  { src: p("mandap-ballroom"), cat: "Decor", title: "Chandelier mandap" },
  { src: p("couple-flowers"), cat: "Couple", title: "Petal shower", tall: true },
  { src: p("ritual-hands"), cat: "Rituals", title: "Kanyadaan" },
  { src: p("bride-pink"), cat: "Bride", title: "Rani pink", tall: true },
  { src: p("varmala-couple"), cat: "Rituals", title: "Varmala smiles" },
  { src: p("mehendi-circle"), cat: "Haldi & Mehendi", title: "Mehendi circle" },
  { src: p("bride-golden"), cat: "Bride", title: "Golden hour bride", tall: true },
  { src: p("aisle-hills"), cat: "Decor", title: "Aisle in the hills" },
  { src: p("couple-palace"), cat: "Couple", title: "Palace portrait" },
  { src: p("bride-saree-garden"), cat: "Bride", title: "Silk & garden", tall: true },
  { src: p("haldi-flowers"), cat: "Haldi & Mehendi", title: "Marigold rain" },
  { src: p("ring-hands"), cat: "Rituals", title: "The ring" },
  { src: p("bride-jewels"), cat: "Bride", title: "Kundan & red", tall: true },
  { src: p("reception-lawn"), cat: "Decor", title: "Reception lawns" },
  { src: p("couple-lights-close"), cat: "Couple", title: "Forehead to forehead" },
  { src: p("story-1"), cat: "Couple", title: "Wedding morning" },
  { src: p("story-3"), cat: "Couple", title: "Forest path" },
  { src: p("cat-grooms"), cat: "Rituals", title: "The groom", tall: true },
];

export const cats: ("All" | Cat)[] = ["All", "Bride", "Couple", "Rituals", "Haldi & Mehendi", "Decor"];

export type Story = { slug: string; couple: string; place: string; date: string; cover: string; intro: string; photos: string[]; quote: string };

export const stories: Story[] = [
  { slug: "ananya-rohit", couple: "Ananya & Rohit", place: "Udaipur, Rajasthan", date: "February 2026", cover: p("couple-palace"),
    intro: "Three days by the lake: a sunrise haldi, a mehendi night full of dhol, and pheras as the palace lit up.",
    photos: [p("couple-palace"), p("haldi-fun"), p("mehendi-circle"), p("mandap-day"), p("bride-red-lehenga"), p("varmala-couple")],
    quote: "They caught every tear and every silly dance move. Our album makes our parents cry every time." },
  { slug: "meera-arjun", couple: "Meera & Arjun", place: "Chennai, Tamil Nadu", date: "November 2025", cover: p("bride-south"),
    intro: "A traditional South Indian wedding with temple jewellery, nadaswaram and a banana-leaf feast.",
    photos: [p("bride-south"), p("bride-saree-garden"), p("ritual-hands"), p("ring-hands"), p("couple-flowers"), p("henna-hands")],
    quote: "Calm, invisible and always in the right place. The film still gives us goosebumps." },
  { slug: "priya-karan", couple: "Priya & Karan", place: "Jaipur, Rajasthan", date: "December 2025", cover: p("couple-lights"),
    intro: "Fairy lights, a ballroom mandap and a baraat that went on for two hours. Pure Punjabi-Marwari joy.",
    photos: [p("couple-lights"), p("couple-lights-close"), p("mandap-ballroom"), p("bride-jewels"), p("haldi-flowers"), p("reception-lawn")],
    quote: "Every guest asked who our photographers were. Worth every rupee." },
  { slug: "sneha-vikram", couple: "Sneha & Vikram", place: "Mussoorie, Uttarakhand", date: "March 2026", cover: p("aisle-hills"),
    intro: "A small hill-side wedding in the mist: 80 guests, white florals and a sunset varmala.",
    photos: [p("aisle-hills"), p("couple-laughing"), p("bride-pink"), p("bride-closeup"), p("story-3"), p("story-1")],
    quote: "Intimate, honest photos. It feels like we're reliving the day." },
];

export const films = [
  { title: "Ananya & Rohit — The Lake Palace Film", length: "6:40", poster: p("couple-palace"), frames: [p("couple-palace"), p("mandap-day"), p("haldi-fun"), p("varmala-couple")] },
  { title: "Meera & Arjun — Temple Bells", length: "5:12", poster: p("bride-south"), frames: [p("bride-south"), p("ritual-hands"), p("ring-hands"), p("couple-flowers")] },
  { title: "Priya & Karan — Lights of Jaipur", length: "7:05", poster: p("couple-lights"), frames: [p("couple-lights"), p("mandap-ballroom"), p("couple-lights-close"), p("reception-lawn")] },
  { title: "Haldi Highlights — Yellow Joy", length: "2:30", poster: p("haldi-fun"), frames: [p("haldi-fun"), p("haldi-flowers"), p("mehendi-circle"), p("henna-hands")] },
  { title: "Sneha & Vikram — Mist & Marigolds", length: "4:48", poster: p("aisle-hills"), frames: [p("aisle-hills"), p("couple-laughing"), p("bride-pink"), p("story-3")] },
  { title: "Bridal Portraits — Shringaar", length: "3:15", poster: p("bride-jewels"), frames: [p("bride-jewels"), p("bride-closeup"), p("bride-golden"), p("bride-red-lehenga")] },
];

export const packages = [
  { name: "Shagun", price: "₹75,000", days: "1 day", items: ["1 candid photographer", "1 traditional photographer", "400+ edited photos", "Online gallery", "30-page album"] },
  { name: "Saat Phere", price: "₹1,75,000", days: "2 days", featured: true, items: ["2 candid photographers", "1 cinematographer", "Cinematic film (5–7 min)", "Highlight reel for Instagram", "60-page premium album", "Drone coverage"] },
  { name: "Maharaja", price: "₹3,50,000", days: "3+ days", items: ["Full team of 6", "Haldi, mehendi, sangeet & wedding", "Feature film (20 min) + teaser", "2 heirloom albums + parents' album", "Pre-wedding shoot", "Same-day edit at reception"] },
];

export const services = [
  { title: "Candid Photography", text: "Unposed laughter, tears and glances — the moments you didn't know happened.", img: p("couple-laughing") },
  { title: "Cinematic Films", text: "Story-driven wedding films with real audio, vows and music, graded like cinema.", img: p("couple-lights") },
  { title: "Heirloom Albums", text: "Hand-bound albums on archival paper, designed page by page with you.", img: p("bride-red-lehenga") },
  { title: "Pre-Wedding Shoots", text: "Palaces, hills, beaches or your favourite café — we plan the look with you.", img: p("story-3") },
];

export const stats = [
  { n: "650+", label: "Weddings" },
  { n: "12", label: "Years" },
  { n: "40+", label: "Cities" },
  { n: "4.9★", label: "Rating" },
];
