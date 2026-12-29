export type Solution = {
  slug: string;
  label: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  detailSrc: string;
  detailAlt: string;
  useCases: string[];
};

export const SOLUTIONS: Solution[] = [
  {
    slug: "manufacturing",
    detailSrc: "/places/manufacturing-detail.webp",
    detailAlt: "Workstation on a manufacturing line",
    label: "Manufacturing",
    description:
      "Schedule scrubbing for production aisles and material corridors between shifts.",
    imageSrc: "/places/manufacturing.webp",
    imageAlt: "Production machinery beside a factory aisle",
    useCases: [
      "Night-shift floor scrubbing for aisles and lines",
      "Dust/soil removal in high-traffic material corridors",
      "Repeatable routes around fixed production equipment",
      "Reduced downtime by cleaning around operations",
    ],
  },
  {
    slug: "transportation",
    detailSrc: "/places/transportation-detail.webp",
    detailAlt: "Aircraft at an airport gate",
    label: "Transportation",
    description:
      "Autonomous cleaning that fits real schedules in terminals and transit hubs.",
    imageSrc: "/places/transportation.webp",
    imageAlt: "Sunlit windows and polished floors in an airport terminal",
    useCases: [
      "Concourse and corridor cleaning between peaks",
      "Nightly deep-clean loops with repeatable routes",
      "Spot-cleaning near entrances and ticketing areas",
      "Large-area coverage with minimal staff supervision",
    ],
  },
  {
    slug: "retail",
    detailSrc: "/field/front.jpg",
    detailAlt: "X40 brush deck during a shopping mall demonstration",
    label: "Retail",
    description:
      "Plan cleaning around customer traffic, from the entrance to the checkout.",
    imageSrc: "/places/retail.webp",
    imageAlt: "Open walkways in a multi-level shopping centre",
    useCases: [
      "Aisle cleaning during low-footfall hours",
      "Entryway and checkout zone scrubbing",
      "Consistent finish for polished retail floors",
      "Cleaning routes that adapt to obstacles and carts",
    ],
  },
  {
    slug: "education",
    detailSrc: "/places/education-detail.webp",
    detailAlt: "Lockers along a school corridor",
    label: "Education",
    description:
      "Maintain campus hygiene across long corridors and common areas.",
    imageSrc: "/places/education.webp",
    imageAlt: "Classroom with rows of desks",
    useCases: [
      "Hallways, lobbies, and classroom corridor loops",
      "After-hours cleaning to avoid class disruption",
      "Coverage for hostels and admin buildings",
      "Repeatable routes for predictable daily operations",
    ],
  },
  {
    slug: "healthcare",
    detailSrc: "/places/healthcare-detail.webp",
    detailAlt: "Hospital ward with hard flooring",
    label: "Healthcare",
    description:
      "Plan repeat cleaning routes for hospital corridors and waiting areas.",
    imageSrc: "/places/healthcare.webp",
    imageAlt: "Hospital reception and corridor",
    useCases: [
      "Patient corridor scrubbing during scheduled windows",
      "Floor cleaning near reception and waiting areas",
      "Repeatable cleaning routes for SOP alignment",
      "Minimize slip risk with consistent floor finish",
    ],
  },
  {
    slug: "hospitality",
    detailSrc: "/field/lounge.jpg",
    detailAlt: "X40 on a glossy floor in a lounge",
    label: "Hospitality",
    description:
      "Scrub hotel lobbies, banquet halls and corridors between busy periods.",
    imageSrc: "/places/hospitality.webp",
    imageAlt: "Hotel lobby with lounge chairs",
    useCases: [
      "Dining area and lobby cleaning between rush periods",
      "Nightly cleaning for banquet halls and corridors",
      "Cleaning around staff and guests with obstacle awareness",
      "Consistent appearance for premium guest experience",
    ],
  },
  {
    slug: "workspace",
    detailSrc: "/places/workspace-detail.webp",
    detailAlt: "Office corridor beside glazed meeting rooms",
    label: "Workspace",
    description:
      "Maintain office floors across open areas, corridors, and shared amenities.",
    imageSrc: "/places/workspace.webp",
    imageAlt: "Office with glass meeting rooms",
    useCases: [
      "Evening cleaning loops for office corridors",
      "Lobby and pantry zone cleaning during low traffic",
      "Consistent routine for multi-floor facilities",
      "Reduced manual effort with predictable schedules",
    ],
  },
];

export function getSolution(slug: string): Solution | undefined {
  return SOLUTIONS.find((item) => item.slug === slug);
}
