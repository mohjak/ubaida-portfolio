/**
 * The page's anchored Sections in page order (see GLOSSARY.md). Each Section
 * component renders `<Section id={...}>` with the matching id so the header
 * nav links land on it. Hero sits at the top and has no nav entry.
 */
export const NAV_SECTIONS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

export type NavSectionId = (typeof NAV_SECTIONS)[number]["id"];
