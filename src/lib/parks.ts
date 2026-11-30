export type Landscape = "savanna" | "rainforest";

export type Park = {
  slug: string;
  name: string;
  region: string;
  landscape: Landscape;
  /** One or two sentences for cards. */
  summary: string;
  /** Longer introduction for the park page. */
  intro: string[];
  highlights: string[];
  wildlife: string[];
  activities: string[];
  /** Describe how to reach the park. Replace the placeholder before launch. */
  gettingThere: string;
  /** Path under /public, e.g. "/images/parks/mole.jpg". Leave empty to show a placeholder. */
  image?: string;
  photoCaption: string;
  featured?: boolean;
};

export const landscapeLabel: Record<Landscape, string> = {
  savanna: "Savanna & woodland",
  rainforest: "Rainforest",
};

export const parks: Park[] = [
  {
    slug: "mole",
    name: "Mole National Park",
    region: "Savannah Region",
    landscape: "savanna",
    featured: true,
    summary:
      "Ghana’s largest national park, and the best place in the country to walk among elephants.",
    intro: [
      "Mole is Ghana’s largest national park, a wide stretch of Guinea savanna and woodland in the north of the country.",
      "Guided walks and drives leave from the escarpment above the park’s waterholes, where elephants, antelope and baboons come to drink.",
    ],
    highlights: [
      "Elephants, antelope, baboons and warthogs",
      "Guided walking safaris and game drives",
      "Lodge on the escarpment overlooking waterholes",
    ],
    wildlife: ["Elephants", "Antelope", "Baboons", "Warthogs", "Birds"],
    activities: ["Guided walking safari", "Game drive"],
    gettingThere: "[Directions from Tamale and Damongo, travel time and road conditions]",
    photoCaption: "Elephants at a waterhole below the Mole escarpment",
  },
  {
    slug: "kakum",
    name: "Kakum National Park",
    region: "Central Region",
    landscape: "rainforest",
    summary:
      "Moist evergreen forest near Cape Coast, famous for its canopy walkway high above the forest floor.",
    intro: [
      "Kakum protects moist evergreen forest in the Central Region, a short drive from Cape Coast.",
      "Its canopy walkway, a chain of suspended bridges strung between the treetops, is one of the most visited attractions in Ghana.",
    ],
    highlights: [
      "Canopy walkway through the treetops",
      "Easy day trip from Cape Coast",
      "Forest birds, butterflies and primates",
    ],
    wildlife: ["Forest elephants", "Primates", "Birds", "Butterflies"],
    activities: ["Canopy walk", "Guided forest walk"],
    gettingThere: "[Directions from Cape Coast, travel time and transport options]",
    photoCaption: "The Kakum canopy walkway",
  },
  {
    slug: "bui",
    name: "Bui National Park",
    region: "Bono & Savannah Regions",
    landscape: "savanna",
    summary:
      "Savanna woodland along the Black Volta, home to one of Ghana’s hippo populations.",
    intro: [
      "Bui National Park follows the Black Volta river through savanna woodland.",
      "The river is home to one of Ghana’s hippo populations, best seen from the water with a guide.",
    ],
    highlights: [
      "Hippos in the Black Volta",
      "River landscapes and savanna woodland",
      "Birdlife along the riverbanks",
    ],
    wildlife: ["Hippos", "Antelope", "Primates", "Birds"],
    activities: ["Guided river trip", "Guided walk"],
    gettingThere: "[Directions, nearest town, travel time]",
    photoCaption: "Hippos in the Black Volta",
  },
  {
    slug: "digya",
    name: "Digya National Park",
    region: "Bono East Region",
    landscape: "savanna",
    summary:
      "A remote park on the western shore of Lake Volta, with elephants, primates and waterbirds.",
    intro: [
      "Digya is one of Ghana’s largest and most remote national parks, on the western shore of Lake Volta.",
      "Its savanna woodland and long lakeshore support elephants, several primate species and many waterbirds.",
    ],
    highlights: [
      "Long, wild shoreline on Lake Volta",
      "Elephants and primates",
      "Remote and rarely crowded",
    ],
    wildlife: ["Elephants", "Primates", "Waterbirds"],
    activities: ["Guided walk", "Lake trip"],
    gettingThere: "[Directions, nearest town, travel time, access by road or lake]",
    photoCaption: "The Lake Volta shoreline at Digya",
  },
  {
    slug: "kyabobo",
    name: "Kyabobo National Park",
    region: "Oti Region",
    landscape: "savanna",
    summary:
      "Rugged hills on the Togo border, mixing savanna and forest, with hikes up Mount Dzebobo.",
    intro: [
      "Kyabobo sits in the hills of the Oti Region, on Ghana’s border with Togo.",
      "Its mix of savanna, woodland and forest makes it a favourite for hikers, with trails up Mount Dzebobo, one of Ghana’s highest peaks.",
    ],
    highlights: [
      "Hiking up Mount Dzebobo",
      "Views across the hills to Togo",
      "Mix of savanna and forest habitats",
    ],
    wildlife: ["Primates", "Antelope", "Butterflies", "Birds"],
    activities: ["Guided hike", "Guided walk"],
    gettingThere: "[Directions from Nkwanta, travel time and road conditions]",
    photoCaption: "The Kyabobo hills",
  },
  {
    slug: "bia",
    name: "Bia National Park",
    region: "Western North Region",
    landscape: "rainforest",
    summary:
      "Part of a UNESCO biosphere reserve, protecting forest elephants and rare primates.",
    intro: [
      "Bia protects moist forest in the Western North Region and is part of the Bia Biosphere Reserve, recognised by UNESCO.",
      "It shelters forest elephants and some of West Africa’s rarest primates.",
    ],
    highlights: [
      "UNESCO biosphere reserve",
      "Forest elephants",
      "Rare primates",
    ],
    wildlife: ["Forest elephants", "Primates", "Birds"],
    activities: ["Guided forest walk"],
    gettingThere: "[Directions, nearest town, travel time]",
    photoCaption: "Inside the Bia rainforest",
  },
  {
    slug: "nini-suhien",
    name: "Nini-Suhien National Park",
    region: "Western Region",
    landscape: "rainforest",
    summary:
      "With neighbouring Ankasa, one of Ghana’s wettest and most species-rich rainforests.",
    intro: [
      "Nini-Suhien and the neighbouring Ankasa Resource Reserve together protect wet evergreen forest in Ghana’s far south-west.",
      "It is one of the wettest and most biologically rich forests in the country.",
    ],
    highlights: [
      "Wet evergreen rainforest",
      "Exceptionally rich plant and animal life",
      "Managed together with Ankasa",
    ],
    wildlife: ["Primates", "Forest birds", "Butterflies", "Amphibians"],
    activities: ["Guided forest walk"],
    gettingThere: "[Directions, nearest town, travel time]",
    photoCaption: "Wet evergreen forest at Nini-Suhien",
  },
];

export function getPark(slug: string) {
  return parks.find((p) => p.slug === slug);
}

export const featuredPark = parks.find((p) => p.featured) ?? parks[0];
