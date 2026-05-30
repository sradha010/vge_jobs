import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";

const navLinks = [
  { to: "/",          label: "Home" },
  { to: "/about",     label: "About" },
  { to: "/services",  label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/career",    label: "Career" },
  { to: "/contact",   label: "Contact" },
];

export function Footer() {
  return (
    <footer className="relative mt-0 bg-gradient-to-br from-[hsl(196_82%_38%)] to-[hsl(210_80%_30%)] text-white overflow-hidden">
      {/* Subtle dot grid */}
      <div className="absolute inset-0 dot-grid-bg opacity-10 pointer-events-none" />

      {/* Decorative top wave / divider */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-white/20" />

      <div className="relative mx-auto max-w-7xl px-6 pt-20 pb-10">
        {/* Main CTA row */}
        <div className="grid md:grid-cols-12 gap-10 mb-16 pb-16 border-b border-white/15">
          <div className="md:col-span-5">
            <motion.h2
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight leading-[0.95] text-white"
            >
              Let's build the{" "}
              <span className="text-white/80">future</span>{" "}
              together.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mt-5 text-white/70 leading-relaxed"
            >
              Ready to start your next digital project? We'd love to hear from you.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[hsl(196_82%_38%)] font-semibold text-sm transition-all hover:bg-white/90 hover:scale-[1.02] hover:shadow-lg"
              >
                Start a project <ArrowUpRight size={16} />
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-white/30 text-white font-semibold text-sm transition-all hover:border-white/70 hover:scale-[1.02]"
              >
                View work
              </Link>
            </motion.div>
          </div>

          <div className="md:col-span-3">
            <p className="text-[10px] uppercase tracking-[0.25em] text-white/50 mb-5 font-medium">Navigate</p>
            <ul className="space-y-3 text-sm">
              {navLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-white/70 hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-3 h-px bg-white/30 group-hover:bg-white group-hover:w-5 transition-all duration-300" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[10px] uppercase tracking-[0.25em] text-white/50 mb-5 font-medium">Reach us</p>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3 text-white/70">
                <MapPin size={15} className="text-white/60 mt-0.5 shrink-0" />
                North Market, Upper Bazar, Ranchi, Jharkhand — 834001
              </li>
              <li>
                <a href="tel:06512203766" className="flex gap-3 text-white/70 hover:text-white transition-colors">
                  <Phone size={15} className="text-white/60 mt-0.5 shrink-0" /> 0651 220 3766
                </a>
              </li>
              <li>
                <a href="mailto:info@vgejobs.com" className="flex gap-3 text-white/70 hover:text-white transition-colors">
                  <Mail size={15} className="text-white/60 mt-0.5 shrink-0" /> info@vgejobs.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-white/40">
          <p>© {new Date().getFullYear()} VGE Jobs — Vandanam Global Education Pvt. Ltd.</p>
          <p className="font-mono tracking-wider">Built with precision · Delivered with care</p>
        </div>
      </div>
    </footer>
  );
}
