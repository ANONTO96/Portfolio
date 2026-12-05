
import { useEffect, useState } from "react";
import {
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";

import { useTheme } from "../hooks/useTheme";
import portfolioIcon from "../assets/icons8-portfolio-48.png";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Education", href: "#education" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);

  const { theme, toggleTheme } = useTheme();

  // Track the currently visible section
  useEffect(() => {
    const sections = navItems
      .map((item) =>
        document.getElementById(item.href.slice(1))
      )
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(
                a.boundingClientRect.top -
                  window.innerHeight * 0.3
              ) -
              Math.abs(
                b.boundingClientRect.top -
                  window.innerHeight * 0.3
              )
          );

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -65% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Navbar appearance changes after scrolling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu using Escape
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () =>
      window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Shared navigation link styling
  const getNavLinkClass = (item, mobile = false) => {
    const isActive =
      activeSection === item.href.slice(1);

    if (mobile) {
      return `
        flex items-center gap-3
        rounded-xl
        px-4 py-3
        text-sm font-semibold
        transition-all duration-300

        ${
          isActive
            ? `
              bg-indigo-50
              text-indigo-600
              dark:bg-indigo-500/15
              dark:text-indigo-300
            `
            : `
              text-slate-600
              hover:bg-indigo-50
              hover:pl-5
              hover:text-indigo-600
              dark:text-slate-300
              dark:hover:bg-indigo-500/10
              dark:hover:text-indigo-300
            `
        }
      `;
    }

    return `
      flex items-center gap-2
      rounded-xl
      px-3.5 py-2
      text-sm font-semibold
      transition-all duration-300

      ${
        isActive
          ? `
            bg-indigo-50
            text-indigo-600
            shadow-sm
            ring-1 ring-indigo-500/10
            dark:bg-indigo-500/15
            dark:text-indigo-300
            dark:ring-indigo-400/10
          `
          : `
            text-slate-600
            hover:bg-indigo-50
            hover:text-indigo-600
            dark:text-slate-300
            dark:hover:bg-indigo-500/10
            dark:hover:text-indigo-300
          `
      }
    `;
  };

  // Theme toggle button styling
  const themeButtonClass = `
    flex h-10 w-10 items-center justify-center
    rounded-xl
    border border-slate-200
    bg-white/70
    text-slate-600
    transition-all duration-300
    hover:-translate-y-0.5
    hover:border-indigo-200
    hover:bg-indigo-50
    hover:text-indigo-600

    dark:border-slate-700/70
    dark:bg-slate-900/70
    dark:text-slate-300
    dark:hover:border-indigo-500/30
    dark:hover:bg-indigo-500/10
    dark:hover:text-indigo-300
  `;

  const handleNavigation = (item) => {
    setIsOpen(false);
    setActiveSection(item.href.slice(1));
  };

  return (
    <nav
      aria-label="Main navigation"
      className={`
        fixed inset-x-0 top-0 z-50
        mx-2 mt-1
        rounded-2xl
        border
        backdrop-blur-xl
        transition-all duration-300
        md:mx-4 lg:mx-8 xl:mx-20

        ${
          isScrolled
            ? `
              border-slate-200/90
              bg-white/90
              shadow-lg shadow-slate-900/5
              dark:border-slate-700/80
              dark:bg-[#0b1220]/95
              dark:shadow-black/20
            `
            : `
              border-slate-200/70
              bg-white/45
              shadow-sm
              dark:border-slate-800/70
              dark:bg-[#0b1220]/80
            `
        }
      `}
    >
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">

          {/* Logo */}
          <a
            href="#home"
            onClick={() => handleNavigation({ href: "#home" })}
            aria-label="Go to home section"
            className="group flex items-center gap-2.5"
          >
            <div
              className="
                flex h-9 w-9 items-center justify-center
                rounded-xl
                border border-indigo-400/20
                bg-indigo-500/10
                shadow-sm
                transition-all duration-300
                group-hover:-translate-y-0.5
                group-hover:border-indigo-400/40
                group-hover:bg-indigo-500/15
              "
            >
              <img
                src={portfolioIcon}
                alt="Portfolio"
                className="h-6 w-6 object-contain"
              />
            </div>

            <span
              className="
                text-xl font-extrabold tracking-tight
                text-slate-800
                transition-colors duration-300
                group-hover:text-indigo-500
                dark:text-white
              "
            >
              Tanjir Ul Islam
            </span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const isActive =
                activeSection === item.href.slice(1);

              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => handleNavigation(item)}
                  className={getNavLinkClass(item)}
                  aria-current={
                    isActive ? "location" : undefined
                  }
                >
                  {item.name}

                  {isActive && (
                    <span
                      className="
                        h-1.5 w-1.5
                        rounded-full
                        bg-indigo-500
                        dark:bg-indigo-400
                      "
                    />
                  )}
                </a>
              );
            })}

            {/* Divider */}
            <div
              className="
                mx-3 h-6 w-px
                bg-slate-300
                dark:bg-slate-700
              "
            />

            {/* Desktop Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              className={themeButtonClass}
            >
              {theme === "dark" ? (
                <Sun
                  size={19}
                  className="text-amber-400"
                />
              ) : (
                <Moon
                  size={19}
                  className="text-slate-600"
                />
              )}
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">

            {/* Mobile Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              className={themeButtonClass}
            >
              {theme === "dark" ? (
                <Sun
                  size={19}
                  className="text-amber-400"
                />
              ) : (
                <Moon
                  size={19}
                  className="text-slate-600"
                />
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label={
                isOpen ? "Close menu" : "Open menu"
              }
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              className={`
                ${themeButtonClass}
                ${
                  isOpen
                    ? `
                      border-indigo-200
                      bg-indigo-50
                      text-indigo-600
                      dark:border-indigo-500/30
                      dark:bg-indigo-500/10
                      dark:text-indigo-300
                    `
                    : ""
                }
              `}
            >
              {isOpen ? (
                <X size={21} />
              ) : (
                <Menu size={21} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        id="mobile-navigation"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`
          overflow-hidden
          border-t
          bg-white/95
          backdrop-blur-xl
          transition-all duration-300 ease-out
          dark:bg-[#0b1220]/95
          lg:hidden

          ${
            isOpen
              ? `
                max-h-112
                translate-y-0
                rounded-b-2xl
                border-slate-200/70
                opacity-100
                dark:border-slate-800/70
              `
              : `
                max-h-0
                -translate-y-2
                border-transparent
                opacity-0
                pointer-events-none
              `
          }
        `}
      >
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
          <div className="space-y-1">
            {navItems.map((item) => {
              const isActive =
                activeSection === item.href.slice(1);

              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => handleNavigation(item)}
                  className={getNavLinkClass(item, true)}
                  aria-current={
                    isActive ? "location" : undefined
                  }
                >
                  <span
                    className={`
                      h-1.5 w-1.5 shrink-0
                      rounded-full
                      transition-colors duration-300
                      ${
                        isActive
                          ? "bg-indigo-500 dark:bg-indigo-400"
                          : "bg-transparent"
                      }
                    `}
                  />

                  {item.name}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
