/**
 * Sample copy and image paths.
 * Replace the wording in this file when the real text arrives.
 * Replace files in public/images using the same filenames when the real
 * photographs arrive. Set `logo` to a public path, such as "/images/logo.svg",
 * when the logo file is ready. Until then the header uses the word SATU.
 */

export const site = {
  name: "SATU",
  tagline: "A quiet place to learn.",
  description:
    "SATU is a monastery information site: history, visiting hours, teachings, and photographs. This copy is a sample.",
  logo: null as string | null,
};

export const nav = [
  { href: "/visit", label: "Visit" },
  { href: "/monasteries", label: "Monasteries" },
  { href: "/teachings", label: "Teachings" },
  { href: "/gallery", label: "Gallery" },
] as const;

export const home = {
  hero: {
    src: "/images/hero-pond.jpg",
    alt: "A teak monastery hall standing in mist at the edge of a lotus pond",
  },
  cards: [
    {
      title: "History",
      href: "/monasteries/shwe-teak-hall",
      image: "/images/eaves.jpg",
      imageAlt: "Gilded carved eaves on a monastery roof",
      text: "Built in the 19th century, SATU stands as a living testament to Myanmar’s spiritual and artistic heritage.",
    },
    {
      title: "How to visit",
      href: "/visit",
      image: "/images/path.jpg",
      imageAlt: "A stone path leading toward the monastery through trees",
      text: "Practical information on reaching SATU, where to stay, and what to expect during your visit.",
    },
    {
      title: "Daily life",
      href: "/teachings#daily-life",
      image: "/images/courtyard.jpg",
      imageAlt: "A quiet teak courtyard with potted plants along the veranda",
      text: "A typical day at SATU: study, meditation, service, and time for inner reflection.",
    },
  ],
};

export type Monastery = {
  slug: string;
  name: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  founded: string;
  tradition: string;
  hours: string;
  language: string;
  details: { src: string; alt: string }[];
};

export const monasteries: Monastery[] = [
  {
    slug: "shwe-teak-hall",
    name: "Shwe Teak Hall",
    summary: "The main hall, built for teaching, reflection, and gathering.",
    description:
      "Shwe Teak Hall is the heart of the monastery, built in 1857 from richly carved teak and designed for quiet reflection, teachings, and communal gatherings. Its soaring columns and layered roof reflect a craftsmanship that has been preserved for generations.",
    image: "/images/interior.jpg",
    imageAlt: "Sunlit teak hall with carved columns and lattice windows",
    founded: "1857",
    tradition: "Theravada",
    hours: "6:00 AM – 6:00 PM daily",
    language: "Burmese, English",
    details: [
      {
        src: "/images/finial.jpg",
        alt: "Gilded roof finial against a pale sky",
      },
      {
        src: "/images/lotus.jpg",
        alt: "Pink lotus flowers on the monastery pond",
      },
      {
        src: "/images/door.jpg",
        alt: "Deeply carved teak monastery door",
      },
    ],
  },
  {
    slug: "lotus-court",
    name: "Lotus Court",
    summary: "An open court beside the pond, kept for walking and quiet sitting.",
    description:
      "Lotus Court opens onto the water. The paving stays cool in the morning, and the pond is left uncluttered so the hall can be seen from the path. Visitors are welcome to sit, walk slowly, and keep silence along the water’s edge.",
    image: "/images/path.jpg",
    imageAlt: "Stone path through trees toward a distant monastery roof",
    founded: "1902",
    tradition: "Theravada",
    hours: "6:00 AM – 6:00 PM daily",
    language: "Burmese, English",
    details: [
      {
        src: "/images/lotus.jpg",
        alt: "Lotus flowers and lily pads on still water",
      },
      {
        src: "/images/hero-pond.jpg",
        alt: "The monastery reflected in the lotus pond at dawn",
      },
      {
        src: "/images/courtyard.jpg",
        alt: "Courtyard plants along a carved teak railing",
      },
    ],
  },
  {
    slug: "east-veranda",
    name: "East Veranda",
    summary: "The long teak veranda between periods of study.",
    description:
      "The East Veranda runs the length of the residential court. It is where the community pauses between study and the next period of work: shoes left at the step, tea in the shade, and the carved rail catching the afternoon light.",
    image: "/images/courtyard.jpg",
    imageAlt: "Teak veranda and stone courtyard in afternoon light",
    founded: "1884",
    tradition: "Theravada",
    hours: "6:00 AM – 6:00 PM daily",
    language: "Burmese, English",
    details: [
      {
        src: "/images/eaves.jpg",
        alt: "Close view of gilded roof carving",
      },
      {
        src: "/images/door.jpg",
        alt: "Carved teak door beside the veranda",
      },
      {
        src: "/images/interior.jpg",
        alt: "Interior columns seen from the hall doorway",
      },
    ],
  },
];

export function getMonastery(slug: string) {
  return monasteries.find((monastery) => monastery.slug === slug);
}

export const visit = {
  title: "Visit",
  intro:
    "SATU welcomes visitors who come quietly. The notes below are sample visiting information, written so the page has a shape until the monastery’s own wording is ready.",
  facts: [
    { label: "Hours", value: "6:00 AM – 6:00 PM daily" },
    { label: "Tradition", value: "Theravada" },
    { label: "Language", value: "Burmese, English" },
    { label: "Dress", value: "Cover shoulders and knees" },
  ],
  sections: [
    {
      title: "Getting here",
      body: "The sample approach is a stone path from the village road to the lotus pond. A real map, address, and travel note can replace this paragraph.",
    },
    {
      title: "What to expect",
      body: "Remove your shoes before entering the halls. Photography of the buildings is welcome in the courts. Ask before photographing people. Teachings follow the posted hours, and the halls stay open for quiet sitting between them.",
    },
    {
      title: "Where to stay",
      body: "Overnight stays are arranged with the office and are not offered on this sample page. A short list of guesthouses can be added here later.",
    },
  ],
};

export const teachings = {
  title: "Teachings",
  intro:
    "Study at SATU is unhurried. These three entries are sample descriptions of the daily rhythm and the kinds of teaching a visitor might find.",
  dailyLife: {
    id: "daily-life",
    title: "Daily life",
    body: "A typical day begins before sunrise with chanting in Shwe Teak Hall, followed by a meal, a period of study, and work in the courts. The afternoon is for reading and private sitting. The community gathers again on the East Veranda as the light drops.",
  },
  items: [
    {
      title: "Morning chanting",
      body: "The first gathering of the day is in the main hall. Visitors may sit at the back, enter before the chant begins, and leave quietly if they need to.",
    },
    {
      title: "Study period",
      body: "Later in the morning, a teacher reads a short passage and the group sits with it. This sample describes the form, not a specific text.",
    },
    {
      title: "Afternoon sitting",
      body: "The halls stay open and mostly silent. Lotus Court is the usual place for walking. No registration is required for this sample schedule.",
    },
  ],
};

export const gallery = [
  {
    src: "/images/hero-pond.jpg",
    alt: "Teak monastery hall in mist beside a lotus pond",
    caption: "The hall at dawn",
  },
  {
    src: "/images/interior.jpg",
    alt: "Sunlight across the floor of a teak hall",
    caption: "Shwe Teak Hall",
  },
  {
    src: "/images/courtyard.jpg",
    alt: "Stone courtyard and carved veranda",
    caption: "East Veranda",
  },
  {
    src: "/images/eaves.jpg",
    alt: "Gilded carving along the roof edge",
    caption: "Roof carving",
  },
  {
    src: "/images/lotus.jpg",
    alt: "Pink lotus blossoms among lily pads",
    caption: "Lotus pond",
  },
  {
    src: "/images/door.jpg",
    alt: "Floral relief carved into a teak door",
    caption: "Door detail",
  },
  {
    src: "/images/finial.jpg",
    alt: "Tiered gilded spire",
    caption: "Finial",
  },
  {
    src: "/images/path.jpg",
    alt: "A stone path leading to the monastery",
    caption: "The approach",
  },
];
