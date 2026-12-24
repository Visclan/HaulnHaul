/** Facts and link targets shared across the site. Never guess a business fact. */
export const site = {
  name: "HaulnHaul",
  /** id of the carrier form section. Every "Talk to dispatch" button leads to it. */
  carrierFormId: "carrier-form",
  /** ids of the other sections that the footer links to. */
  partnershipId: "partnership",
  dispatchId: "dispatch",
  approachId: "approach",
  /** Real details only. A null is left off the site, and is marked as missing while showMissing is on. */
  contact: {
    email: null as string | null,
    phone: null as string | null,
    address: null as string | null,
  },
  /** Real profiles only, for example { name: "LinkedIn", href: "https://…" }. */
  social: [] as { name: string; href: string }[],
};

/** Marks missing facts on the page: always in development, elsewhere with NEXT_PUBLIC_SHOW_MISSING=1. */
export const showMissing = process.env.NODE_ENV === "development" || process.env.NEXT_PUBLIC_SHOW_MISSING === "1";
