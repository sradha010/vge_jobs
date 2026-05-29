import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight, Monitor, Code2, Search, Share2, Megaphone, Palette, Shield, Sparkles, Zap, Award, Users, Briefcase } from "lucide-react";
import { Layout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import { ClientLogos } from "@/components/site/ClientLogos";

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
  { icon: Monitor, t: "Responsive Design", d: "Responsive web design is a framework that hides, shrinks, moves and adjusts content based on the device. A responsive website makes sure your site is easily viewed on any device and maximises every visitor's experience." },
  { icon: Code2, t: "Web Development", d: "Our capable and experienced web developers help you build a robust website and subsequent web pages for your business. We ensure your site is, in equal parts, informative and visually appealing." },
  { icon: Search, t: "SEO Services", d: "Our SEO experts deliver every relevant on-page and off-page service that helps your website rank high on the SERPs. You'll get organic results that improve your presence on the internet." },
  { icon: Share2, t: "Social Media", d: "Every business needs a strong social media presence today. Our social experts help you set up accounts across all suitable platforms and elevate your overall social image." },
  { icon: Megaphone, t: "Digital Marketing", d: "We understand every major digital media trend and help you promote on every major channel. Goal-oriented marketing services help you convert visitors into customers." },
  { icon: Palette, t: "Graphic Design", d: "Design continually shifts — new concepts emerge, old ones return repolished. We position you where your design is current, relevant, and a fit for both you and your customers." },
];

const benefits = [
  { icon: Zap, t: "Efficient", d: "Our skilled SEO team analyses your website and develops a strategy to make it rank high on Google and drive more organic traffic." },
  { icon: Shield, t: "Cost-Effective", d: "VGE Jobs offers services at really affordable prices, with pocket-friendly packages and incentive schemes for new clients." },
  { icon: Users, t: "Ability", d: "A team of SEO experts who are experienced, talented and polished — confident in their fields and always shipping." },
  { icon: Sparkles, t: "Proficiency", d: "A productive group of SEO experts who can build SEO strategy effectively and actualise it with guaranteed results." },
  { icon: Award, t: "Experience", d: "Working with many clients over many years has given us depth — we know exactly how to drive organic traffic and produce results." },
  { icon: Briefcase, t: "Safety", d: "VGE Jobs delivers safe SEO administration for your business because we know SEO inside and out." },
];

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

      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-6">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.article
                key={s.t}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: (i % 2) * 0.1 }}
                className="group relative glass rounded-3xl p-10 overflow-hidden hover:border-primary/40 transition-all"
              >
                <div className="absolute -right-20 -top-20 w-64 h-64 rounded-full bg-[image:var(--gradient-primary)] blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-700" />
                <div className="relative">
                  <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center mb-6 group-hover:border-primary/50 group-hover:glow-cyan transition-all">
                    <Icon size={22} className="text-primary" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-display font-medium mb-4">{s.t}</h3>
                  <p className="text-muted-foreground leading-relaxed">{s.d}</p>
                  <Link
                    to="/contact"
                    className="mt-6 inline-flex items-center gap-2 text-sm text-primary opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all"
                  >
                    Learn more <ArrowUpRight size={14} />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="relative py-32 border-y border-white/5">
        <div className="absolute inset-0 mesh-bg opacity-40 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4">Benefits with us</p>
            <h2 className="text-4xl md:text-6xl font-display font-semibold leading-tight">
              Why teams ship with <span className="text-gradient-primary">VGE Jobs.</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b, i) => {
              const Icon = b.icon;
              return (
                <motion.div
                  key={b.t}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
                  className="glass-strong rounded-3xl p-8 hover:glow-violet transition-shadow"
                >
                  <Icon className="text-secondary mb-5" size={26} />
                  <h3 className="text-xl font-display font-medium mb-2">{b.t}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{b.d}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <ClientLogos />
    </Layout>
  );
}
