import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight, ArrowRight, Code2, Palette, Search, Megaphone,
  Wand2, Smartphone, Users, Rocket, Layers, Play,
  CheckCircle, TrendingUp, Globe, Award,
} from "lucide-react";
import { Layout } from "@/components/site/Layout";
import { Counter } from "@/components/site/Counter";
import { ClientLogos } from "@/components/site/ClientLogos";
import { GlowCard } from "@/components/premium/glow-card";
import { SpotlightSection } from "@/components/premium/spotlight-section";
import hero2 from "@/assets/hero-2.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VGE Jobs — Digital Agency in Ranchi" },
      { name: "description", content: "Award-grade web, brand and software experiences. We engineer immersive digital products for ambitious teams." },
      { property: "og:title", content: "VGE Jobs — Digital Agency in Ranchi" },
      { property: "og:description", content: "Award-grade web, brand and software experiences." },
    ],
  }),
  component: Home,
});

// Full-section diagonal gradient — white left → sky-blue right (no dark navy)
const slides = [
  {
    title: "We craft", accent: "digital futures.",
    grad: "linear-gradient(108deg, #fff 0%, #fff 28%, hsl(196 72% 88%) 44%, hsl(196 82% 62%) 68%, hsl(196 78% 50%) 100%)",
    orb: "hsl(196 90% 80% / 0.5)",
  },
  {
    title: "We engineer", accent: "premium products.",
    grad: "linear-gradient(108deg, #fff 0%, #fff 28%, hsl(200 68% 88%) 44%, hsl(200 80% 60%) 68%, hsl(200 76% 48%) 100%)",
    orb: "hsl(200 90% 78% / 0.5)",
  },
  {
    title: "We design", accent: "cinematic brands.",
    grad: "linear-gradient(108deg, #fff 0%, #fff 28%, hsl(192 72% 88%) 44%, hsl(192 84% 62%) 68%, hsl(192 78% 50%) 100%)",
    orb: "hsl(192 90% 80% / 0.5)",
  },
];

function Home() {
  return (
    <Layout>
      <Hero />
      <BentoAbout />
      <ServicesOrbit />
      <ApproachTimeline />
      <VideoShowcase />
      <Metrics />
      <Phases />
      <ClientLogos />
    </Layout>
  );
}

/* ────────── HERO ────────── */
function Hero() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative min-h-screen flex items-end overflow-hidden pt-32 pb-6">
      {/* Single full-section diagonal gradient — white left → brand-blue right, zero seam */}
      {slides.map((s, idx) => (
        <motion.div
          key={idx}
          className="absolute inset-0"
          initial={false}
          animate={{ opacity: i === idx ? 1 : 0 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          style={{ background: s.grad }}
        />
      ))}

      {/* Dot-grid texture — only visible over the blue zone */}
      <div className="absolute inset-0 dot-grid-bg opacity-[0.07] pointer-events-none" />

      {/* Glow orb — slides in blue zone, fades with slide */}
      <motion.div
        key={`orb-${i}`}
        className="absolute top-[10%] right-[6%] w-[440px] h-[440px] rounded-full pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6 }}
        style={{ background: `radial-gradient(circle, ${slides[i].orb} 0%, transparent 62%)` }}
      />
      <div
        className="absolute bottom-[14%] right-[28%] w-64 h-64 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, hsl(196 80% 72% / 0.28) 0%, transparent 65%)" }}
      />

      {/* Floating geometric rings — positioned in the blue right-half zone */}
      <div className="absolute top-[17%] right-[14%] w-36 h-36 rounded-3xl border border-white/12 rotate-12 animate-spin-slower pointer-events-none" />
      <div className="absolute top-[54%] right-[7%]  w-22 h-22 rounded-full  border border-white/10 pointer-events-none" />
      <div className="absolute bottom-[22%] right-[22%] w-16 h-16 rounded-2xl border border-white/8 -rotate-6 pointer-events-none" />

      {/* Brand accent line */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[hsl(196_82%_43%)] to-transparent opacity-70 pointer-events-none" />

      {/* Hero content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 w-full">
        {/* Headline */}
        <h1 className="text-[clamp(3rem,9vw,9rem)] font-display font-bold tracking-tight leading-[0.88] max-w-6xl text-slate-900">
          <motion.span
            key={`a${i}`}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="block"
          >
            {slides[i].title}
          </motion.span>
          <motion.span
            key={`b${i}`}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="block text-gradient-primary"
          >
            {slides[i].accent}
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.32 }}
          className="mt-6 text-slate-600 text-lg max-w-xl leading-relaxed"
        >
          Award-grade web, brand and software experiences built for ambitious teams.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.42 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Link to="/contact" className="btn-neon">
            Start a project <ArrowUpRight size={16} />
          </Link>
          <Link to="/portfolio" className="btn-ghost">
            View our work <ArrowRight size={16} />
          </Link>

          {/* Slide dots */}
          <div className="ml-auto hidden sm:flex items-center gap-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setI(idx)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === idx
                    ? "w-8 bg-[hsl(196_82%_43%)]"
                    : "w-4 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* Quick stat row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-14 flex flex-wrap gap-6 pt-8 border-t border-slate-200"
        >
          {[
            { v: "1,200+", l: "Projects in motion" },
            { v: "30+",    l: "Countries served" },
            { v: "12 yrs", l: "Of digital delivery" },
          ].map((s) => (
            <div key={s.l} className="flex items-baseline gap-2">
              <span className="text-2xl font-display font-bold text-[hsl(196_82%_38%)]">{s.v}</span>
              <span className="text-xs text-slate-500 uppercase tracking-wider">{s.l}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ────────── BENTO ABOUT ────────── */
function BentoAbout() {
  return (
    <section className="relative py-28 bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Why we are the best choice"
          title={<>A dynamic team of <span className="text-gradient-primary">innovators</span> & marketing experts.</>}
        />

        <div className="grid grid-cols-1 md:grid-cols-6 gap-4 mt-16">
          {/* Main featured cell */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-4 md:row-span-2 bg-white border border-slate-200 rounded-3xl p-10 min-h-[360px] flex flex-col shadow-sm hover:shadow-md hover:border-[hsl(196_82%_43%/0.35)] transition-all duration-300"
          >
            <p className="text-xs uppercase tracking-[0.25em] text-[hsl(196_82%_38%)] mb-4 font-medium">Our story</p>
            <h3 className="text-2xl md:text-3xl font-display font-semibold leading-tight text-slate-900">
              Vandanam Global Education Pvt. Ltd — VGE engineers software, IT services and skill training for the modern economy.
            </h3>
            <p className="mt-5 text-slate-600 leading-relaxed flex-1">
              Globalization and digital reform have rewritten the skills the workforce needs. We equip ambitious students and businesses with practical, modern, business-ready expertise — from code to communication to ethics.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((n) => (
                  <div key={n} className="w-8 h-8 rounded-full border-2 border-white bg-gradient-to-br from-[hsl(196_82%_65%)] to-[hsl(220_70%_60%)]" />
                ))}
              </div>
              <p className="text-xs text-slate-500">120+ specialists trusted worldwide</p>
            </div>
          </motion.div>

          <BentoCell className="md:col-span-2 p-8" accent delay={0.1}>
            <Users size={22} className="text-[hsl(196_82%_43%)] mb-4" />
            <p className="text-5xl font-display font-bold text-slate-900 stat-number">120+</p>
            <p className="text-sm text-slate-500 mt-2">In-house specialists</p>
          </BentoCell>

          <BentoCell className="md:col-span-2 p-8" delay={0.2}>
            <Rocket size={22} className="text-[hsl(196_82%_43%)] mb-4" />
            <p className="text-5xl font-display font-bold text-slate-900 stat-number">12 yrs</p>
            <p className="text-sm text-slate-500 mt-2">Shipping digital products</p>
          </BentoCell>

          <BentoCell className="md:col-span-3 p-8" delay={0.15}>
            <p className="text-[10px] uppercase tracking-[0.3em] text-slate-400 mb-4">The need</p>
            <p className="text-base leading-relaxed text-slate-600">
              Telecom, banking, insurance and finance have all reshaped what executives must know. We bridge knowledge, aptitude and business communication so people and brands stay desirable.
            </p>
          </BentoCell>

          <BentoCell className="md:col-span-3 p-8 relative overflow-hidden" delay={0.25}>
            <div className="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-[hsl(196_82%_43%/0.08)] pointer-events-none" />
            <Layers size={22} className="text-[hsl(196_82%_43%)] mb-4 relative" />
            <p className="text-base relative leading-relaxed text-slate-600">
              Software development, IT-enabled services and soft-skill training — all under one roof, by experts who ship.
            </p>
          </BentoCell>
        </div>
      </div>
    </section>
  );
}

function BentoCell({
  children,
  className = "",
  accent = false,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  accent?: boolean;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`bg-white border rounded-3xl transition-all duration-300 hover:shadow-md ${
        accent
          ? "border-[hsl(196_82%_43%/0.3)] bg-[hsl(196_82%_43%/0.03)] hover:border-[hsl(196_82%_43%/0.5)]"
          : "border-slate-200 hover:border-[hsl(196_82%_43%/0.35)]"
      } ${className}`}
    >
      {children}
    </motion.div>
  );
}

function SectionHeader({
  eyebrow,
  title,
  center = false,
  subtitle,
}: {
  eyebrow: string;
  title: React.ReactNode;
  center?: boolean;
  subtitle?: string;
}) {
  return (
    <div className={center ? "text-center max-w-3xl mx-auto" : "max-w-3xl"}>
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[hsl(196_82%_43%/0.08)] border border-[hsl(196_82%_43%/0.2)] text-[10px] uppercase tracking-[0.3em] text-[hsl(196_82%_38%)] mb-6 font-medium">
        <span className="w-1 h-1 rounded-full bg-[hsl(196_82%_43%)]" /> {eyebrow}
      </div>
      <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight leading-[1.06] text-slate-900">
        {title}
      </h2>
      {subtitle && <p className="mt-5 text-slate-600 text-lg leading-relaxed">{subtitle}</p>}
    </div>
  );
}

/* ────────── ORBIT SERVICES ────────── */
const services = [
  { icon: Palette,     label: "Graphic Design",    bg: "bg-pink-50",    border: "border-pink-200",    text: "text-pink-600" },
  { icon: Code2,       label: "Web Development",   bg: "bg-sky-50",     border: "border-sky-200",     text: "text-sky-600" },
  { icon: Wand2,       label: "Software",          bg: "bg-violet-50",  border: "border-violet-200",  text: "text-violet-600" },
  { icon: Smartphone,  label: "UX / UI",           bg: "bg-orange-50",  border: "border-orange-200",  text: "text-orange-600" },
  { icon: Search,      label: "SEO",               bg: "bg-emerald-50", border: "border-emerald-200", text: "text-emerald-600" },
  { icon: Megaphone,   label: "Marketing",         bg: "bg-indigo-50",  border: "border-indigo-200",  text: "text-indigo-600" },
];

function ServicesOrbit() {
  const [active, setActive] = useState(0);
  const Active = services[active].icon;

  return (
    <SpotlightSection className="relative py-28 section-tint">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Our services"
          title={<>User-friendly. <span className="text-gradient-primary">Deeply digital.</span></>}
        />

        <div className="grid lg:grid-cols-2 gap-16 mt-14 items-center">
          <div>
            <p className="text-slate-600 leading-relaxed text-lg">
              We do Web Design, Development with HTML5, CSS3, WordPress, PHP — plus E-commerce, SEO, SMO, Content Marketing and Software Development.
            </p>
            <p className="text-slate-500 leading-relaxed mt-4">
              Our enthusiastic experts are ready 24×7 to maintain your site and resolve anything that gets in your way.
            </p>

            <div className="flex flex-wrap gap-2 mt-8">
              {services.map((s, idx) => {
                const Icon = s.icon;
                const isActive = active === idx;
                return (
                  <button
                    key={s.label}
                    onMouseEnter={() => setActive(idx)}
                    onClick={() => setActive(idx)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-all duration-300 border ${
                      isActive
                        ? "bg-[hsl(196_82%_43%)] text-white border-[hsl(196_82%_43%)] shadow-md scale-105"
                        : "bg-white text-slate-600 border-slate-200 hover:border-[hsl(196_82%_43%/0.4)] hover:text-[hsl(196_82%_38%)]"
                    }`}
                  >
                    <Icon size={12} /> {s.label}
                  </button>
                );
              })}
            </div>

            <Link to="/contact" className="btn-neon mt-8 inline-flex">
              Contact Us <ArrowUpRight size={16} />
            </Link>
          </div>

          {/* Orbit */}
          <div className="relative aspect-square max-w-[480px] mx-auto w-full">
            <div className="absolute inset-0 rounded-full border border-slate-200" />
            <div className="absolute inset-[11%] rounded-full border border-slate-200" />
            <div className="absolute inset-[25%] rounded-full border border-[hsl(196_82%_43%/0.3)]" />
            <div className="absolute inset-[25%] rounded-full border border-[hsl(196_82%_43%/0.15)] animate-spin-slower" />

            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                key={active}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="w-28 h-28 rounded-full bg-white border border-[hsl(196_82%_43%/0.3)] shadow-lg flex items-center justify-center"
              >
                <div className={`w-20 h-20 rounded-full ${services[active].bg} ${services[active].border} border flex items-center justify-center`}>
                  <Active size={36} className={services[active].text} />
                </div>
              </motion.div>
            </div>

            {services.map((s, idx) => {
              const angle = (idx / services.length) * Math.PI * 2 - Math.PI / 2;
              const x = 50 + Math.cos(angle) * 42;
              const y = 50 + Math.sin(angle) * 42;
              const Icon = s.icon;
              const isActive = active === idx;
              return (
                <button
                  key={s.label}
                  onMouseEnter={() => setActive(idx)}
                  onClick={() => setActive(idx)}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${isActive ? "scale-110 z-10" : "scale-100"}`}
                  style={{ left: `${x}%`, top: `${y}%` }}
                >
                  <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center transition-all duration-300 ${
                    isActive ? `${s.bg} ${s.border} shadow-md` : "bg-white border-slate-200 hover:border-slate-300 shadow-sm"
                  }`}>
                    <Icon size={20} className={isActive ? s.text : "text-slate-400"} />
                  </div>
                  <p className="absolute top-full left-1/2 -translate-x-1/2 mt-1.5 text-[9px] whitespace-nowrap text-slate-500 font-medium">
                    {s.label}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </SpotlightSection>
  );
}

/* ────────── APPROACH (horizontal scroll) ────────── */
const approach = [
  { t: "Agile Delivery",      d: "Iterative development with collaboration between teams as requirements and solutions evolve together.", icon: Rocket },
  { t: "Consistent Teamwork", d: "Designers, developers, testers, writers and engineers — each an expert, working in tight sync.",       icon: Users },
  { t: "Cloud-First",         d: "We default to cloud-first: the most advantageous model for businesses ready to transform digitally.",  icon: Globe },
  { t: "Coordinated Delivery",d: "Programming, design, SEO and admin departments coordinate for smooth, predictable delivery.",          icon: CheckCircle },
  { t: "Modern Coding",       d: "Modern HTML5, CSS3 and PHP standards backed by clean architecture and rigorous code review.",          icon: Code2 },
  { t: "Mobile Friendly",     d: "Every site we ship is responsive — identical excellence on desktop, laptop, tablet or phone.",         icon: Smartphone },
];

function ApproachTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-66%"]);

  return (
    <section ref={ref} className="relative h-[300vh]">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden bg-white">
        <div className="mx-auto max-w-7xl px-6 mb-12">
          <SectionHeader
            eyebrow="Our approach"
            title={<>How we work — <span className="text-gradient-primary">agile, by design.</span></>}
          />
        </div>
        <motion.div style={{ x }} className="flex gap-5 px-6 will-change-transform">
          {approach.map((a, idx) => {
            const Icon = a.icon;
            return (
              <div
                key={a.t}
                className="shrink-0 w-[85vw] md:w-[40vw] bg-white border border-slate-200 rounded-3xl p-10 min-h-[400px] flex flex-col shadow-sm hover:shadow-md hover:border-[hsl(196_82%_43%/0.35)] transition-all duration-400"
              >
                <div className="flex items-start justify-between mb-6">
                  <p className="text-6xl font-display font-bold text-gradient-primary leading-none">0{idx + 1}</p>
                  <div className="w-11 h-11 rounded-2xl bg-[hsl(196_82%_43%/0.08)] border border-[hsl(196_82%_43%/0.2)] flex items-center justify-center">
                    <Icon size={18} className="text-[hsl(196_82%_43%)]" />
                  </div>
                </div>
                <h3 className="mt-auto text-2xl md:text-3xl font-display font-semibold text-slate-900">{a.t}</h3>
                <p className="mt-3 text-slate-600 leading-relaxed">{a.d}</p>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

/* ────────── VIDEO ────────── */
function VideoShowcase() {
  const [playing, setPlaying] = useState(false);
  return (
    <section className="relative py-28 section-tint">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader center eyebrow="In motion" title={<>Watch the <span className="text-gradient-primary">studio film.</span></>} />
        <div className="relative mt-14 aspect-video rounded-3xl overflow-hidden bg-slate-100 border border-slate-200 shadow-lg">
          {playing ? (
            <iframe
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
              title="Studio film"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          ) : (
            <button
              onClick={() => setPlaying(true)}
              className="absolute inset-0 group flex items-center justify-center"
            >
              <img
                src={hero2}
                alt="Studio film cover"
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-75 transition-opacity duration-400"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.96 }}
                className="relative w-20 h-20 rounded-full bg-white shadow-xl flex items-center justify-center"
              >
                <Play size={28} className="text-[hsl(196_82%_43%)] ml-1" fill="currentColor" />
              </motion.div>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

/* ────────── METRICS ────────── */
const metrics = [
  { v: 1200, l: "Ongoing Projects",   icon: TrendingUp, suffix: "" },
  { v: 100,  l: "Projects Delivered", icon: Award,      suffix: "+" },
  { v: 500,  l: "Web Developments",   icon: Code2,      suffix: "" },
  { v: 30,   l: "Countries Served",   icon: Globe,      suffix: "+" },
];

function Metrics() {
  return (
    <section className="relative py-28">
      {/* Blue accent section */}
      <div className="absolute inset-0 bg-gradient-to-br from-[hsl(196_82%_43%)] to-[hsl(210_80%_35%)]" />
      <div className="absolute inset-0 dot-grid-bg opacity-10" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {metrics.map((m, i) => {
            const Icon = m.icon;
            return (
              <motion.div
                key={m.l}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.09 }}
                className="bg-white/10 border border-white/20 rounded-3xl p-7 md:p-8 text-white backdrop-blur-sm"
              >
                <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center mb-5">
                  <Icon size={18} className="text-white" />
                </div>
                <p className="text-[clamp(2.2rem,6vw,4rem)] font-display font-bold leading-none stat-number">
                  <Counter value={m.v} suffix={m.suffix} />
                </p>
                <p className="mt-3 text-xs uppercase tracking-[0.2em] text-white/70">{m.l}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ────────── PHASES ────────── */
const phases = [
  { t: "Information Gathering", d: "Before anything else, we map your goals, audience and constraints. This becomes the strategy for design and development." },
  { t: "Planning",              d: "We translate your requirements into the right design style and information architecture for your audience." },
  { t: "Design",                d: "Our designers shape your ideas into wireframes and visuals — refined together with you until approved." },
  { t: "Development",           d: "Engineers build the pages with clean code, content, imagery, forms and databases tuned to your needs." },
  { t: "Testing & Delivery",    d: "We test every code path, link, form and integration so what ships is flawless and optimised." },
  { t: "Maintenance",           d: "We stay after launch — content updates, structural changes, performance care. We don't disappear." },
];

function Phases() {
  return (
    <section className="relative py-28 bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[hsl(196_82%_43%/0.08)] border border-[hsl(196_82%_43%/0.2)] text-[10px] uppercase tracking-[0.3em] text-[hsl(196_82%_38%)] mb-6 font-medium">
            <span className="w-1 h-1 rounded-full bg-[hsl(196_82%_43%)]" /> Phases of execution
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold leading-tight text-slate-900">
            Six phases that any serious{" "}
            <span className="text-gradient-primary">web company</span> ships through.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {phases.map((p, i) => (
            <motion.div
              key={p.t}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.09 }}
            >
              <GlowCard
                className="p-8 h-full group gradient-border-card bg-white border border-slate-200 rounded-3xl hover:border-[hsl(196_82%_43%/0.4)] transition-all"
                glowColor="hsl(196 82% 43%)"
                glowSize={200}
              >
                <div className="flex items-start justify-between mb-6">
                  <span className="text-5xl font-display font-bold text-gradient-primary leading-none">
                    0{i + 1}
                  </span>
                  <div className="w-9 h-9 rounded-full bg-[hsl(196_82%_43%/0.08)] border border-[hsl(196_82%_43%/0.2)] flex items-center justify-center group-hover:bg-[hsl(196_82%_43%)] transition-all duration-300">
                    <ArrowUpRight size={14} className="text-[hsl(196_82%_43%)] group-hover:text-white transition-colors" />
                  </div>
                </div>
                <h3 className="text-lg font-display font-semibold mb-3 text-slate-900 group-hover:text-[hsl(196_82%_38%)] transition-colors">
                  {p.t}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">{p.d}</p>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
