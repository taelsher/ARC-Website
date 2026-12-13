// Site-wide settings: metadata, navigation, contact details.

export const site = {
  title: "MINES ARC Research Group",
  description:
    "Antennas, RFID, and Computational Electromagnetics at Colorado School of Mines",
};

export interface NavLink {
  label: string;
  href: string;
  /** Optional id used by scripts (e.g. the blinking News link). */
  id?: string;
}

// Comment out a line to hide that link from the header.
export const navLinks: NavLink[] = [
  { label: "Home", href: "/#home" },
  { label: "Research", href: "/#research" },
  { label: "Team", href: "/#team" },
  // { label: "Scholarship", href: "/#scholarship" },
  { label: "News", href: "/#news", id: "navNews" },
  // { label: "Software", href: "/#software" },
  { label: "Contact", href: "/#contact" },
];

export const contact = {
  email: "aelsherb@mines.edu",
  address: "Brown Hall, 1610 Illinois St., Golden, Colorado 80401, USA",
  office: "Brown Building 314C",
};
