export type ProductSize = {
  name: string;
  available: boolean;
};

export type ProductColor = {
  name: string;
  hex: string;
  image: string;
  hoverImage?: string;
  sizes: ProductSize[];
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  badge?: "Bestseller" | "New Arrival";
  colors: ProductColor[];
};

const sizes = (): ProductSize[] => [
  { name: "XS", available: true },
  { name: "S", available: true },
  { name: "M", available: true },
  { name: "L", available: true },
  { name: "XL", available: false },
];

export const bestsellers: Product[] = [
  {
    id: "product-001",
    slug: "everyday-linen-dress",
    name: "The Everyday Linen Dress",
    category: "Dresses",
    description:
      "An effortless everyday dress designed for comfort and timeless style. A versatile piece for everyday dressing.",
    price: 2890,
    compareAtPrice: 3490,
    badge: "Bestseller",
    colors: [
      {
        name: "Ivory",
        hex: "#E9E0D2",
        image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=900&q=80",
        hoverImage: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
        sizes: sizes(),
      },
      {
        name: "Terracotta",
        hex: "#A65B43",
        image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=900&q=80",
        sizes: sizes(),
      },
      {
        name: "Olive",
        hex: "#777B60",
        image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=900&q=80",
        sizes: sizes(),
      },
    ],
  },
  {
    id: "product-002",
    slug: "classic-coord-set",
    name: "The Classic Co-ord Set",
    category: "Co-ord Sets",
    description:
      "A coordinated everyday outfit with a relaxed silhouette and versatile styling.",
    price: 3590,
    badge: "Bestseller",
    colors: [
      {
        name: "Sand",
        hex: "#C9B79F",
        image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80",
        sizes: sizes(),
      },
      {
        name: "Black",
        hex: "#292522",
        image: "https://images.unsplash.com/photo-1551232864-3f0890e580d9?auto=format&fit=crop&w=900&q=80",
        sizes: sizes(),
      },
    ],
  },
  {
    id: "product-003",
    slug: "soft-cotton-shirt",
    name: "The Soft Cotton Shirt",
    category: "Tops",
    description:
      "A relaxed wardrobe essential designed to work effortlessly with your everyday outfits.",
    price: 1890,
    badge: "New Arrival",
    colors: [
      {
        name: "White",
        hex: "#F5F1E9",
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=80",
        sizes: sizes(),
      },
      {
        name: "Chocolate",
        hex: "#765746",
        image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=900&q=80",
        sizes: sizes(),
      },
    ],
  },
  {
    id: "product-004",
    slug: "sunday-maxi-dress",
    name: "The Sunday Maxi Dress",
    category: "Dresses",
    description:
      "A beautifully relaxed maxi dress for everyday moments and special occasions.",
    price: 3290,
    compareAtPrice: 3890,
    colors: [
      {
        name: "Rust",
        hex: "#A24F37",
        image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80",
        sizes: sizes(),
      },
      {
        name: "Cream",
        hex: "#E9DDCA",
        image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=900&q=80",
        sizes: sizes(),
      },
    ],
  },
];