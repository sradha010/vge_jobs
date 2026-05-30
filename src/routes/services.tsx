import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowUpRight, Monitor, Code2, Search, Share2, Megaphone, Palette,
  Shield, Sparkles, Zap, Award, Users, Briefcase, CheckCircle2,
} from "lucide-react";
import { Layout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import { ClientLogos } from "@/components/site/ClientLogos";
import { GlowCard } from "@/components/premium/glow-card";
import { SpotlightSection } from "@/components/premium/spotlight-section";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — VGE Jobs" },
      { name: "description", content: "Web development, SEO, social media, digital marketing, graphic design and responsive websites — built premium, end-to-end." },
      { property: "og:title", content: "Services — VGE Jobs" },
      { property: "og:description", content: "End-to-end digital services with cinematic craft." },
    ],
  }),
  component: Services,
});

const services = [
  {
    icon: Monitor,
    t: "Responsive Design",
    d: "Responsive web design is a framework that hides, shrinks, moves and adjusts content based on the device. A responsive website makes sure your site is easily viewed on any device and maximises every visitor's experience.",
    gradient: "from-cyan-500/30 to-blue-500/30",
    iconBorder: "border-cyan-300/60",
    iconText: "text-cyan-600",
    border: "group-hover:border-cyan-400/50",
    topBar: "from-cyan-400 to-blue-500",
    glow: "hsl(196 82% 43%)",
  },
  {
    icon: Code2,
    t: "Web Development",
    d: "Our capable and experienced web developers help you build a robust website and subsequent web pages for your business. We ensure your site is, in equal parts, informative and visually appealing.",
    gradient: "from-violet-500/25 to-purple-500/25",
    iconBorder: "border-violet-300/60",
    iconText: "text-violet-600",
    border: "group-hover:border-violet-400/50",
    topBar: "from-violet-400 to-purple-500",
    glow: "hsl(270 60% 55%)",
  },
  {
    icon: Search,
    t: "SEO Services",
    d: "Our SEO experts deliver every relevant on-page and off-page service that helps your website rank high on the SERPs. You'll get organic results that improve your presence on the internet.",
    gradient: "from-emerald-500/25 to-green-500/25",
    iconBorder: "border-emerald-300/60",
    iconText: "text-emerald-600",
    border: "group-hover:border-emerald-400/50",
    topBar: "from-emerald-400 to-green-500",
    glow: "hsl(150 60% 40%)",
  },
  {
    icon: Share2,
    t: "Social Media",
    d: "Every business needs a strong social media presence today. Our social experts help you set up accounts across all suitable platforms and elevate your overall social image.",
    gradient: "from-pink-500/25 to-rose-500/25",
    iconBorder: "border-pink-300/60",
    iconText: "text-pink-600",
    border: "group-hover:border-pink-400/50",
    topBar: "from-pink-400 to-rose-500",
    glow: "hsl(340 65% 55%)",
  },
  {
    icon: Megaphone,
    t: "Digital Marketing",
    d: "We understand every major digital media trend and help you promote on every major channel. Goal-oriented marketing services help you convert visitors into customers.",
    gradient: "from-orange-500/25 to-amber-500/25",
    iconBorder: "border-orange-300/60",
    iconText: "text-orange-600",
    border: "group-hover:border-orange-400/50",
    topBar: "from-orange-400 to-amber-500",
    glow: "hsl(30 80% 50%)",
  },
  {
    icon: Palette,
    t: "Graphic Design",
    d: "Design continually shifts — new concepts emerge, old ones return repolished. We position you where your design is current, relevant, and a fit for both you and your customers.",
    gradient: "from-sky-500/25 to-indigo-500/25",
    iconBorder: "border-sky-300/60",
    iconText: "text-sky-600",
    border: "group-hover:border-sky-400/50",
    topBar: "from-sky-400 to-indigo-500",
    glow: "hsl(210 75% 50%)",
  },
];

const benefits = [
  { icon: Zap,      t: "Efficient",       d: "Our skilled SEO team analyses your website and develops a strategy to make it rank high on Google and drive more organic traffic." },
  { icon: Shield,   t: "Cost-Effective",  d: "VGE Jobs offers services at really affordable prices, with pocket-friendly packages and incentive schemes for new clients." },
  { icon: Users,    t: "Ability",         d: "A team of SEO experts who are experienced, talented and polished — confident in their fields and always shipping." },
  { icon: Sparkles, t: "Proficiency",     d: "A productive group of SEO experts who can build SEO strategy effectively and actualise it with guaranteed results." },
  { icon: Award,    t: "Experience",      d: "Working with many clients over many years has given us depth — we know exactly how to drive organic traffic and produce results." },
  { icon: Briefcase, t: "Safety",         d: "VGE Jobs delivers safe SEO administration for your business because we know SEO inside and out." },
];

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const fadeUp  = {
  hidden: { opacity: 0, y: 36 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

function Services() {
  return (
    <Layout>
      <PageHero
        eyebrow="What we do"
        title={<>Services for the <span className="text-gradient-primary">next-decade web.</span></>}
        subtitle="From responsive design to growth marketing — engineered end-to-end, built premium."
      >
        <Link to="/contact" className="btn-neon">Start a project <ArrowUpRight size={16} /></Link>
      </PageHero>

      {/* Service cards */}
      <SpotlightSection className="relative py-24 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="grid md:grid-cols-2 gap-5"
          >
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div key={s.t} variants={fadeUp}>
                  <GlowCard
                    className={`h-full group gradient-border-card transition-all duration-500 hover:shadow-lg ${s.border} overflow-hidden`}
                    glowColor={s.glow}
                  >
                    {/* Coloured top accent bar */}
                    <div className={`h-1 w-full bg-gradient-to-r ${s.topBar} opacity-75`} />

                    <div className="p-10">
                      {/* Gradient orb behind icon */}
                      <div className="relative mb-7">
                        <div
                          className={`absolute -inset-4 rounded-full bg-gradient-to-br ${s.gradient} blur-2xl opacity-25 group-hover:opacity-80 transition-opacity duration-700 pointer-events-none`}
                        />
                        <div
                          className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${s.gradient} border ${s.iconBorder} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                        >
                          <Icon size={22} className={s.iconText} />
                        </div>
                      </div>

                      <div className="flex items-start justify-between mb-4">
                        <h3 className="text-2xl md:text-3xl font-display font-semibold group-hover:text-gradient-primary transition-all duration-300">
                          {s.t}
                        </h3>
                        <span className="text-[10px] font-mono text-muted-foreground/40 mt-1">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <p className="text-muted-foreground leading-relaxed">{s.d}</p>

                      <Link
                        to="/contact"
                        className="mt-6 inline-flex items-center gap-2 text-sm text-primary opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300"
                      >
                        Get started <ArrowUpRight size={14} />
                      </Link>
                    </div>
                  </GlowCard>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </SpotlightSection>

      {/* Benefits section */}
      <section className="relative py-32 border-y border-slate-100 bg-[hsl(196_82%_43%/0.04)]">
        <div className="absolute inset-0 mesh-bg opacity-60 pointer-events-none" />
        <div className="absolute inset-0 dot-grid-bg opacity-20 pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-6">
              <span className="w-1 h-1 rounded-full bg-primary" /> Benefits with us
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-semibold leading-tight">
              Why teams ship with{" "}
              <span className="text-gradient-primary">VGE Jobs.</span>
            </h2>
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {benefits.map((b) => {
              const Icon = b.icon;
              return (
                <motion.div key={b.t} variants={fadeUp}>
                  <GlowCard className="p-8 h-full group gradient-border-card hover:border-primary/30 transition-all duration-500">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                      <Icon size={20} className="text-primary" />
                    </div>
                    <h3 className="text-xl font-display font-semibold mb-3">{b.t}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{b.d}</p>

                    <div className="mt-5 flex items-center gap-2 text-xs text-primary/70 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
                      <CheckCircle2 size={12} />
                      Included in every project
                    </div>
                  </GlowCard>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <ClientLogos />
    </Layout>
  );
}
