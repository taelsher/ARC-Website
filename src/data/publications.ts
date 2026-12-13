export interface PublicationCategory {
  icon: string;
  title: string;
  description: string;
  href: string;
}

export const publicationCategories: PublicationCategory[] = [
  {
    icon: "📄",
    title: "Journal Articles",
    description:
      "Read peer-reviewed archival papers tracking our foundational research breakthroughs.",
    href: "Projects/Publications/_21_Journal_Articles_by_ARC_Students_December 2024.pdf",
  },
  {
    icon: "📊",
    title: "Conference Abstracts",
    description:
      "Explore high-level technical outlines and presentation summaries from major events.",
    href: "Projects/Publications/_23_Conference_Abstracts_by_ARC_Students_December_2024.pdf",
  },
  {
    icon: "🌐",
    title: "Conference Proceedings",
    description:
      "Review comprehensive papers published directly within international engineering proceedings.",
    href: "Projects/Publications/_22_Conference_Proceedings_by_ARC_Students_December_2024.pdf",
  },
];
