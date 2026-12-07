import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

import ThemeToggle from "./ThemeToggle";
import { navigationItems } from "../../data/navigation";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const sections = navigationItems
      .map((item) => document.querySelector(item.href))
      .filter((section): section is Element => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -65% 0px",
        threshold: [0, 0.25, 0.5, 1],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--surface)]/90 shadow-sm backdrop-blur-xl">

      <nav
        className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10"
        aria-label="Main navigation"
      >

        {/* Logo */}

        <a
          href="#home"
          onClick={closeMenu}
          className="text-2xl font-extrabold tracking-tight"
          style={{ color: "var(--text-primary)" }}
        >
          Portfolio<span style={{ color: "var(--accent)" }}>.</span>
        </a>

        {/* Desktop Navigation */}

        <div className="hidden items-center gap-5 xl:flex">

          {navigationItems.map((item) => {
            const sectionId = item.href.replace("#", "");
            const isActive = activeSection === sectionId;

            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className="relative py-2 text-sm font-medium transition-colors duration-200"
                style={{
                  color: isActive
                    ? "var(--accent)"
                    : "var(--text-secondary)",
                }}
              >
                {item.label}

                {isActive && (
                  <span
                    className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full"
                    style={{ background: "var(--accent)" }}
                  />
                )}
              </a>
            );
          })}

        </div>

        {/* Right Controls */}

        <div className="flex items-center gap-3">

          <ThemeToggle />

          <a
            href="/resume/resume.pdf"
            download
            className="hidden items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 sm:flex"
            style={{ background: "var(--accent)" }}
          >
            Resume
            <ArrowUpRight size={16} />
          </a>

          {/* Mobile Menu Button */}

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="grid size-10 place-items-center rounded-xl border xl:hidden"
            style={{
              borderColor: "var(--border)",
              color: "var(--text-primary)",
            }}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>

        </div>
      </nav>

      {/* Mobile Navigation */}

      <div
        id="mobile-navigation"
        className={`absolute left-0 top-full w-full border-b border-[var(--border)] bg-[var(--surface)] shadow-xl transition-all duration-300 xl:hidden ${
          menuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-3 opacity-0 pointer-events-none"
        }`}
      >

        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-5">

          {navigationItems.map((item) => {
            const sectionId = item.href.replace("#", "");
            const isActive = activeSection === sectionId;

            return (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                aria-current={isActive ? "location" : undefined}
                className="rounded-xl px-4 py-3 text-sm font-semibold transition-colors"
                style={{
                  background: isActive
                    ? "var(--surface-secondary)"
                    : "transparent",
                  color: isActive
                    ? "var(--accent)"
                    : "var(--text-primary)",
                }}
              >
                {item.label}
              </a>
            );
          })}

          <a
            href="/resume/resume.pdf"
            download
            onClick={closeMenu}
            className="mt-2 flex items-center justify-center gap-2 rounded-xl px-4 py-3 font-semibold text-white sm:hidden"
            style={{ background: "var(--accent)" }}
          >
            Download Resume
            <ArrowUpRight size={17} />
          </a>

        </div>
      </div>

    </header>
  );
}

export default Navbar;