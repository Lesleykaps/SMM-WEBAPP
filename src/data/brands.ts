export type BrandSector =
  | "hospitality"
  | "travel"
  | "health"
  | "construction"
  | "fashion"
  | "tech";

export interface Brand {
  name: string;
  sector: BrandSector;
  featured?: boolean;
  description?: string;
  tags?: string[];
  image?: string;
}

export const brands: Brand[] = [
  // Hospitality & Food
  {
    name: "La Parada",
    sector: "hospitality",
    featured: true,
    description:
      "Social media strategy and content creation for a vibrant bar de tapas experience.",
    tags: ["INSTAGRAM", "STRATEGY"],
    image: "/images/work/la-parada.jpg",
  },
  { name: "Mozambik", sector: "hospitality" },
  { name: "The Shrub", sector: "hospitality" },

  // Travel
  {
    name: "Stars Holidays",
    sector: "travel",
    featured: true,
    description:
      "Full brand management and digital marketing for a leading travel agency.",
    tags: ["BRANDING", "CONTENT"],
    image: "/images/work/stars-holidays.jpg",
  },
  { name: "Escape Travel & Tours", sector: "travel" },
  { name: "Saint's Travel", sector: "travel" },
  { name: "Stars Travel", sector: "travel" },

  // Health & Professional
  {
    name: "The Smile Clinic",
    sector: "health",
    featured: true,
    description:
      "Digital presence transformation for a modern dental practice.",
    tags: ["TIKTOK", "ENGAGEMENT"],
    image: "/images/work/smile-clinic.jpg",
  },
  { name: "Anna the Dentist", sector: "health" },
  { name: "Alps Dental", sector: "health" },
  { name: "Therapy Pro", sector: "health" },

  // Construction & Retail
  { name: "Halsted Builders Express", sector: "construction" },

  // Fashion & Lifestyle
  { name: "Dananai", sector: "fashion" },
  { name: "Alpha Jewellery", sector: "fashion" },
  { name: "Mona Mitchell", sector: "fashion" },
  { name: "Redavo", sector: "fashion" },

  // Tech & Other
  { name: "D.A", sector: "tech" },
  { name: "Senicol", sector: "tech" },
  { name: "Upekkha", sector: "tech" },
  { name: "Vita Up", sector: "tech" },
  { name: "Mount Pleasant SDA Church", sector: "tech" },
];

export const featuredBrands = brands.filter((b) => b.featured);

export const sectorLabels: Record<BrandSector, string> = {
  hospitality: "Hospitality",
  travel: "Travel & Lifestyle",
  health: "Health & Professional",
  construction: "Construction & Retail",
  fashion: "Fashion & Lifestyle",
  tech: "Tech & Other",
};
