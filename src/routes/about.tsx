import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Layout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import { ClientLogos } from "@/components/site/ClientLogos";
import { Counter } from "@/components/site/Counter";
import about from "@/assets/about.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — VGE Jobs" },
      { name: "description", content: "VGE is a Software Development company offering IT-enabled services and soft-skill training to bridge today's industry skill gap." },
      { property: "og:title", content: "About — VGE Jobs" },
      { property: "og:description", content: "We build digital products and grow people." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <Layout>
      <PageHero
        eyebrow="About the studio"
        title={<>A dynamic team of <span className="text-gradient-primary">innovators</span> and marketing experts.</>}
        subtitle="Vandanam Global Education Pvt. Ltd — VGE engineers software, IT-enabled services and soft-skill training that meet the demands of a transforming economy."
      >
        <Link to="/contact" className="btn-neon">Work with us <ArrowUpRight size={16} /></Link>
      </PageHero>

      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="relative"
          >
            <div className="absolute -inset-6 mesh-bg rounded-[2rem] blur-2xl opacity-60" />
            <img src={about} alt="VGE team collaborating" className="relative rounded-3xl glass-strong" loading="lazy" width={1400} height={1000} />
          </motion.div>

          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4">We are the best digital agency</p>
            <h2 className="text-4xl md:text-5xl font-display font-semibold leading-tight tracking-tight">
              Practical expertise. <span className="text-gradient-primary">Real industry edge.</span>
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              India is going through a huge economic shift. Globalization, privatisation and economic reforms have changed what the workforce needs to know. Telecom, banking, insurance and finance now demand a new dimension of skill — and the style of work has changed with it.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              People with strong knowledge, real aptitude, hands-on experience and a sharp flair for business communication and ethics are the most sought-after — and that's exactly who we hire, train and build with.
            </p>

            <div className="grid grid-cols-3 gap-4 mt-10">
              {[
                { v: 12, l: "Years", s: "+" },
                { v: 120, l: "Experts" },
                { v: 30, l: "Countries" },
              ].map((s) => (
                <div key={s.l} className="glass rounded-2xl p-5">
                  <p className="text-3xl font-display font-semibold text-gradient-primary"><Counter value={s.v} suffix={s.s} /></p>
                  <p className="text-xs text-muted-foreground mt-1 uppercase tracking-widest">{s.l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ClientLogos />
    </Layout>
  );
}
