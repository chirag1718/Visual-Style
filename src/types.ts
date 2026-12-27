export type VisualStyle = {
  id: string;
  name: string;
  description: string;
  tags: string[];
  /** Path relative to /public (e.g. "/images/styles/kinetic-typography.svg") */
  image: string;
  /** Optional reference or example link */
  exampleUrl?: string;
  /** Optional reusable prompt / editing recipe for AI video generators */
  recipe?: string;
};
