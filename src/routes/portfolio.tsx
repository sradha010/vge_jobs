import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { X, ArrowUpRight, ChevronRight } from "lucide-react";
import { Layout } from "@/components/site/Layout";
import { ClientLogos } from "@/components/site/ClientLogos";
import p1 from "@/assets/p1.jpg";
import p2 from "@/assets/p2.jpg";
import p3 from "@/assets/p3.jpg";
import p4 from "@/assets/p4.jpg";
import p5 from "@/assets/p5.jpg";
import p6 from "@/assets/p6.jpg";
import p7 from "@/assets/p7.jpg";
import p8 from "@/assets/p8.jpg";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — VGE Jobs" },
      {
        name: "description",
        content:
          "Selected work across design, photography, video, print and digital — from VGE Jobs.",
      },
      { property: "og:title", content: "Portfolio — VGE Jobs" },
      { property: "og:description", content: "Selected work from the studio." },
    ],
  }),
  component: Portfolio,
});

type Cat = "All" | "Design" | "Photography" | "Video" | "Print";

const works: {
  img: string;
  t: string;
  cat: Exclude<Cat, "All">;
  featured?: boolean;
  year: string;
  desc: string;
  tags: string[];
}[] = [
  {
    img: p1,
    t: "Atlas Commerce",
    cat: "Design",
    featured: true,
    year: "2024",
    desc: "End-to-end e-commerce experience for a premium electronics brand. Full design system, checkout flow, and mobile-first architecture.",
    tags: ["UI Design", "Design System", "E-commerce"],
  },
  {
    img: p2,
    t: "Prism Identity",
    cat: "Design",
    year: "2024",
    desc: "Identity system and visual language for a creative studio.",
    tags: ["Branding", "Identity", "Typography"],
  },
  {
    img: p3,
    t: "Lumen App",
    cat: "Design",
    year: "2023",
    desc: "Cross-platform mobile product for wellness rituals.",
    tags: ["Mobile", "UX", "Interaction"],
  },
  {
    img: p4,
    t: "Orbit Analytics",
    cat: "Design",
    year: "2024",
    desc: "Dashboard suite for a B2B data platform.",
    tags: ["Dashboard", "Data Viz", "SaaS"],
  },
  {
    img: p5,
    t: "Neon Portraits",
    cat: "Photography",
    featured: true,
    year: "2023",
    desc: "Editorial portrait series shot in studio — exploring identity and light through long exposures and practical neon.",
    tags: ["Editorial", "Studio", "Portrait"],
  },
  {
    img: p6,
    t: "Sale 24",
    cat: "Print",
    year: "2024",
    desc: "Poster system for a campaign festival.",
    tags: ["Poster", "Print", "Campaign"],
  },
  {
    img: p7,
    t: "Pulse Film",
    cat: "Video",
    featured: true,
    year: "2024",
    desc: "Brand film for a fintech launch — directed and edited in-house.",
    tags: ["Direction", "Edit", "Brand Film"],
  },
  {
    img: p8,
    t: "Geek Landing",
    cat: "Design",
    year: "2023",
    desc: "High-conversion landing for an early-stage SaaS.",
    tags: ["Landing Page", "Conversion", "SaaS"],
  },
];

const CATS: Cat[] = ["All", "Design", "Photography", "Video", "Print"];

function useLockBodyScroll(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [active]);
}

/* ─── Featured Hero Card ─────────────────────────────────────────────────── */
function FeaturedCard({
  work,
  onOpen,
}: {
  work: (typeof works)[0];
  onOpen: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  return (
    <div ref={ref} className="relative col-span-full overflow-hidden rounded-3xl group cursor-pointer" style={{ height: "clamp(320px, 50vw, 560px)" }} onClick={onOpen}>
      {/* Parallax image */}
      <motion.div className="absolute inset-0" style={{ y }}>
        <img src={work.img} alt={work.t} className="w-full h-[115%] object-cover" />
      </motion.div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12">
        <div className="max-w-lg">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.25em] font-medium border border-primary/40 text-primary bg-primary/10">
              Featured
            </span>
            <span className="text-xs text-muted-foreground tracking-widest uppercase">{work.cat}</span>
            <span className="text-xs text-muted-foreground">·</span>
            <span className="text-xs text-muted-foreground">{work.year}</span>
          </div>

          <h3 className="text-4xl md:text-5xl font-display font-semibold tracking-tight mb-3 group-hover:text-gradient-primary transition-all duration-500">
            {work.t}
          </h3>
          <p className="text-muted-foreground leading-relaxed text-sm md:text-base max-w-md mb-6">
            {work.desc}
          </p>

          <div className="flex items-center gap-4">
            <div className="flex gap-2 flex-wrap">
              {work.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 rounded-full text-xs glass text-muted-foreground">
                  {tag}
                </span>
              ))}
            </div>
            <button
              className="ml-auto shrink-0 w-12 h-12 rounded-full glass flex items-center justify-center group-hover:bg-primary/20 group-hover:border-primary/40 transition-all duration-300"
              aria-label={`View ${work.t}`}
            >
              <ArrowUpRight size={18} className="group-hover:text-primary transition-colors" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Grid Card ──────────────────────────────────────────────────────────── */
function WorkCard({
  work,
  index,
  onOpen,
}: {
  work: (typeof works)[0];
  index: number;
  onOpen: () => void;
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12, scale: 0.97 }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group relative rounded-2xl overflow-hidden glass-strong cursor-pointer aspect-[4/3]"
      onClick={onOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e: React.KeyboardEvent<HTMLElement>) => e.key === "Enter" && onOpen()}
      aria-label={`View ${work.t} case study`}
    >
      {/* Image */}
      <img
        src={work.img}
        alt={work.t}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        loading="lazy"
      />

      {/* Base overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent opacity-70" />

      {/* Hover overlay — slides up */}
      <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/60 to-background/10 opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

      {/* Category pill — top */}
      <div className="absolute top-4 left-4">
        <span className="px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.25em] font-medium glass text-primary border-primary/20">
          {work.cat}
        </span>
      </div>

      {/* Arrow — top right, appears on hover */}
      <div className="absolute top-4 right-4 w-9 h-9 rounded-full glass flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
        <ArrowUpRight size={15} className="text-primary" />
      </div>

      {/* Bottom content */}
      <div className="absolute inset-x-0 bottom-0 p-5">
        {/* Tags — hidden by default, revealed on hover */}
        <div className="flex gap-1.5 flex-wrap mb-3 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 delay-[50ms]">
          {work.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="px-2 py-0.5 rounded-full text-[10px] bg-white/8 border border-white/10 text-muted-foreground">
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-end justify-between gap-2">
          <div>
            <p className="text-lg font-display font-semibold leading-tight">{work.t}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{work.year}</p>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/* ─── Detail Modal ───────────────────────────────────────────────────────── */
function WorkModal({
  work,
  onClose,
}: {
  work: (typeof works)[0];
  onClose: () => void;
}) {
  useLockBodyScroll(true);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      className="fixed inset-0 z-[100] bg-background/80 backdrop-blur-2xl flex items-center justify-center p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`${work.t} case study`}
    >
      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.97 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e: React.MouseEvent) => e.stopPropagation()}
        className="relative w-full max-w-3xl glass-strong rounded-3xl overflow-hidden"
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full glass flex items-center justify-center hover:border-primary/40 hover:text-primary transition-all"
          aria-label="Close"
        >
          <X size={16} />
        </button>

        {/* Hero image */}
        <div className="relative overflow-hidden" style={{ maxHeight: "55vh" }}>
          <img src={work.img} alt={work.t} className="w-full object-cover" style={{ maxHeight: "55vh" }} />
          <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.12_0.02_270)] to-transparent" />
        </div>

        {/* Content */}
        <div className="p-7 md:p-10">
          {/* Meta row */}
          <div className="flex items-center gap-3 mb-4 flex-wrap">
            <span className="px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.25em] font-medium border border-primary/30 text-primary bg-primary/10">
              {work.cat}
            </span>
            <span className="text-xs text-muted-foreground">{work.year}</span>
            <span className="flex gap-1.5 ml-auto flex-wrap justify-end">
              {work.tags.map((tag) => (
                <span key={tag} className="px-2.5 py-1 rounded-full text-[10px] glass text-muted-foreground">
                  {tag}
                </span>
              ))}
            </span>
          </div>

          <h3 className="text-3xl md:text-4xl font-display font-semibold tracking-tight mb-3">
            {work.t}
          </h3>
          <p className="text-muted-foreground leading-relaxed">{work.desc}</p>

          {/* CTA */}
          <div className="mt-8 flex items-center gap-3">
            <button className="btn-neon text-sm">
              View Case Study <ChevronRight size={15} />
            </button>
            <button className="btn-ghost text-sm" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── Page ───────────────────────────────────────────────────────────────── */
function Portfolio() {
  const [cat, setCat] = useState<Cat>("All");
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const filtered = cat === "All" ? works : works.filter((w) => w.cat === cat);

  // Separate featured (first featured in current filter) from the rest
  const featuredWork = filtered.find((w) => w.featured);
  const gridWorks = filtered.filter((w) => w !== featuredWork);

  const counts = CATS.reduce<Record<string, number>>((acc, c) => {
    acc[c] = c === "All" ? works.length : works.filter((w) => w.cat === c).length;
    return acc;
  }, {});

  return (
    <Layout>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        {/* Mesh bg */}
        <div className="absolute inset-0 mesh-bg opacity-40 pointer-events-none" />
        <div className="absolute inset-0 grid-bg pointer-events-none" />

        <div className="mx-auto max-w-7xl px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-xs uppercase tracking-[0.35em] text-primary mb-4 font-medium">
              Selected Work
            </p>
            <h1 className="text-5xl md:text-7xl font-display font-semibold tracking-tight leading-[0.95] mb-6">
              Craft over{" "}
              <span className="text-gradient-primary">convention.</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-md leading-relaxed">
              A curated body of work spanning digital products, identity, photography and film.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Filters ──────────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-6 mt-12 mb-10">
        <div className="flex items-center gap-1.5 flex-wrap">
          {CATS.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`relative px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
                cat === c
                  ? "bg-[image:var(--gradient-primary)] text-[oklch(0.08_0.015_270)] glow-cyan"
                  : "glass text-muted-foreground hover:text-foreground hover:border-white/20"
              }`}
              aria-pressed={cat === c}
            >
              {c}
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold transition-colors ${
                  cat === c ? "bg-black/20 text-inherit" : "bg-white/8 text-muted-foreground"
                }`}
              >
                {counts[c]}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* ── Gallery ──────────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-6 pb-32">
        <AnimatePresence mode="wait">
          {filtered.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-32 text-center"
            >
              <p className="text-4xl mb-3">🎨</p>
              <p className="text-muted-foreground">No work in this category yet.</p>
            </motion.div>
          ) : (
            <motion.div key={cat} layout>
              {/* Featured large card */}
              {featuredWork && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="mb-4"
                >
                  <FeaturedCard
                    work={featuredWork}
                    onOpen={() => setOpenIdx(works.indexOf(featuredWork))}
                  />
                </motion.div>
              )}

              {/* Uniform grid — no more broken masonry */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <AnimatePresence mode="popLayout">
                  {gridWorks.map((w, i) => (
                    <WorkCard
                      key={w.t}
                      work={w}
                      index={i}
                      onOpen={() => setOpenIdx(works.indexOf(w))}
                    />
                  ))}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* ── Modal ────────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {openIdx !== null && (
          <WorkModal work={works[openIdx]} onClose={() => setOpenIdx(null)} />
        )}
      </AnimatePresence>

      {/* ── Client logos — contextually appropriate here ──────────────────── */}
      <div className="border-t border-white/5">
        <ClientLogos />
      </div>
    </Layout>
  );
}