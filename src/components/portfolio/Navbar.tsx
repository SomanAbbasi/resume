import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { Link, useLocation } from "react-router-dom";
import { navLinks, personalInfo } from "@/lib/data";
import { profileImageAlt } from "@/lib/seo";

const Navbar = () => {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme !== "light";
  const location = useLocation();
  const profileSrc =
    resolvedTheme === "light"
      ? personalInfo.profileImageLight
      : personalInfo.profileImageDark;
  const [imageLoadFailed, setImageLoadFailed] = useState(false);

  const initials = personalInfo.name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0] ?? "")
    .join("")
    .slice(0, 2)
    .toUpperCase();

  useEffect(() => {
    setImageLoadFailed(false);
  }, [profileSrc]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const current = `${location.pathname}${location.hash}`;
    setActive(current === "/" ? "/" : current);
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <motion.nav
      initial={false}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,padding,border-color] duration-300 border-b ${
        scrolled || mobileOpen
          ? "bg-background/90 backdrop-blur-lg border-border py-2 sm:py-3"
          : "border-transparent py-3 sm:py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border">
            {!imageLoadFailed ? (
              <img
                src={profileSrc}
                alt={profileImageAlt}
                className="h-full w-full object-cover object-[50%_28%]"
                loading="eager"
                onError={() => setImageLoadFailed(true)}
              />
            ) : (
              <span className="text-sm font-bold gradient-text">{initials}</span>
            )}
          </span>
          <span className="hidden sm:block">
            <span className="block text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
              {personalInfo.name}
            </span>
            <span className="block text-xs text-muted-foreground max-w-[11rem] truncate">
              {personalInfo.title}
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-2">
          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`text-sm font-medium transition-colors duration-200 ${
                  active === link.href
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
                {active === link.href && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="h-0.5 mt-1 rounded-full"
                    style={{ background: "var(--gradient-primary)" }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Theme toggle */}
          <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className="glass-card w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center glow-hover text-muted-foreground hover:text-foreground transition-colors"
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Light mode" : "Dark mode"}
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="md:hidden -mr-2 flex h-11 w-11 items-center justify-center rounded-lg text-foreground hover:bg-secondary transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            id="mobile-menu"
            className="md:hidden overflow-hidden"
          >
            <div className="max-w-6xl mx-auto flex flex-col gap-1 px-4 sm:px-6 pt-2 pb-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`text-base font-medium py-3 px-3 rounded-md hover:text-foreground hover:bg-secondary transition-colors ${
                    active === link.href ? "text-foreground bg-secondary/60" : "text-muted-foreground"
                  }`}

                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
