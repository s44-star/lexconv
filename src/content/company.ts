/**
 * Business and legal details shown in the footer, About page and legal pages.
 *
 * LexConv is the trade name of a sole proprietorship registered in India.
 * There is no separate company in any other country. If you register one
 * later (for example a Pvt Ltd or OPC), update these details and the legal pages.
 *
 * Fields left `null` are simply not shown on the site.
 * Add the address before applying for Razorpay review: Razorpay checks that the
 * business name and address on the site match your KYC.
 */

export type CompanyDetails = {
  brand: string;
  founder: string;
  email: string;
  website: string;
  /** Trade name of the sole proprietorship, as on your registration and Razorpay KYC */
  tradeName: string;
  /** Legal form, shown on the site */
  legalForm: string;
  proprietor: string;
  /** Registered business address in India, one line (must match Razorpay KYC) */
  address: string | null;
};

export const company: CompanyDetails = {
  brand: "LexConv",
  founder: "Subham Praharaj",
  email: "ceo@lexconv.com",
  website: "https://lexconv.com",
  tradeName: "LexConv",
  legalForm: "a sole proprietorship registered in India",
  proprietor: "Subham Praharaj",
  address: null,
};
