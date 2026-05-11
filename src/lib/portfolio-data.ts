import living from "@/assets/portfolio-living.jpg";
import kitchen from "@/assets/portfolio-kitchen.jpg";
import bedroom from "@/assets/portfolio-bedroom.jpg";
import office from "@/assets/portfolio-office.jpg";
import dining from "@/assets/portfolio-dining.jpg";
import bath from "@/assets/portfolio-bath.jpg";
import kids from "@/assets/portfolio-kids.jpg";
import foyer from "@/assets/portfolio-foyer.jpg";

export type Category = "All" | "Home" | "Kitchen" | "Bedroom" | "Office";

export interface Project {
  id: string;
  title: string;
  category: Exclude<Category, "All">;
  image: string;
  description: string;
  tall?: boolean;
  likes: number;
}

export const projects: Project[] = [
  {
    id: "1",
    title: "Golden Hour Living",
    category: "Home",
    image: living,
    description:
      "A warm, light-drenched living room designed around oversized windows and natural materials. Soft beiges meet structured silhouettes for a timeless feel.",
    tall: true,
    likes: 1240,
  },
  {
    id: "2",
    title: "Marble & Brass Kitchen",
    category: "Kitchen",
    image: kitchen,
    description:
      "Minimal cabinetry, brushed brass details and a statement marble backsplash — a chef's dream wrapped in editorial calm.",
    likes: 892,
  },
  {
    id: "3",
    title: "Velvet Sanctuary",
    category: "Bedroom",
    image: bedroom,
    description:
      "A tufted upholstered headboard, cove lighting and layered linens create an indulgent, hotel-grade master suite.",
    tall: true,
    likes: 2103,
  },
  {
    id: "4",
    title: "Forest Workspace",
    category: "Office",
    image: office,
    description:
      "Floor-to-ceiling oak panelling and a focused desk setup — a workspace that breathes with the outside.",
    likes: 765,
  },
  {
    id: "5",
    title: "Heritage Dining",
    category: "Home",
    image: dining,
    description:
      "An intimate dining room blending vintage chandeliers with contemporary upholstery for memorable evenings.",
    likes: 1567,
  },
  {
    id: "6",
    title: "Spa Marble Bath",
    category: "Home",
    image: bath,
    description:
      "Book-matched marble, a freestanding tub and warm brass fittings turn the everyday into a ritual.",
    tall: true,
    likes: 3201,
  },
  {
    id: "7",
    title: "Pastel Dreams",
    category: "Bedroom",
    image: kids,
    description:
      "A playful kids' room in soft peach tones with smart storage, soft textiles and room to grow.",
    likes: 998,
  },
  {
    id: "8",
    title: "Welcome Foyer",
    category: "Home",
    image: foyer,
    description:
      "A warm first impression — gilded mirror, console styling and statement lighting at the threshold.",
    likes: 612,
  },
];

export const categories: Category[] = ["All", "Home", "Kitchen", "Bedroom", "Office"];
