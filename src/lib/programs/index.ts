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
      "Tech2Empower International matches Volunteer Advisors with local women-led nonprofits and social enterprises to partner on skilled volunteer projects on week-long travel to destinations like Colombia, Nepal, and Rwanda.",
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
          text: "Advisors stay connected long after the trip, and more than a quarter come back for another program.",
        },
      ],
      stats: [
        { value: "340+", label: "social impact organizations supported" },
        { value: "1,600+", label: "women and girls trained" },
      ],
      audience:
        "No nonprofit experience needed. If you work in tech, communications, finance, entrepreneurship or leadership, you have something to give.",
      upcoming: [
        "Medellín, Colombia · March 6–13, 2027",
        "Kathmandu, Nepal · May 15–22, 2027",
        "Fall 2027 · destination coming soon",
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

export function getProgram(slug: string): Program | undefined {
  return programs.find((program) => program.slug === slug);
}

export function getProgramSlugs(): string[] {
  return programs.map((program) => program.slug);
}
