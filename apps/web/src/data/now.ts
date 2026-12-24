/** "Now" section: what Gilles is working on this month. Update `updated` whenever the lines change. */
export const now = {
  /** ISO year and month of the last update */
  updated: "2026-12",
  items: [
    "Flying the line out of Luxembourg.",
    "Building Pilotflows with Ted, most recently Aeroflows, our iOS app for flight schools and dropzones.",
    "Giving this site a refresh: a page for every project and more writing on the blog.",
  ],
};

/** "2026-12" becomes "December 2026" */
export function formatNowMonth(updated: string): string {
  const [year, month] = updated.split("-").map(Number);
  return new Date(Date.UTC(year!, (month ?? 1) - 1, 1)).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
