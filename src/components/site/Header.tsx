import { Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import logo from "../../assets/logo.jpg";
import logoLight from "../../assets/logo_light.jpeg";
import { Menu, X, ArrowRight, ChevronDown } from "lucide-react";

const nav = [
  { to: "/", label: "Home" },
  {
    to: "/services",
    label: "Services",
    dropdown: [
      { to: "/services/design", label: "API 6D Valve Solutions" },
      { to: "/services/engineering", label: "Compressor Services" },
      { to: "/services/consulting", label: "Strategic Sourcing" },
      { to: "/services/inspection-qaqc", label: "Inspection & QA/QC" },
    ],
  },
  {
    label: "Expertise",
    dropdown: [
      { to: "/quality", label: "Quality" },
      { to: "/projects", label: "Projects" },
    ],
  },
  {
    label: "Industries",
    dropdown: [
      { to: "/industries/oil-gas", label: "Oil & Gas" },
      { to: "/industries/manufacturing", label: "Manufacturing" },
      { to: "/industries/energy", label: "Energy" },
    ],
  },
  { to: "/about", label: "About Us" },
  { to: "/culture", label: "Culture" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);
  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") || "light";
    }
    return "light";
  });

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <header className="sticky top-0 z-50 border-b-2 border-[#ff7a00] bg-background/95 backdrop-blur transition-colors duration-300">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-sm">
            <img
              src={theme === "dark" ? logoLight : logo}
              alt="SME Logo"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="leading-tight">
            <div className="font-display text-base font-bold text-foreground">
              SOLIDS & MODELS ENGINEERING
            </div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              PVT. LTD
            </div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {nav.map((n, index) => (
            <div key={index} className="relative group">
              {n.dropdown ? (
                <>
                  <div className="flex items-center gap-1">
                    {n.to ? (
                      <Link
                        to={n.to}
                        className="py-2 text-sm font-medium text-foreground/70 transition-colors hover:text-primary"
                      >
                        {n.label}
                      </Link>
                    ) : (
                      <span className="py-2 text-sm font-medium text-foreground/70">{n.label}</span>
                    )}
                    <ChevronDown className="h-4 w-4 text-foreground/70" />
                  </div>

                  {/* Dropdown Menu */}
                  <div className="absolute left-0 top-full hidden min-w-[240px] rounded-md border border-border bg-background shadow-xl group-hover:block z-50">
                    <div className="flex flex-col py-2">
                      {n.dropdown.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          className="px-4 py-3 text-sm text-foreground/70 transition-colors hover:bg-muted hover:text-primary"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <Link
                  to={n.to!}
                  className="py-2 text-sm font-medium text-foreground/70 transition-colors hover:text-primary"
                  activeProps={{ className: "text-primary" }}
                  activeOptions={{ exact: n.to === "/" }}
                >
                  {n.label}
                </Link>
              )}
            </div>
          ))}
        </nav>

        {/* Desktop Actions (Theme Toggle + Contact Button) */}
        <div className="hidden md:flex items-center gap-5">
          <button
            onClick={toggleTheme}
            className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border border-slate-200 bg-white transition-colors duration-300 focus:outline-none dark:border-[#143444] dark:bg-[#0a222e]"
            aria-label="Toggle theme"
          >
            <span
              className={`${
                theme === "dark"
                  ? "translate-x-[3px] bg-[#ff7a00]"
                  : "translate-x-[22px] bg-[#fff6e0]"
              } inline-flex h-4 w-4 transform items-center justify-center rounded-full shadow-sm transition-transform duration-300`}
            >
              {theme === "dark" ? (
                <svg className="h-2.5 w-2.5 text-white fill-current" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="5" />
                  <path
                    d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                <svg className="h-2.5 w-2.5 text-[#ff9f00] fill-current" viewBox="0 0 24 24">
                  <path d="M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a7 7 0 1 1-7.64-7.64c.44-.06.9-.1 1.36-.1z" />
                </svg>
              )}
            </span>
          </button>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Contact us
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Mobile Actions (Theme Toggle + Menu Toggle) */}
        <div className="flex md:hidden items-center gap-4">
          <button
            onClick={toggleTheme}
            className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border border-slate-200 bg-white transition-colors duration-300 focus:outline-none dark:border-[#143444] dark:bg-[#0a222e]"
            aria-label="Toggle theme"
          >
            <span
              className={`${
                theme === "dark"
                  ? "translate-x-[3px] bg-[#ff7a00]"
                  : "translate-x-[22px] bg-[#fff6e0]"
              } inline-flex h-4 w-4 transform items-center justify-center rounded-full shadow-sm transition-transform duration-300`}
            >
              {theme === "dark" ? (
                <svg className="h-2.5 w-2.5 text-white fill-current" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="5" />
                  <path
                    d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                <svg className="h-2.5 w-2.5 text-[#ff9f00] fill-current" viewBox="0 0 24 24">
                  <path d="M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a7 7 0 1 1-7.64-7.64c.44-.06.9-.1 1.36-.1z" />
                </svg>
              )}
            </span>
          </button>

          <button onClick={() => setOpen(!open)} className="text-foreground" aria-label="Menu">
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {open && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="flex flex-col px-6 py-4 gap-1">
            {nav.map((n, index) => (
              <div key={index}>
                {n.dropdown ? (
                  <>
                    <button
                      onClick={() => setMobileDropdown(mobileDropdown === n.label ? null : n.label)}
                      className="flex w-full items-center justify-between py-3 text-sm font-medium text-foreground/70 hover:text-primary"
                    >
                      {n.label}
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          mobileDropdown === n.label ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {mobileDropdown === n.label && (
                      <div className="ml-4 flex flex-col border-l border-border pl-4">
                        {n.dropdown.map((item) => (
                          <Link
                            key={item.to}
                            to={item.to}
                            onClick={() => setOpen(false)}
                            className="py-2 text-sm text-muted-foreground hover:text-primary"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    to={n.to!}
                    onClick={() => setOpen(false)}
                    className="py-3 text-sm font-medium text-foreground/70 hover:text-primary"
                    activeProps={{ className: "text-primary" }}
                    activeOptions={{ exact: n.to === "/" }}
                  >
                    {n.label}
                  </Link>
                )}
              </div>
            ))}

            {/* Mobile Contact Button */}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex justify-center rounded-sm bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground"
            >
              Contact us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
