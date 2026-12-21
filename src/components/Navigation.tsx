import { useState } from "react";
import type { MouseEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Mail, Menu, X } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import { sections } from "@/lib/sections";
import { genieTransition } from "@/lib/genie";

const Navigation = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  /** Sucks the page into the clicked button, changes page, then pours the new page out of it. */
  const travel = (event: MouseEvent<HTMLAnchorElement>, key: string, to: string, sectionId?: string) => {
    // Let the browser handle "open in a new tab" and similar clicks.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();

    // Leaving Courses through the home button: the page goes back into the Courses button.
    const coursesButton =
      key === "home" && pathname === "/courses"
        ? Array.from(document.querySelectorAll("[data-genie-key='courses']")).find((el) => el.getClientRects().length > 0)
        : undefined;

    void genieTransition({
      into: coursesButton ?? event.currentTarget,
      outOf: key,
      go: () => navigate(to),
      settle: () => {
        const section = sectionId ? document.getElementById(sectionId) : null;
        if (section) section.scrollIntoView({ block: "start" });
        else window.scrollTo(0, 0);
      },
    });
    setOpen(false);
  };

  const links = (
    <>
      <Link
        to="/courses"
        data-genie-key="courses"
        className="rect-button"
        onClick={(event) => travel(event, "courses", "/courses")}
      >
        Courses
      </Link>
      {sections.map((section) => (
        <Link
          key={section.id}
          to={`/#${section.id}`}
          data-genie-key={`section-${section.id}`}
          className="rect-button"
          onClick={(event) => travel(event, `section-${section.id}`, `/#${section.id}`, section.id)}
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
      data-genie-nav
      className={`fixed top-0 left-0 right-0 z-50 ${open ? "bg-background/90 backdrop-blur xl:bg-transparent xl:backdrop-blur-none" : ""}`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Left - Home, theme, contact form */}
          <div className="flex items-center gap-2">
            <Link
              to="/"
              aria-label="Home"
              data-genie-key="home"
              className="rect-button w-10 px-0"
              onClick={(event) => travel(event, "home", "/")}
            >
              <span className="heading-display text-lg leading-none">M</span>
            </Link>
            <ThemeToggle />
            <Link
              to="/contact"
              data-genie-key="contact"
              className="rect-button"
              onClick={(event) => travel(event, "contact", "/contact")}
            >
              <Mail className="w-4 h-4" />
              <span>Contact me</span>
            </Link>
          </div>

          {/* Right - Courses and the six parts */}
          <div className="hidden xl:flex items-center gap-2">{links}</div>

          <button
            type="button"
            data-genie-menu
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
