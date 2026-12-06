export type Project = {
  slug: string;
  name: string;
  description: string;
};

export const projects: Project[] = [
  {
    slug: "cleartrack",
    name: "ClearTrack: Online Student Clearance System",
    description:
      "A web that replaces the traditional clearance system for a more convenient and smooth process.",
  },
  {
    slug: "water-supply-reporting",
    name: "Water Supply Reporting and Monitoring System",
    description:
      "A web and mobile-friendly platform where residents can quickly report water supply problems in their area.",
  },
  {
    slug: "personal-portfolio",
    name: "Personal Portfolio",
    description:
      "A web that contains most of my information and qualifications for this field.",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
