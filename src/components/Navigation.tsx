import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Mail, Menu, X } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import { sections, scrollToSection } from "@/lib/sections";
import { COURSES_CLOSE_EVENT } from "@/lib/coursesTransition";

const Navigation = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  const links = (
    <>
      <Link to="/courses" data-courses-button className="rect-button" onClick={() => setOpen(false)}>
        Courses
      </Link>
      {sections.map((section) => (
        <Link
          key={section.id}
          to={`/#${section.id}`}
          className="rect-button"
          onClick={() => {
            setOpen(false);
            scrollToSection(section.id);
          }}
        >
          <span className="text-foreground/50">{section.number}</span>
          <span>{section.label}</span>
        </Link>
      ))}
    </>
  );

  return (
    <nav
      aria-label="Main"
      className={`fixed top-0 left-0 right-0 z-50 ${open ? "bg-background/90 backdrop-blur xl:bg-transparent xl:backdrop-blur-none" : ""}`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Left - Home, theme, contact form */}
          <div className="flex items-center gap-2">
            <Link
              to="/"
              aria-label="Home"
              className="rect-button w-10 px-0"
              onClick={(event) => {
                // On the Courses page, let the page shrink into the Courses button first.
                if (pathname === "/courses" && !event.metaKey && !event.ctrlKey && !event.shiftKey) {
                  event.preventDefault();
                  window.dispatchEvent(new Event(COURSES_CLOSE_EVENT));
                }
              }}
            >
              <span className="heading-display text-lg leading-none">M</span>
            </Link>
            <ThemeToggle />
            <Link to="/contact" className="rect-button">
              <Mail className="w-4 h-4" />
              <span>Contact me</span>
            </Link>
          </div>

          {/* Right - Courses and the six parts */}
          <div className="hidden xl:flex items-center gap-2">{links}</div>

          <button
            type="button"
            className="rect-button w-10 px-0 xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

        {open && (
          <div className="xl:hidden grid grid-cols-2 sm:grid-cols-3 gap-2 pt-4 [&>a]:justify-start">
            {links}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
