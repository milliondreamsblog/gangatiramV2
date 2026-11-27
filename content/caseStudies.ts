/**
 * Case-study cards for /case-studies. Each study is its own page under
 * app/case-studies/<slug>/, the way the Bricx site builds them; this list is
 * only what the listing card needs.
 */
export type CaseStudy = {
  slug: string;
  name: string;
  tags: string[];
  /** Two-tone title: solid lead, muted tail. */
  titleLead: string;
  titleTail: string;
  summary: string;
  cover: string;
  coverAlt: string;
  /** Short label on the cover, e.g. "Illustration". */
  coverNote?: string;
  /** object-position for the cover crop. */
  focus: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "dev-deepawali",
    name: "Dev Deepawali 2026",
    tags: ["Festivals", "Mobile checkout", "UPI"],
    titleLead: "A ₹10 diya, booked from a poster.",
    titleTail: "How we ran Dev Deepawali 2026",
    summary:
      "An offering page, a one-page QR checkout, shareable diya cards and a payment check, built over six weeks so anyone could put a name on a lamp in Kashi.",
    cover: "/event/diya-offering.png",
    coverAlt: "Two hands holding a lit clay diya above the river, with the ghats of Varanasi glowing behind",
    coverNote: "Illustration",
    focus: "50% 62%",
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
