import type { Program } from "./types";

export type { Program } from "./types";
export {
  estimateProgram,
  type BenefitEstimate,
  type MatchBenefits,
  type ProgramEstimate,
} from "./estimate";

const programs: Program[] = [
  {
    slug: "wake",
    name: "WAKE Tech2Empower",
    organizer: "WAKE",
    intro:
      "Use your match to travel to global destinations like Colombia, Nepal, and Rwanda, partnering with local non-profits on week-long skilled volunteering projects.",
    // Drawn from wakeinternational.org (December 2026).
    promo: {
      headline: "Give a week. Leave a lasting mark.",
      pitch:
        "Put your professional skills to work for women who are changing their communities. You’ll team up with fellow professionals on a project a local organization chose itself, and hand over work they can build on long after you fly home.",
      highlights: [
        {
          title: "Put your skills to work",
          text: "Tackle a real project with a small team of advisors: a pitch deck, a marketing plan, a new website, a path to financial sustainability.",
        },
        {
          title: "Invest in the next generation",
          text: "Lead tech and leadership workshops for young women, and spend a day with local students.",
        },
        {
          title: "See a place from the inside",
          text: "Partner visits and cultural outings show you the city through the eyes of the people who live and work there.",
        },
        {
          title: "Come home with a community",
          text: "Advisors stay connected long after the trip, and a quarter come back for another program.",
        },
      ],
      stats: [
        { value: "~$5M", label: "given in pro-bono support"},
        { value: "940+", label: "social impact organizations supported" },
        { value: "1 in 4", label: "advisors return to volunteer again" },
      ],
    },
    photos: [
      {
        src: "/programs/wake/group.jpg",
        alt: "A large group of volunteer advisors and local partners smiling and waving together",
      },
      {
        src: "/programs/wake/workshop.webp",
        alt: "Advisors presenting a social media plan mapped out in sticky notes",
      },
      {
        src: "/programs/wake/students.webp",
        alt: "An advisor taking a selfie with laughing young women at a workshop",
      },
      {
        src: "/programs/wake/celebration.webp",
        alt: "Advisors applauding a Tech2Empower participant",
      },
    ],
    category: "Global travel",
    featured: true,
    summary: "One week, international",
    website: "https://www.wakeinternational.org/volunteers-international-programs",
    applyUrl: "https://survey.alchemer.com/s3/8751558/2027tarin",
    // A single room is $6,400.
    baseCost: 5900,
    // About $1,500 covers lodging and isn't tax-deductible; the rest is a
    // donation employers can match.
    matchableDonation: 4400,
    // A week of volunteering.
    volunteerHours: 40,
  },
];

export function getPrograms(): Program[] {
  return programs;
}

export function getFeaturedPrograms(): Program[] {
  return programs.filter((program) => program.featured);
}

export function getProgram(slug: string): Program | undefined {
  return programs.find((program) => program.slug === slug);
}

export function getProgramSlugs(): string[] {
  return programs.map((program) => program.slug);
}
