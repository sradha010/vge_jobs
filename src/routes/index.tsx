import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ArrowRight, Code2, Palette, Search, Megaphone, Wand2, Smartphone, Users, Rocket, Layers, Sparkles, Play } from "lucide-react";
import { Layout } from "@/components/site/Layout";
import { Counter } from "@/components/site/Counter";
import { ClientLogos } from "@/components/site/ClientLogos";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";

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

const slides = [
  { img: hero1, kicker: "Studio · 01", title: "We craft", accent: "digital futures." },
  { img: hero2, kicker: "Studio · 02", title: "We engineer", accent: "premium products." },
  { img: hero3, kicker: "Studio · 03", title: "We design", accent: "cinematic brands." },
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
  const ref = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      ref={ref}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        setMouse({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
      }}
      className="relative min-h-screen flex items-end overflow-hidden pt-32 pb-20"
    >
      {/* slides */}
      {slides.map((s, idx) => (
        <motion.div
          key={idx}
          className="absolute inset-0"
          initial={false}
          animate={{ opacity: i === idx ? 1 : 0, scale: i === idx ? 1 : 1.05 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <img src={s.img} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/40" />
          <div className="absolute inset-0 mesh-bg opacity-60" />
        </motion.div>
      ))}

      {/* mouse-reactive glow */}
      <div
        className="absolute pointer-events-none w-[500px] h-[500px] rounded-full blur-3xl opacity-40"
        style={{
          background: "radial-gradient(circle, var(--cyan), transparent 70%)",
          left: `calc(50% + ${mouse.x * 80}px)`,
          top: `calc(50% + ${mouse.y * 80}px)`,
          transform: "translate(-50%, -50%)",
          transition: "left 0.5s, top 0.5s",
        }}
      />

      {/* floating UI cards */}
      <FloatingCard className="hidden md:block top-[22%] right-[8%]" delay={0.4}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[image:var(--gradient-primary)] flex items-center justify-center">
            <Sparkles size={16} className="text-background" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Live builds</p>
            <p className="text-sm font-medium">1,200 in motion</p>
          </div>
        </div>
      </FloatingCard>

      <FloatingCard className="hidden md:block bottom-[28%] left-[6%]" delay={0.8}>
        <p className="text-xs text-muted-foreground mb-1">Conversion lift</p>
        <p className="text-2xl font-display font-semibold text-gradient-primary">+247%</p>
      </FloatingCard>

      {/* content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 w-full">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs uppercase tracking-[0.25em] text-muted-foreground mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-primary pulse-glow" />
          {slides[i].kicker}
        </div>

        <h1 className="text-[clamp(3rem,9vw,9rem)] font-display font-semibold tracking-tight leading-[0.9] max-w-6xl">
          <motion.span
            key={`a${i}`}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="block"
          >
            {slides[i].title}
          </motion.span>
          <motion.span
            key={`b${i}`}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="block text-gradient-primary"
          >
            {slides[i].accent}
          </motion.span>
        </h1>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link to="/contact" className="btn-neon">
            Start a project <ArrowUpRight size={16} />
          </Link>
          <Link to="/portfolio" className="btn-ghost">
            View our work <ArrowRight size={16} />
          </Link>

          <div className="ml-auto hidden sm:flex items-center gap-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setI(idx)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === idx ? "w-10 bg-primary" : "w-4 bg-white/20"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FloatingCard({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay }}
      className={`absolute z-10 glass-strong rounded-2xl px-5 py-4 floaty ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* ────────── BENTO ABOUT ────────── */
function BentoAbout() {
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader eyebrow="Why we are the best choice" title={<>A dynamic team of <span className="text-gradient-primary">innovators</span> & marketing experts.</>} />

        <div className="grid grid-cols-1 md:grid-cols-6 gap-4 mt-16">
          <BentoCell className="md:col-span-4 md:row-span-2 p-10 min-h-[380px]">
            <p className="text-xs uppercase tracking-[0.25em] text-primary mb-4">Our story</p>
            <h3 className="text-3xl md:text-4xl font-display font-medium leading-tight">
              Vandanam Global Education Pvt. Ltd — VGE engineers software, IT services and skill training for the modern economy.
            </h3>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Globalization and digital reform have rewritten the skills the workforce needs. We equip ambitious students and businesses with practical, modern, business-ready expertise — from code to communication to ethics.
            </p>
          </BentoCell>

          <BentoCell className="md:col-span-2 p-8" glow>
            <Users className="text-primary mb-4" />
            <p className="text-4xl font-display font-semibold">120+</p>
            <p className="text-sm text-muted-foreground mt-1">In-house specialists</p>
          </BentoCell>

          <BentoCell className="md:col-span-2 p-8">
            <Rocket className="text-secondary mb-4" />
            <p className="text-4xl font-display font-semibold">12 yrs</p>
            <p className="text-sm text-muted-foreground mt-1">Shipping digital products</p>
          </BentoCell>

          <BentoCell className="md:col-span-3 p-8">
            <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-3">The need</p>
            <p className="text-base leading-relaxed">
              Telecom, banking, insurance and finance have all reshaped what executives must know. We bridge knowledge, aptitude and business communication so people and brands stay desirable in their industry.
            </p>
          </BentoCell>

          <BentoCell className="md:col-span-3 p-8 relative overflow-hidden">
            <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-[image:var(--gradient-primary)] blur-3xl opacity-40" />
            <Layers className="text-primary mb-4 relative" />
            <p className="text-base relative">
              Software development, IT-enabled services and soft-skill training delivered under one roof — by experts who actually ship.
            </p>
          </BentoCell>
        </div>
      </div>
    </section>
  );
}

function BentoCell({ children, className = "", glow = false }: { children: React.ReactNode; className?: string; glow?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`glass rounded-3xl ${glow ? "glow-cyan" : ""} ${className}`}
    >
      {children}
    </motion.div>
  );
}

function SectionHeader({ eyebrow, title, center = false }: { eyebrow: string; title: React.ReactNode; center?: boolean }) {
  return (
    <div className={center ? "text-center max-w-3xl mx-auto" : "max-w-3xl"}>
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-6">
        <span className="w-1 h-1 rounded-full bg-primary" /> {eyebrow}
      </div>
      <h2 className="text-4xl md:text-6xl font-display font-semibold tracking-tight leading-[1.05]">{title}</h2>
    </div>
  );
}

/* ────────── ORBIT SERVICES ────────── */
const services = [
  { icon: Palette, label: "Graphic Design" },
  { icon: Code2, label: "Web Development" },
  { icon: Wand2, label: "Software" },
  { icon: Smartphone, label: "UX / UI" },
  { icon: Search, label: "SEO" },
  { icon: Megaphone, label: "Marketing" },
];

function ServicesOrbit() {
  const [active, setActive] = useState(0);
  const Active = services[active].icon;
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader eyebrow="Our services" title={<>User-friendly. <span className="text-gradient-primary">Deeply digital.</span></>} />

        <div className="grid lg:grid-cols-2 gap-16 mt-16 items-center">
          <div>
            <p className="text-muted-foreground leading-relaxed text-lg">
              We at VGE Jobs do Web Design, Development with HTML5, CSS3, WordPress, PHP — plus E-commerce, SEO, SMO, Content Marketing and Software Development. Just name it.
            </p>
            <p className="text-muted-foreground leading-relaxed mt-4">
              Our enthusiastic experts are ready 24×7 to maintain your site and resolve anything that gets in your way. We create the online platform that takes your business higher.
            </p>
            <Link to="/contact" className="btn-neon mt-8">Contact Us <ArrowUpRight size={16} /></Link>
          </div>

          {/* orbit */}
          <div className="relative aspect-square max-w-[520px] mx-auto w-full">
            <div className="absolute inset-0 rounded-full border border-white/5" />
            <div className="absolute inset-[12%] rounded-full border border-white/10" />
            <div className="absolute inset-[26%] rounded-full border border-primary/20" />

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-32 h-32 rounded-full glass-strong glow-cyan flex items-center justify-center">
                <Active size={42} className="text-primary" />
              </div>
            </div>

            {services.map((s, idx) => {
              const angle = (idx / services.length) * Math.PI * 2 - Math.PI / 2;
              const x = 50 + Math.cos(angle) * 42;
              const y = 50 + Math.sin(angle) * 42;
              const Icon = s.icon;
              return (
                <button
                  key={s.label}
                  onMouseEnter={() => setActive(idx)}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 group transition-all duration-500 ${
                    active === idx ? "scale-110" : ""
                  }`}
                  style={{ left: `${x}%`, top: `${y}%` }}
                >
                  <div className={`w-16 h-16 rounded-2xl glass flex items-center justify-center transition-all ${
                    active === idx ? "border-primary/50 glow-cyan" : ""
                  }`}>
                    <Icon size={22} className={active === idx ? "text-primary" : "text-muted-foreground"} />
                  </div>
                  <p className="absolute top-full left-1/2 -translate-x-1/2 mt-2 text-xs whitespace-nowrap text-muted-foreground">
                    {s.label}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ────────── APPROACH (horizontal) ────────── */
const approach = [
  { t: "Agile Delivery", d: "Iterative development with hand-in-hand collaboration between teams as requirements and solutions evolve together." },
  { t: "Consistent Teamwork", d: "Designers, developers, testers, writers and engineers — each an expert in their craft, all working in tight sync." },
  { t: "Cloud-First", d: "We default to a cloud-first approach: the most advantageous model for businesses ready to transform digitally." },
  { t: "Coordinated Delivery", d: "Programming, design, SEO and admin departments operate in coordination for smooth, predictable product delivery." },
  { t: "Modern Coding", d: "Modern HTML5, CSS3 and PHP standards backed by clean architecture and rigorous code review." },
  { t: "Mobile Friendly", d: "Every site we ship is responsive — identical excellence on desktop, laptop, tablet or phone." },
];

function ApproachTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-66%"]);

  return (
    <section ref={ref} className="relative h-[300vh]">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 mb-12">
          <SectionHeader eyebrow="Our approach" title={<>How we work — <span className="text-gradient-primary">agile, by design.</span></>} />
        </div>
        <motion.div style={{ x }} className="flex gap-8 px-6 will-change-transform">
          {approach.map((a, idx) => (
            <div key={a.t} className="shrink-0 w-[85vw] md:w-[40vw] glass rounded-3xl p-10 min-h-[400px] flex flex-col">
              <p className="text-7xl font-display font-semibold text-gradient-primary opacity-90">0{idx + 1}</p>
              <h3 className="mt-auto text-3xl font-display font-medium">{a.t}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">{a.d}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ────────── VIDEO ────────── */
function VideoShowcase() {
  const [playing, setPlaying] = useState(false);
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader center eyebrow="In motion" title={<>Watch the <span className="text-gradient-primary">studio film</span>.</>} />

        <div className="relative mt-16 aspect-video rounded-3xl overflow-hidden glass-strong glow-violet">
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
              <img src={hero2} alt="Studio film cover" className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-70 transition" loading="lazy" />
              <div className="relative w-24 h-24 rounded-full bg-[image:var(--gradient-primary)] flex items-center justify-center glow-cyan group-hover:scale-110 transition-transform">
                <Play size={32} className="text-background ml-1" fill="currentColor" />
              </div>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

/* ────────── METRICS ────────── */
const metrics = [
  { v: 1200, l: "Ongoing Projects" },
  { v: 100, l: "Projects Delivered", s: "+" },
  { v: 500, l: "Web Developments" },
  { v: 30, l: "Countries Served" },
];

function Metrics() {
  return (
    <section className="relative py-32 border-y border-white/5">
      <div className="absolute inset-0 mesh-bg opacity-40 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {metrics.map((m) => (
            <motion.div
              key={m.l}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="text-center lg:text-left"
            >
              <p className="text-[clamp(3rem,8vw,6rem)] font-display font-semibold leading-none tracking-tight text-gradient">
                <Counter value={m.v} suffix={m.s} />
              </p>
              <p className="mt-3 text-sm uppercase tracking-[0.2em] text-muted-foreground">{m.l}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────── PHASES ────────── */
const phases = [
  { t: "Information Gathering", d: "Before anything else, we map your goals, audience and constraints. This becomes the strategy for design and development." },
  { t: "Planning", d: "We translate your requirements into the right design style and information architecture for your audience." },
  { t: "Design", d: "Our designers shape your ideas into wireframes and visuals — refined together with you until approved." },
  { t: "Development", d: "Engineers build the pages with clean code, content, imagery, forms and databases tuned to your needs." },
  { t: "Testing & Delivery", d: "We test every code path, link, form and integration so what ships is flawless and optimised." },
  { t: "Maintenance", d: "We stay after launch — content updates, structural changes, performance care. We don't disappear." },
];

function Phases() {
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-4xl mx-auto mb-20">
          <p className="text-xs uppercase tracking-[0.3em] text-primary mb-5">Phases of execution</p>
          <h2 className="text-4xl md:text-6xl font-display font-semibold leading-tight">
            Six phases that any serious <span className="text-gradient-primary">web company</span> ships through.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {phases.map((p, i) => (
            <motion.div
              key={p.t}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              className="group relative glass rounded-3xl p-8 hover:border-primary/40 transition-colors"
            >
              <div className="flex items-baseline justify-between mb-6">
                <span className="text-5xl font-display font-semibold text-gradient-primary">0{i + 1}</span>
                <div className="w-10 h-10 rounded-full glass flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <ArrowUpRight size={16} className="text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-display font-medium mb-3">{p.t}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
