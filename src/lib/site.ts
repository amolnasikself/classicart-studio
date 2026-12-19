import canvasFrames from "@/assets/canvas-frames.jpg.asset.json";
import goldFoil from "@/assets/gold-foil.jpg.asset.json";
import heroWallpaper from "@/assets/hero-wallpaper.jpg.asset.json";
import jointlessWallpaper from "@/assets/jointless-wallpaper.jpg.asset.json";
import laserCutting from "@/assets/laser-cutting.jpg.asset.json";
import ledSignage from "@/assets/led-signage.jpg.asset.json";
import uvPrinting from "@/assets/uv-printing.jpg.asset.json";

export const BUSINESS = {
  name: "Classicart",
  tagline: "Maestro of Signages",
  contactPerson: "Mahesh Katyare",
  addressLines: ["Opp. Panchavati College, Takle Nagar,", "Panchavati, Nashik - 3"],
  phones: [
    { label: "0253-2513312", href: "tel:+912532513312" },
    { label: "0253-2513412", href: "tel:+912532513412" },
  ],
  email: "classicart24@gmail.com",
  mapQuery: "Panchavati College, Takle Nagar, Panchavati, Nashik",
} as const;

export type Product = {
  name: string;
  summary: string;
  points: readonly string[];
  /** Full class names so Tailwind picks them up. */
  dot: string;
  image?: { url: string; alt: string };
  featured?: boolean;
};

export const PRODUCTS: readonly Product[] = [
  {
    name: "Jointless Wallpaper",
    summary:
      "One continuous print that covers your wall edge to edge, so the design flows without a single visible seam.",
    points: ["No panel lines or pattern breaks", "Printed to your wall size", "Any artwork, photo or texture"],
    dot: "bg-brand-red",
    image: { url: jointlessWallpaper.url, alt: "Bedroom wall covered in one seamless landscape wallpaper" },
    featured: true,
  },
  {
    name: "Gold Foil",
    summary:
      "Metallic gold foil finishes that catch the light and give walls, panels, logos and signage a rich, premium look.",
    points: ["Mirror-like metallic shine", "For feature walls, panels and lettering", "Patterns and motifs made to order"],
    dot: "bg-brand-yellow",
    image: { url: goldFoil.url, alt: "Art-deco pattern in gold foil on a dark wall panel" },
    featured: true,
  },
  {
    name: "Customized Wallpaper",
    summary: "Wallpaper designed around your room, your theme and your measurements.",
    points: ["Your own design or ours", "Homes, offices, shops and restaurants", "Matched to your colours"],
    dot: "bg-brand-teal",
    image: { url: heroWallpaper.url, alt: "Living room with a botanical mural wallpaper" },
  },
  {
    name: "UV Printing",
    summary: "Sharp, vivid printing directly on boards, acrylic, glass, wood and other rigid surfaces.",
    points: ["Bright, durable colour", "Prints on many materials", "Ideal for displays and decor"],
    dot: "bg-brand-yellow",
    image: { url: uvPrinting.url, alt: "Flatbed UV printer printing a colourful artwork" },
  },
  {
    name: "Solvent Printing",
    summary: "Large-format flex and vinyl prints for banners, hoardings and outdoor branding.",
    points: ["Made for outdoor use", "Large sizes", "Banners, hoardings and vehicle graphics"],
    dot: "bg-brand-green",
  },
  {
    name: "Canvas Frames",
    summary: "Your photos and artwork printed on canvas and stretched on a frame, ready to hang.",
    points: ["Photos, art and portraits", "Custom sizes", "Great for gifting"],
    dot: "bg-brand-teal",
    image: { url: canvasFrames.url, alt: "Canvas frames and a backlit frame on a wall" },
  },
  {
    name: "LED Signages",
    summary: "Illuminated sign boards and glowing letters that keep your shop or office visible day and night.",
    points: ["Shop fronts and offices", "Acrylic and metal letters", "Indoor and outdoor"],
    dot: "bg-brand-blue",
    image: { url: ledSignage.url, alt: "Shop front with a glowing LED sign board at dusk" },
  },
  {
    name: "LED Frames",
    summary: "Slim backlit frames that make posters, menus and photographs glow.",
    points: ["Even, bright backlight", "Easy to change the print", "For shops, clinics and homes"],
    dot: "bg-brand-blue",
  },
  {
    name: "CNC Cutting",
    summary: "Precise routing of wood, MDF, acrylic and ACP for letters, jali panels and decor.",
    points: ["Decorative jali and partitions", "3D letters and logos", "Clean, repeatable shapes"],
    dot: "bg-brand-purple",
  },
  {
    name: "Laser Cutting",
    summary: "Fine, detailed cutting and engraving on acrylic, wood and more.",
    points: ["Intricate detail", "Cutting and engraving", "Name plates, gifts and trophies"],
    dot: "bg-brand-yellow",
  },
  {
    name: "Laser Metal Cutting",
    summary: "Accurate cutting of metal sheets for sign letters, grills, gates and decorative screens.",
    points: ["Steel and other metal sheets", "Sharp, burr-free edges", "Custom patterns and letters"],
    dot: "bg-brand-red",
    image: { url: laserCutting.url, alt: "Laser cutting a lattice pattern into a metal sheet" },
  },
];

export const PRODUCT_NAMES: readonly string[] = PRODUCTS.map((p) => p.name);
export const OTHER_OPTION = "Other / Not sure";
export const INQUIRY_OPTIONS: readonly string[] = [...PRODUCT_NAMES, OTHER_OPTION];

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/gallery", label: "Gallery" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export const FAQS = [
  {
    q: "What is a jointless wallpaper?",
    a: "It is a wallpaper printed as one continuous piece for your wall, instead of several strips joined side by side. The design runs across the whole wall without seams or pattern breaks.",
  },
  {
    q: "Can you make a wallpaper in my own design and size?",
    a: "Yes. Customized wallpaper is made to your wall measurements, and you can bring your own photo or artwork or pick a theme and let us prepare the design.",
  },
  {
    q: "Where can gold foil be used?",
    a: "Gold foil works well on feature walls, decorative panels, logos, lettering and signage, wherever you want a metallic, premium highlight.",
  },
  {
    q: "Do you make sign boards for shops and offices?",
    a: "Yes. We make LED signages and LED frames, along with CNC, laser and laser metal cut letters and logos.",
  },
  {
    q: "How do I get a price?",
    a: "Send the enquiry form with what you need and the approximate size, or call us. We will get back to you with the details.",
  },
  {
    q: "Where are you located?",
    a: "Our shop is opposite Panchavati College, Takle Nagar, Panchavati, Nashik - 3.",
  },
] as const;
