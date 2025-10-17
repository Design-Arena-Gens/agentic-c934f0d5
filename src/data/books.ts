export type Book = {
  id: string;
  slug: string;
  title: string;
  author: string;
  price: number; // in USD
  description: string;
  category: string;
  coverImage: string; // path under public/
};

export const books: Book[] = [
  {
    id: "b1",
    slug: "the-silent-ocean",
    title: "The Silent Ocean",
    author: "Ava Montgomery",
    price: 18.99,
    description:
      "A reflective journey across unforgiving seas and the resilience it takes to come back home.",
    category: "Literary Fiction",
    coverImage: "/covers/cover-1.svg",
  },
  {
    id: "b2",
    slug: "quantum-gardens",
    title: "Quantum Gardens",
    author: "Ishaan Patel",
    price: 22.5,
    description:
      "A near-future tale where botanists manipulate spacetime to save a dying world.",
    category: "Science Fiction",
    coverImage: "/covers/cover-2.svg",
  },
  {
    id: "b3",
    slug: "whispers-in-amber",
    title: "Whispers in Amber",
    author: "Lina Ortega",
    price: 16.0,
    description:
      "A multi-generational mystery unearthing secrets preserved in ancient resin.",
    category: "Mystery",
    coverImage: "/covers/cover-3.svg",
  },
  {
    id: "b4",
    slug: "the-cartographers-code",
    title: "The Cartographer's Code",
    author: "Noah Bennett",
    price: 24.0,
    description:
      "A high-stakes chase through maps that redraw reality with every decision.",
    category: "Thriller",
    coverImage: "/covers/cover-4.svg",
  },
  {
    id: "b5",
    slug: "basil-and-starlight",
    title: "Basil & Starlight",
    author: "Mira Chen",
    price: 14.5,
    description:
      "A cozy culinary romance between a baker and a stargazing physicist.",
    category: "Romance",
    coverImage: "/covers/cover-5.svg",
  },
  {
    id: "b6",
    slug: "echoes-of-asteria",
    title: "Echoes of Asteria",
    author: "Samir al-Karim",
    price: 19.75,
    description:
      "Archaeologists decipher a language that speaks back, reshaping human history.",
    category: "Fantasy",
    coverImage: "/covers/cover-6.svg",
  },
  {
    id: "b7",
    slug: "the-fractal-city",
    title: "The Fractal City",
    author: "Nadia Volkov",
    price: 21.0,
    description:
      "An urban planner unravels a metropolis designed by self-replicating algorithms.",
    category: "Speculative Fiction",
    coverImage: "/covers/cover-7.svg",
  },
  {
    id: "b8",
    slug: "paper-wings",
    title: "Paper Wings",
    author: "Elliot Rivera",
    price: 12.99,
    description:
      "A tender coming-of-age story about flight, fear, and family.",
    category: "Young Adult",
    coverImage: "/covers/cover-8.svg",
  },
];

export function getBookBySlug(slug: string): Book | undefined {
  return books.find((b) => b.slug === slug);
}

export function getBookById(id: string): Book | undefined {
  return books.find((b) => b.id === id);
}
