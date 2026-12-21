// The numbered parts of the home page, in the order they appear.
export const sections = [
  { number: "1", label: "About", id: "about" },
  { number: "2", label: "Work", id: "work" },
  { number: "3", label: "Publications", id: "publications" },
  { number: "4", label: "Education", id: "education" },
  { number: "5", label: "Personal projects", id: "projects" },
  { number: "6", label: "Contact", id: "contact" },
] as const;

export const scrollToSection = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
};
