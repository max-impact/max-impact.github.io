/** The pitch for a program, shown beside its cost card. */
export type ProgramPromo = {
  headline: string;
  /** A short paragraph under the headline. */
  pitch: string;
  /** What makes the program worth doing, a sentence each. */
  highlights: { title: string; text: string }[];
  /** The organizer's own figures. */
  stats: { value: string; label: string }[];
};

/** A skilled volunteering program employees can join. */
export type Program = {
  slug: string;
  name: string;
  /** Who runs it, e.g. "WAKE". */
  organizer: string;
  /** A sentence or two under the title, and on the programs list. */
  intro: string;
  promo: ProgramPromo;
  /**
   * Photos for the slideshow: paths under public/, at a 3:2 ratio. The first
   * is the program's promo image.
   */
  photos: { src: string; alt: string }[];
  /**
   * The kind of match idea, e.g. "Global travel", "Membership" or
   * "Certification". Labels the program's promo card.
   */
  category: string;
  /** Promoted below the top companies and on every company page. */
  featured?: boolean;
  /** Where the program is, or how long it runs, for the programs list. */
  summary: string;
  /** The organizer's page about the program, for details. */
  website: string;
  applyUrl: string;
  /** The price before any employer benefits, in dollars. */
  baseCost: number;
  /** The part of the fee the organizer counts as a donation, which employers can match. */
  matchableDonation: number;
  /** Volunteer hours the program counts toward a volunteer match. */
  volunteerHours: number;
};
