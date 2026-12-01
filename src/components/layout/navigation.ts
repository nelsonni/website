// Shared by the desktop Sidebar and the phone MobileNav tray.

export const sectionLinks = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "publications", label: "Publications" },
  { id: "teaching", label: "Teaching" },
  { id: "service", label: "Service" },
] as const;

export const documentLinks = [
  { label: "CV", href: "/docs/cv.pdf" },
  { label: "Résumé", href: "/docs/resume.pdf" },
] as const;

/**
 * The app uses HashRouter, so letting the browser follow "#about" would
 * navigate to the (nonexistent) route "/about" and blank the page. Scroll to
 * the section instead.
 */
export function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}
