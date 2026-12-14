// Content for the home page sections (hero stats, research areas, gallery).

import { people } from "./people";

export interface Stat {
  value: string;
  label: string;
}

// Current members = everyone listed as a PhD, MS or undergraduate student.
const memberCount = people.filter((p) =>
  p.sections.some((s) => s === "phd" || s === "ms" || s === "undergrad"),
).length;

export const heroStats: Stat[] = [
  { value: String(memberCount), label: "Current Members" },
  { value: "$2.2M+", label: "Funded Research" },
  { value: "5", label: "PhD Graduates" },
  { value: "13", label: "MS Graduates" },
  { value: "114", label: "Journal Publications" },
  { value: "164", label: "Conference Presentations" },
  { value: "85", label: "Invited Presentations" },
  { value: "9", label: "Books" },
  { value: "7", label: "Book Chapters" },
];

/** Caption shown above the stats bar. */
export const heroStatsCaption = "Over the last 13 years";

export interface ResearchArea {
  icon: string;
  title: string;
  description: string;
}

export const researchAreas: ResearchArea[] = [
  {
    icon: "📡",
    title: "Antenna Design",
    description:
      "Full-spectrum antenna development from simulation (HFSS, CEMS) through in-house fabrication to anechoic chamber measurement. Miniaturized, wideband, and conformal designs for CubeSats to 5G.",
  },
  {
    icon: "🏷️",
    title: "RFID Systems",
    description:
      "Novel miniaturized reader/tag antenna designs and new RFID applications, with a focus on cost-effective passive RFID localization for challenging environments including underground mines.",
  },
  {
    icon: "💻",
    title: "Computational EM",
    description:
      "FDTD-based solvers accelerated with multi-GPU/CPU consumer hardware (Nvidia RTX/Titan, Intel i7). Applications span antenna characterization, biomedical imaging, and drilling-environment propagation.",
  },
  {
    icon: "🎓",
    title: "EM Education",
    description:
      "Interactive visualization tools, guided simulation software, and hands-on measurement demonstrations to make electromagnetic phenomena accessible to students at all levels.",
  },
  {
    icon: "🌀",
    title: "Structured Beam Synthesis",
    description:
      "Computationally synthesize structured electromagnetic beams and experimentally investigate their interactions with targets to characterize scattering phenomena.",
  },
  {
    icon: "⛏️",
    title: "Antennas in Mining Applications",
    description:
      "Design and characterize antenna systems for challenging underground mining environments, focusing on reliable wireless communication, propagation analysis, and RFID-based localization.",
  },
  {
    icon: "🩺",
    title: "Biomedical Antenna Systems",
    description:
      "Develop and simulate specialized antenna systems for biomedical applications, including electromagnetic imaging, tissue characterization, and wireless sensing for healthcare technologies.",
  },
  {
    icon: "🔷",
    title: "Metasurface Design & Reconfigurable Intelligent Surfaces",
    description:
      "Engineer programmable metasurfaces and reconfigurable intelligent surfaces to control electromagnetic wave reflection, redirect wireless signals, and enable adaptive beam steering and interference mitigation.",
  },
];

export interface GalleryImage {
  src: string;
  alt: string;
  /** Show the whole image (no cropping) — use for annotated figures/diagrams. */
  contain?: boolean;
}

export const galleryImages: GalleryImage[] = [
  { src: "/Media_1/research/frontpage/ant1.jpg", alt: "CubeSat antenna" },
  { src: "/Media_1/research/frontpage/ant4.jpg", alt: "Antenna pattern" },
  { src: "/Media_1/research/frontpage/rfid4.jpg", alt: "RFID system" },
  { src: "/Media_1/research/frontpage/cem3.jpg", alt: "FDTD simulation" },
  { src: "/Media_1/pictures/Chamber_2023.jpg", alt: "ARC Anechoic Chamber" },
  { src: "/Media_1/pictures/aces_madison.JPG", alt: "ACES Conference" },
  { src: "/Media_1/pictures/lab3.jpg", alt: "ARC Lab" },
  { src: "/Media_1/pictures/aces_all.JPG", alt: "ACES 2019 group" },
  { src: "/Media_1/research/scattering/8.75GHz_Scattering.png", alt: "8.75 GHz scattering measurement system components", contain: true },
  { src: "/Media_1/research/scattering/Scattering_Experiment_16Array.png", alt: "Scattering experiment with 16-element Tx and Rx arrays and rotating scatterer", contain: true },
  { src: "/Media_1/research/scattering/Scattering_Experiment_Diagram.png", alt: "Diagram of structured vs. non-structured wave scattering experiment geometry", contain: true },
  { src: "/Media_1/research/scattering/Structured_Wave_Scattering.jpeg", alt: "Simulated LG(0,1) structured wave scattering at varying transmitter rotations", contain: true },
];

export interface SoftwareLink {
  title: string;
  href: string;
}

export const softwareLinks: SoftwareLink[] = [
  { title: "The Waveguide and Cavity Package", href: "/Software/waveguide_cavity.html" },
  { title: "2D Finite Difference Time Domain Visualization", href: "/Software/2d_fdtd_vis.html" },
  { title: "1D MATLAB Finite Difference Time Domain Code", href: "/Software/1d_fdtd_code.html" },
  { title: "GUI for Plane Wave Scattering from a Conducting, Dielectric, or Chiral Sphere", href: "/Software/gui_planewave.html" },
  { title: "GUI for Reflection & Transmission Coefficients of a Layered Medium", href: "/Software/gui_calc_reflection.html" },
];
