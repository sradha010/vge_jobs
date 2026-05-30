import { Link, useLocation } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/vge_logo.png";

const links = [
  { to: "/",          label: "Home" },
  { to: "/about",     label: "About Us" },
  { to: "/services",  label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/career",    label: "Career" },
  { to: "/contact",   label: "Contact" },
] as const;

export function Nav() {
  const location = useLocation();
  const currentPath = location.pathname;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const activeLink = useMemo(() => {
    const exact = links.find((l) => l.to === currentPath);
    if (exact) return exact.to;
    return links.find((l) => l.to !== "/" && currentPath.startsWith(l.to))?.to ?? "/";
  }, [currentPath]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 bg-white transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-200 shadow-sm py-4"
          : "border-b border-transparent py-5"
      }`}
    >
      {/* Top blue accent line */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[hsl(196_82%_43%)] to-[hsl(210_80%_40%)]" />

      <div className="mx-auto max-w-7xl px-6">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <img src={logo} alt="VGE Jobs" className="w-9 h-9 object-contain" />
            <span className="font-display font-bold text-lg tracking-tight text-slate-900">
              VGE<span className="text-gradient-primary">Jobs</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden lg:flex items-center gap-0.5">
            {links.map((l) => {
              const isActive = l.to === activeLink;
              return (
                <li key={l.to} className="relative">
                  <Link
                    to={l.to}
                    className={`relative px-4 py-2.5 text-sm font-medium tracking-wide rounded-lg block transition-colors duration-200 ${
                      isActive
                        ? "text-[hsl(196,77%,42%)]"
                        : "text-slate-500 hover:text-slate-900 hover:bg-slate-100"
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    <span className="relative z-10">{l.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-lg bg-[hsl(196_82%_43%/0.08)] border border-[hsl(196_82%_43%/0.2)]"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden sm:inline-flex btn-neon !py-2.5 !px-5 !text-xs"
            >
              Start a project
            </Link>
            <button
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden w-10 h-10 inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 transition-all"
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={open ? "x" : "menu"}
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.15 }}
                >
                  {open ? <X size={18} /> : <Menu size={18} />}
                </motion.div>
              </AnimatePresence>
            </button>
          </div>
        </nav>

        {/* Mobile dropdown */}
        <AnimatePresence>
          {open && (
            <motion.div
              className="lg:hidden mt-2 bg-white border border-slate-200 rounded-2xl p-2 shadow-lg overflow-hidden"
              initial={{ opacity: 0, scale: 0.97, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex flex-col gap-0.5">
                {links.map((l) => {
                  const isActive = l.to === activeLink;
                  return (
                    <Link
                      key={l.to}
                      to={l.to}
                      onClick={() => setOpen(false)}
                      className={`relative block px-4 py-3 rounded-xl text-sm font-medium transition-colors duration-200 ${
                        isActive
                          ? "bg-[hsl(196_82%_43%/0.08)] text-[hsl(196_82%_35%)]"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                      }`}
                    >
                      {l.label}
                    </Link>
                  );
                })}
                <div className="px-2 pt-2 pb-1">
                  <Link
                    to="/contact"
                    onClick={() => setOpen(false)}
                    className="btn-neon w-full justify-center !py-3 !text-sm"
                  >
                    Start a project
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
