import martinImage from "@/assets/portfolio/atelier-martin-dashboard.jpg";
import vantaImage from "@/assets/portfolio/vanta-dashboard.jpg";
import lenoirImage from "@/projects/Lenoir/assets/maison-lenoir-hero.jpg";

export type PortfolioProject = {
  id: "vanta" | "lenoir" | "martin" | "fournil" | "petite-manis";
  category: string;
  title: string;
  description: string;
  href: string;
  status: string;
  visual: "vanta" | "lenoir" | "martin" | "fournil" | "petite-manis";
  image?: string;
  highlights: string[];
};

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "petite-manis",
    category: "French-Indonesian pâtisserie",
    title: "La Petite Manis",
    description:
      "A refined Parisian pâtisserie concept where French technique meets Indonesian flavours in a warm editorial experience.",
    href: "/la-petite-manis",
    status: "Concept project",
    visual: "petite-manis",
    highlights: ["Cultural storytelling", "Editorial direction", "Local discovery"],
  },
  {
    id: "fournil",
    category: "Artisan bakery",
    title: "Le Fournil de Mouffetard",
    description:
      "A complete French bakery concept with an editorial identity, product discovery and a warm neighbourhood experience.",
    href: "/fournil",
    status: "Concept project",
    visual: "fournil",
    highlights: ["French editorial design", "Product discovery", "Local experience"],
  },
  {
    id: "vanta",
    category: "AI infrastructure",
    title: "VANTA",
    description:
      "A dark, systems-focused concept exploring how an AI infrastructure product can explain automation across tools and workflows.",
    href: "/vanta",
    status: "Concept project",
    visual: "vanta",
    image: vantaImage,
    highlights: ["Workflow automation", "Systems interface", "Technical clarity"],
  },
  {
    id: "lenoir",
    category: "Artisan bakery",
    title: "Maison Lenoir",
    description:
      "A warm editorial bakery concept built around products, neighbourhood discovery and clear paths to visit or make a request.",
    href: "/lenoir",
    status: "Concept project",
    visual: "lenoir",
    image: lenoirImage,
    highlights: ["Editorial direction", "Product discovery", "Local experience"],
  },
  {
    id: "martin",
    category: "Home services",
    title: "Atelier Martin",
    description:
      "A practical service website concept that explains everyday home jobs, clarifies the process and guides visitors to a request.",
    href: "/martin",
    status: "Concept project",
    visual: "martin",
    image: martinImage,
    highlights: ["Service clarity", "Request flow", "Accessible interaction"],
  },
];

