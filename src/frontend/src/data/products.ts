export type BadgeType = "best-verkocht" | "op-voorraad" | "nieuw";

export interface Product {
  id: number;
  name: string;
  price: number;
  badge: BadgeType;
  brand: string;
  category: string;
  delivery: string;
  image: string;
  dimensions?: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Rational SelfCookingCenter 61",
    price: 4890,
    badge: "best-verkocht",
    brand: "Rational",
    category: "Combi Ovens",
    delivery: "Levertijd: 3–5 werkdagen",
    image: "/assets/generated/product-combi-oven.dim_400x300.jpg",
    dimensions: "67×59×70 cm",
  },
  {
    id: 2,
    name: "Hobart Combi Steamer HSM-6",
    price: 3450,
    badge: "op-voorraad",
    brand: "Hobart",
    category: "Combi Ovens",
    delivery: "Levertijd: 2–3 werkdagen",
    image: "/assets/generated/product-combi-oven.dim_400x300.jpg",
    dimensions: "68×60×72 cm",
  },
  {
    id: 3,
    name: "Electrolux Air-O-Steam 62",
    price: 5120,
    badge: "nieuw",
    brand: "Electrolux",
    category: "Combi Ovens",
    delivery: "Levertijd: 4–6 werkdagen",
    image: "/assets/generated/product-combi-oven.dim_400x300.jpg",
    dimensions: "70×58×75 cm",
  },
  {
    id: 4,
    name: "Fagor Advance 6-Grid Oven",
    price: 2780,
    badge: "op-voorraad",
    brand: "Fagor",
    category: "Convectieovens",
    delivery: "Levertijd: 2–3 werkdagen",
    image: "/assets/generated/product-convection-oven.dim_400x300.jpg",
    dimensions: "78×73×52 cm",
  },
  {
    id: 5,
    name: "Meiko UPster H500 Vaatwasmachine",
    price: 1890,
    badge: "best-verkocht",
    brand: "Meiko",
    category: "Vaatwasmachines",
    delivery: "Levertijd: 1–2 werkdagen",
    image: "/assets/generated/product-dishwasher.dim_400x300.jpg",
    dimensions: "60×60×82 cm",
  },
  {
    id: 6,
    name: "Rational iCombi Pro 10-1/1",
    price: 6340,
    badge: "op-voorraad",
    brand: "Rational",
    category: "Combi Ovens",
    delivery: "Levertijd: 5–7 werkdagen",
    image: "/assets/generated/product-combi-oven.dim_400x300.jpg",
    dimensions: "84×78×88 cm",
  },
  {
    id: 7,
    name: "Hobart FX-105 Vaatwasser",
    price: 2100,
    badge: "nieuw",
    brand: "Hobart",
    category: "Vaatwasmachines",
    delivery: "Levertijd: 2–4 werkdagen",
    image: "/assets/generated/product-dishwasher.dim_400x300.jpg",
    dimensions: "59×57×80 cm",
  },
  {
    id: 8,
    name: "Electrolux Thermaline Kookketel 80L",
    price: 3670,
    badge: "op-voorraad",
    brand: "Electrolux",
    category: "Kookketels",
    delivery: "Levertijd: 3–5 werkdagen",
    image: "/assets/generated/product-cooking-kettle.dim_400x300.jpg",
    dimensions: "85×80×90 cm",
  },
  {
    id: 9,
    name: "Fagor CO-202 Convectieoven",
    price: 1490,
    badge: "op-voorraad",
    brand: "Fagor",
    category: "Convectieovens",
    delivery: "Levertijd: 2–3 werkdagen",
    image: "/assets/generated/product-convection-oven.dim_400x300.jpg",
    dimensions: "59×52×48 cm",
  },
];

export const BRANDS = ["Rational", "Hobart", "Electrolux", "Fagor", "Meiko"];
export const CATEGORIES = [
  "Combi Ovens",
  "Convectieovens",
  "Vaatwasmachines",
  "Kookketels",
];
export const DIMENSIONS = [
  "Klein (< 70cm)",
  "Middel (70–80cm)",
  "Groot (> 80cm)",
];

export function formatPrice(n: number): string {
  return `€ ${n.toLocaleString("nl-NL")},-`;
}
