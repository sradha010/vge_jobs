import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-white/5">
      <div className="absolute inset-0 mesh-bg opacity-40 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-6 pt-24 pb-12">
        <div className="grid md:grid-cols-12 gap-12 mb-20">
          <div className="md:col-span-5">
            <h2 className="text-5xl md:text-6xl font-display font-semibold tracking-tight leading-[0.95]">
              Let's build the <span className="text-gradient-primary">future</span> together.
            </h2>
            <Link to="/contact" className="btn-neon mt-8">
              Start a project <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-5">Navigate</p>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-primary transition-colors">About</Link></li>
              <li><Link to="/services" className="hover:text-primary transition-colors">Services</Link></li>
              <li><Link to="/portfolio" className="hover:text-primary transition-colors">Portfolio</Link></li>
              <li><Link to="/career" className="hover:text-primary transition-colors">Career</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-5">Reach us</p>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3"><MapPin size={16} className="text-primary mt-0.5 shrink-0" /> North Market, Upper Bazar, Ranchi, Jharkhand — 834001</li>
              <li className="flex gap-3"><Phone size={16} className="text-primary mt-0.5 shrink-0" /> 0651 220 3766</li>
              <li className="flex gap-3"><Mail size={16} className="text-primary mt-0.5 shrink-0" /> info@vgejobs.com</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-8 border-t border-white/5 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} VGE Jobs — Vandanam Global Education Pvt. Ltd.</p>
          <p className="font-mono tracking-wider">Crafted with motion · Built for the web</p>
        </div>
      </div>
    </footer>
  );
}
