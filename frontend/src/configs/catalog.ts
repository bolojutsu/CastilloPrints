import customImage from "../assets/custom.jpg";
import heroImage from "../assets/hero.jpg";
import dragonImage from "../assets/p-dragon.jpg";
import keyringImage from "../assets/p-keyring.jpg";
import lampImage from "../assets/p-lamp.jpg";
import planterImage from "../assets/p-planter.jpg";
import trayImage from "../assets/p-tray.jpg";
import vaseImage from "../assets/p-vase.jpg";
import studioImage from "../assets/studio.jpg";
import type { Category, CategoryId, Product } from "./types";

export const IMAGES = {
    hero: heroImage,
    studio: studioImage,
    custom: customImage,
};

export const FREE_SHIPPING_THRESHHOLD = 75;
export const SHIPPING_FLAT = 6.5;

export const money = (value: number) => 
    value.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 });

export const CATEGORIES: Category[] = [
    {
        id: "desk",
        name: "Desk & studio",
        short: "Desk",
        blurb: "Organizers, stands and small toold that earn there place on your desk.",
    },

    {
        id: "home",
        name: "Home & shelf",
        short: "Gifts",
        blurb: "Vaces, planters and lamps with texture you can actually feel.",
    },

    {
        id: "gifts",
        name: "Gifts & Keepsakes",
        short: "Gifts",
        blurb: "Personalized pieces that arrive wrapped anf ready to give"
    }
]

export const categoryName = (id: CategoryId) => 
    CATEGORIES.find((category) => category.id === id)?.name ?? "Prints";

export const CATALOG: Product[] =[
    {
        id: "aurelia-dragon",
        slug: "aurelia-articulated-dragon",
        name: "Aurelia Articulated Dragon",
        category: "home",
        price: 42,
        tagline: "Fourteen joints, ine very paitent print job.",
        description: "A fully articulated dragon printed in a single run — no assembly, no supports to dig out. The gradient filament shifts from deep lagoon at the tail to warm gold at the horns, so no two prints land exactly the same.",
        image: dragonImage,
        colors : [
            { name: "Lagoon -> Gold", hex: "#1f8a8a" },
            { name: "Ember -> Gold", hex: "#e1552b"},
            { name: "Bone", hex: "#efe4d2" },
            { name: "Midnight", hex: "#23201c" },
        ],
        badge: "Best seller",
        rating: 4.9,
        reviews: 86,
        leadTime: "Ships in 3-5 days",
        size: "30 cm wingspan, 14 joints",
        materials: ["PLA+", "silk PLA"]
    },

    {
        id: "studio-tray",
        slug: "studio-modular-desk-tray",
        name: "Studio Modular Desk Tray",
        category: "desk",
        price: 34,
        tagline: "Five compartments, zero cable chaos.",
        description:
          "The tray that finally gives your pens, cards and charging cables a home. Printed as one solid piece with a weighted base, then finished with a satin top coat so it wipes clean.",
        image: trayImage,
        colors: [
          { name: "Ink", hex: "#23201c" },
          { name: "Ember", hex: "#e1552b" },
          { name: "Bone", hex: "#efe4d2" },
          { name: "Deep Teal", hex: "#0f6b60" },
        ],
        badge: "New",
        rating: 4.9,
        reviews: 31,
        leadTime: "Ships in 3-5 days",
        size: "22 * 12 * 4 cm",
        materials: ["PLA+", "Matte PLA"],
    },

    {
        id: "ripple-vase",
        slug: "ripple-spiral-vase",
        name: "Ripple Spiral Vase",
        category: "home",
        price: 38,
        tagline: "Spiral walls that catch light from every angle.",
        description:
          "Printed in vase mode — one continuous 0.6 mm wall, no seams, no infill. Watertight, so it works with fresh stems as happily as it does with dried ones.",
        image: vaseImage,
        colors: [
          { name: "Amber → Ember", hex: "#e9a13b" },
          { name: "Lagoon", hex: "#1f8a8a" },
          { name: "Bone", hex: "#efe4d2" },
          { name: "Midnight", hex: "#23201c" },
        ],
        rating: 4.7,
        reviews: 27,
        leadTime: "Ships in 4-6 days",
        size: "18 cm tall · 9 cm wide",
        materials: ["PLA+"],
    },

    {
        id: "terra-planter",
        slug: "terra-faceted-planter",
        name: "Terra Faceted Planter",
        category: "home",
        price: 28,
        tagline: "Looks good even when the plant doesn't make it.",
        description:
          "A faceted planter with a hidden drainage tray and a soft matte finish that reads like unglazed clay. Sized for succulents, cacti and trailing cuttings.",
        image: planterImage,
        colors: [
          { name: "Terracotta", hex: "#c26a4a" },
          { name: "Bone", hex: "#efe4d2" },
          { name: "Sage", hex: "#7fa88a" },
          { name: "Ink", hex: "#23201c" },
        ],
        rating: 4.8,
        reviews: 54,
        leadTime: "Ships in 3-5 days",
        size: "Ø 12 cm · 10 cm tall",
        materials: ["Matte PLA", "PLA+"],
    },


    {
        id: "lumen-moon-lamp",
        slug: "lumen-moon-lamp",
        name: "Lumen Moon Lamp",
        category: "home",
        price: 58,
        compareAt: 68,
        tagline: "A little atmosphere, printed in 0.6 mm layers.",
        description:
          "A textured globe lamp that glows warm white, with a lithophane surface that shows faint layer ridges when lit. USB-C powered with a dimmer switch on the braided cord.",
        image: lampImage,
        colors: [
          { name: "Warm White", hex: "#f3e2c1" },
          { name: "Ember Glow", hex: "#e1552b" },
          { name: "Cool Moon", hex: "#dfe7ef" },
        ],
        badge: "Low stock",
        rating: 5,
        reviews: 42,
        leadTime: "Ships in 5-7 days",
        size: "Ø 15 cm · USB-C",
        materials: ["Translucent PLA", "Beech base"],
    },

    {
        id: "initial-keyrings",
        slug: "initial-keyring-set",
        name: "Initial Keyring Set",
        category: "gifts",
        price: 18,
        tagline: "Four charms, any initials, wrapped and ready.",
        description:
          "Pick four initial charms and we will print them in your choice of colours on brass rings. Arrives in a small recycled box with a hand-written card — easy housewarming, easy bridal-party gift.",
        image: keyringImage,
        colors: [
          { name: "Ember", hex: "#e1552b" },
          { name: "Deep Teal", hex: "#0f6b60" },
          { name: "Mustard", hex: "#e9a13b" },
          { name: "Bone", hex: "#efe4d2" },
        ],
        badge: "Personalised",
        rating: 4.8,
        reviews: 63,
        leadTime: "Ships in 3-5 days",
        size: "5 cm charms · set of 4",
        materials: ["PLA+", "Brass rings"],
    },
];

export const HERO_STATS = [
    { value: "1,200+", label: "Prints shipped"},
    { value: "4.9/5", label: "From 180+ reviews" },
    { value: "5-7", label: "Days to your door" },
];

export const MARQUEE_ITEMS = [
    "Printed to order",
    "PLA+ & PETG",
    "Hand-finished edges",
    "Eco-friendly filament",
    "Free US shipping over $75",
    "24 stocked colours",
    "30-day print guarantee",
];

export const PROCESS_STEPS = [
    {
        step: "01",
        title: "Tell us the idea",
        body: "send a file, a rough sketch or a plain-English description. Photos of a broken part work just as well.",
    },
    {
        step: "02",
        title: "We prototype and quote",
        body: "Within 48 hours you get a print plan, a material suggestion and a fixed price. No surprises later.",
    },
    {
        step: "03",
        title: "Printed, finished, shipped",
        body: "We print, clean up the edges, wrap it in recycled board and send tracking across the US.",
    },
];

export const STUDIO_STATS = [
    { value: "1,200+", label: "Prints shipped since 2023" },
    { value: "4.9/5", label: "Average review score" },
    { value: "68 µm", label: "Finest layer height" },
    { value: "24", label: "Filament colours in stock" },
];

export const STUDIO_CHECKS = [
    "Every order is printed after you place it",
    "Edges sanded and checked by hand",
    "Recycled packaging, no plastic filler",
    "Real replies from a real person, usually within a day",
];

export const TESTIMONIALS = [
    {
        quote:
          "The dragon arrived in three days and it is genuinely the nicest thing on my desk. The gradient is even better in person.",
        name: "Maya R.",
        place: "Portland, OR",
        initials: "MR",
        tint: "#e1552b",
    },

    {
        quote:
          "I sent a rough sketch of a logo and got a physical prototype in under a week. Quick, honest and no upselling.",
        name: "Daniel K.",
        place: "Austin, TX",
        initials: "DK",
        tint: "#0f6b60",
    },

    {
        quote:
          "Ordered six initial keyrings for my bridal party. All colour-matched, all boxed. Not a single flaw.",
        name: "Priya S.",
        place: "Chicago, IL",
        initials: "PS",
        tint: "#b07d1a",
    },
];

export const CUSTOM_FAQ = [
    {
        q: "What files do you need?",
        a: "STL, 3MF, OBJ or STEP are ideal. If you only have a drawing, a screenshot or photos, we can model it for you — CAD modelling starts at $25.",
    },

    {
        q: "How much does a custom print cost?",
        a: "Small pieces start at $18. Most desk-sized objects land between $30 and $70 depending on material, infill and finish. You always get a fixed quote before we start.",
    },

    {
        q: "Can you match a specific colour?",
        a: "Yes. We stock 24 filaments and can order specific shades. Send a hex code or a photo and we will get as close as the material allows.",
    },

    {
        q: "What if the print breaks?",
        a: "Every order carries a 30-day print guarantee. If something fails in normal use, we reprint it — no questions and no return shipping.",
    },
];

export const STUDIO_PILLARS = [
    {
        icon: "layers",
        title: "Designed, then tested",
        body: "Each design is iterated on our own printers before it ever reaches the shop, so the version you get is the version that worked.",
    },

    {
        icon: "printer",
        title: "Printed on our own farm",
        body: "Five printers running daily in our studio. No dropshipping, no mystery factory — just us, checking tolerances.",
    },

    {
        icon: "sparkles",
        title: "Finished by hand",
        body: "Supports removed, edges sanded, surface checked in daylight. Then packed in recycled board with a care card.",
    },
];

export const CONTACT_SUBJECTS = [
    "Question about an order",
    "Custom project",
    "Wholesale or stockist",
    "Something else",
]