import { Link, useLocation } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/vge_logo.png";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/career", label: "Career" },
  { to: "/contact", label: "Contact" },
] as const;

export function Nav() {
  const location = useLocation();
  const currentPath = location.pathname;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Dynamic active route matcher
  const activeLink = useMemo(() => {
    const exactMatch = links.find((link) => link.to === currentPath);
    if (exactMatch) return exactMatch.to;
    return (
      links.find((link) => link.to !== "/" && currentPath.startsWith(link.to))?.to ?? "/"
    );
  }, [currentPath]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6">
        <nav
          className={`flex items-center justify-between rounded-full px-6 py-3 transition-all duration-500 ${
            scrolled ? "glass-strong" : "glass"
          }`}
        >
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <img src={logo} alt="VGE Jobs" className="w-8 h-8 object-contain" />
            <span className="font-display font-bold text-lg tracking-tight">
              VGE<span className="text-gradient-primary">Jobs</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-1 relative">
            {links.map((l) => {
              const isActive = l.to === activeLink;
              return (
                <li key={l.to} className="relative group/nav-item">
                  <Link
                    to={l.to}
                    className={`relative px-4 py-2.5 text-sm font-medium tracking-wide transition-colors duration-300 rounded-full block ${
                      isActive ? "text-white" : "text-muted-foreground hover:text-white"
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    <span className="relative z-10">{l.label}</span>

                    {/* Shared Active Sliding Indicator */}
                    {isActive && (
                      <>
                        {/* Premium Glass Capsule Pill Background */}
                        <motion.div
                          layoutId="desktop-nav-pill"
                          className="absolute inset-0 rounded-full bg-white/[0.08] border border-white/[0.05] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),0_8px_20px_rgba(0,0,0,0.3)]"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                        {/* High-end Glowing Bottom Accent Line */}
                        <motion.div
                          layoutId="desktop-nav-border"
                          className="absolute bottom-1.5 inset-x-4 h-[2px] rounded-full bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 shadow-[0_0_12px_rgba(56,189,248,0.6)]"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      </>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden sm:inline-flex btn-neon !py-2.5 !px-5 !text-xs"
            >
              Start a project
            </Link>
            <button
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden w-10 h-10 inline-flex items-center justify-center rounded-full glass transition-all duration-300 hover:scale-105 active:scale-95"
              aria-label="Menu"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              className="lg:hidden mt-3 glass-strong rounded-3xl p-2 border border-white/[0.05] shadow-2xl overflow-hidden"
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex flex-col gap-1">
                {links.map((l) => {
                  const isActive = l.to === activeLink;
                  return (
                    <Link
                      key={l.to}
                      to={l.to}
                      onClick={() => setOpen(false)}
                      className={`relative block px-4 py-3 rounded-2xl text-sm font-medium transition-colors duration-200 ${
                        isActive ? "text-white" : "text-muted-foreground"
                      }`}
                    >
                      <span className="relative z-10">{l.label}</span>
                      
                      {/* Mobile Active Sliding Indicator */}
                      {isActive && (
                        <motion.div
                          layoutId="mobile-nav-pill"
                          className="absolute inset-0 rounded-2xl bg-white/[0.08] border border-white/[0.05]"
                          transition={{ type: "spring", stiffness: 300, damping: 28 }}
                        />
                      )}
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}