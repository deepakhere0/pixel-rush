/**
 * True while the site runs on sample data and keeps what visitors enter in their own browser. It shows the sample
 * banner and the practice notes on forms. Set to false only once src/lib/store.ts talks to a real backend.
 * This is separate from DEMO_MODE, which decides who can open the dashboards.
 */
export const SAMPLE_DATA: boolean = true;

export interface ContactDetails {
  email: string;
  phone: string;
}

/** Public contact details, from CONTACT_EMAIL and CONTACT_PHONE. Read at build time, so redeploy after a change. */
export const contactDetails = (): ContactDetails => ({
  email: process.env.CONTACT_EMAIL?.trim() ?? "",
  phone: process.env.CONTACT_PHONE?.trim() ?? "",
});
