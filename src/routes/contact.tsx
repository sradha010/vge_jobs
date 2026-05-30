import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Mail, Phone, MapPin, Globe, Send, ArrowUpRight } from "lucide-react";
import { z } from "zod";
import { Layout } from "@/components/site/Layout";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — VGE Jobs" },
      { name: "description", content: "Get in touch with VGE Jobs in Ranchi. Phone 0651 220 3766, email info@vgejobs.com." },
      { property: "og:title", content: "Contact — VGE Jobs" },
      { property: "og:description", content: "Let's build the next thing together." },
    ],
  }),
  component: Contact,
});

const schema = z.object({
  name: z.string().trim().min(1, "Name required").max(100),
  email: z.string().trim().email({ message: "Invalid email" }).max(255),
  mobile: z.string().trim().min(6, "Mobile required").max(20),
  subject: z.string().trim().min(1, "Subject required").max(200),
  message: z.string().trim().min(1, "Message required").max(1000),
});

function Contact() {
  const [busy, setBusy] = useState(false);

  const onSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      toast.success("Message sent. We'll reply within 24 hours.");
      (e.target as HTMLFormElement).reset();
    }, 800);
  };

  return (
    <Layout>
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section
        className="relative pt-32 pb-24 overflow-hidden"
        style={{ background: "linear-gradient(108deg, #fff 0%, #fff 28%, hsl(196 72% 88%) 44%, hsl(196 82% 62%) 68%, hsl(196 78% 50%) 100%)" }}
      >
        {/* Brand accent line */}
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[hsl(196_82%_43%)] to-transparent opacity-70" />
        <div className="absolute inset-0 dot-grid-bg opacity-[0.07] pointer-events-none" />

        {/* Glow orb — lives in the blue right zone */}
        <div
          className="absolute top-[8%] right-[5%] w-[400px] h-[400px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, hsl(196 90% 68% / 0.4) 0%, transparent 62%)" }}
        />
        <div
          className="absolute bottom-[12%] right-[25%] w-64 h-64 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, hsl(218 80% 55% / 0.22) 0%, transparent 65%)" }}
        />

        {/* Floating geometric rings */}
        <div className="absolute top-[18%] right-[14%] w-32 h-32 rounded-3xl border border-white/12 rotate-12 animate-spin-slower pointer-events-none" />
        <div className="absolute bottom-[22%] right-[8%]  w-20 h-20 rounded-full  border border-white/10 pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[hsl(196_82%_43%/0.1)] border border-[hsl(196_82%_43%/0.25)] text-xs font-medium uppercase tracking-[0.25em] text-[hsl(196_82%_32%)] mb-8">
              <span className="relative flex h-2 w-2">
                <span className="ping-ring absolute inline-flex h-full w-full rounded-full bg-[hsl(196_82%_43%)] opacity-70" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[hsl(196_82%_43%)]" />
              </span>
              We'd love to hear from you
            </div>

            <h1 className="text-5xl md:text-7xl font-display font-bold leading-[0.95] tracking-tight text-slate-900 mb-6">
              Let's start{" "}
              <span className="text-gradient-primary">something</span>{" "}
              great together.
            </h1>

            <p className="text-slate-600 text-lg leading-relaxed mb-10 max-w-lg">
              Whether it's a product idea, a growth challenge or just a hello — our team is ready to respond within 24 hours.
            </p>

            <a
              href="#contact-form"
              className="btn-neon inline-flex"
            >
              Send a message <ArrowUpRight size={16} />
            </a>
          </motion.div>

          {/* Quick stat row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex flex-wrap gap-6 mt-14 pt-8 border-t border-slate-200"
          >
            {[
              { v: "24 hrs", l: "Average response time" },
              { v: "120+",   l: "Projects delivered" },
              { v: "Ranchi", l: "India headquarters" },
            ].map((s) => (
              <div key={s.l} className="flex items-baseline gap-2">
                <span className="text-2xl font-display font-bold text-[hsl(196_82%_38%)]">{s.v}</span>
                <span className="text-xs text-slate-500 uppercase tracking-wider">{s.l}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Contact Grid ─────────────────────────────────────────────── */}
      <section id="contact-form" className="relative py-24 bg-white">
        <div className="absolute inset-0 dot-grid-bg opacity-[0.06] pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="grid lg:grid-cols-12 gap-10 items-start">

            {/* Left — heading + info cards */}
            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="mb-8"
              >
                <p className="text-[10px] uppercase tracking-[0.3em] text-[hsl(196_82%_38%)] mb-3 font-medium">Our details</p>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 leading-tight mb-3">
                  Reach us <span className="text-gradient-primary">directly.</span>
                </h2>
                <p className="text-slate-500 leading-relaxed text-sm">
                  Prefer a direct line? Here's where to find us. We respond fast.
                </p>
              </motion.div>

              <div className="space-y-3">
                <InfoCard icon={MapPin} title="Studio" lines={["North Market, Upper Bazar", "Ranchi, Jharkhand — 834001"]} delay={0} />
                <InfoCard icon={Phone} title="Phone" lines={["0651 220 3766"]} delay={0.08} />
                <InfoCard icon={Mail} title="Email" lines={["info@vgejobs.com"]} delay={0.16} />
                <InfoCard icon={Globe} title="Web" lines={["www.vgejobs.com"]} delay={0.24} />
              </div>
            </div>

            {/* Right — form */}
            <motion.form
              id="contact-form-inner"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              onSubmit={onSubmit}
              className="lg:col-span-7 relative overflow-hidden rounded-3xl shadow-2xl group/form"
              style={{ background: "linear-gradient(135deg, hsl(196 82% 40%) 0%, hsl(207 80% 28%) 50%, hsl(218 82% 16%) 100%)" }}
            >
              {/* Inner glow on form hover */}
              <div className="absolute inset-0 opacity-0 group-hover/form:opacity-100 transition-opacity duration-700 pointer-events-none rounded-3xl"
                style={{ boxShadow: "inset 0 0 80px hsl(196 82% 55% / 0.12)" }} />

              {/* Dot grid texture */}
              <div className="absolute inset-0 dot-grid-bg opacity-[0.12] pointer-events-none" />

              {/* Glow orbs */}
              <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full pointer-events-none transition-transform duration-1000 group-hover/form:scale-110"
                style={{ background: "radial-gradient(circle, hsl(196 90% 68% / 0.35) 0%, transparent 65%)" }} />
              <div className="absolute -bottom-14 -left-14 w-56 h-56 rounded-full pointer-events-none transition-transform duration-1000 group-hover/form:scale-110"
                style={{ background: "radial-gradient(circle, hsl(218 80% 55% / 0.28) 0%, transparent 65%)" }} />

              {/* Decorative ring */}
              <div className="absolute top-6 right-28 w-20 h-20 rounded-2xl border border-white/10 rotate-12 pointer-events-none" />

              {/* Form content */}
              <div className="relative p-8 md:p-10">
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/50 mb-1.5 font-medium">Drop us a line</p>
                <h2 className="text-2xl md:text-3xl font-display font-bold mb-1 text-white">Get in touch</h2>
                <p className="text-white/55 text-sm mb-8">We typically reply within 24 hours.</p>

                <div className="grid md:grid-cols-2 gap-4">
                  <Field name="name"    label="Your name"     placeholder="John Doe" />
                  <Field name="email"   label="Your email"    placeholder="john@company.com" type="email" />
                  <Field name="mobile"  label="Mobile number" placeholder="+91 98765 43210" type="tel" />
                  <Field name="subject" label="Subject"       placeholder="Project inquiry…" />
                </div>
                <div className="mt-4">
                  <Field name="message" label="Your message" placeholder="Tell us about your project, goals, or anything else you'd like us to know…" textarea />
                </div>

                <button
                  type="submit"
                  disabled={busy}
                  className="mt-7 inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-[hsl(196_82%_30%)] font-semibold text-sm hover:bg-[hsl(196_82%_96%)] hover:scale-[1.03] hover:shadow-xl active:scale-[0.97] transition-all duration-300 shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {busy ? (
                    <>
                      <span className="w-4 h-4 rounded-full border-2 border-[hsl(196_82%_43%/0.3)] border-t-[hsl(196_82%_43%)] animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>Send message <Send size={14} /></>
                  )}
                </button>
              </div>
            </motion.form>

          </div>
        </div>
      </section>
    </Layout>
  );
}

function InfoCard({ icon: Icon, title, lines, delay = 0 }: { icon: typeof Mail; title: string; lines: string[]; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="group flex gap-4 p-5 rounded-2xl border border-slate-200 bg-white hover:border-[hsl(196_82%_43%/0.4)] hover:shadow-md transition-all duration-300 cursor-default"
    >
      <div className="w-11 h-11 rounded-xl bg-[image:var(--gradient-primary)] flex items-center justify-center shrink-0 shadow-sm group-hover:scale-110 transition-transform duration-300">
        <Icon size={16} className="text-white" />
      </div>
      <div>
        <p className="text-[10px] uppercase tracking-[0.25em] text-[hsl(196_82%_38%)] mb-1 font-medium">{title}</p>
        {lines.map((l) => <p key={l} className="text-sm text-slate-700 leading-relaxed">{l}</p>)}
      </div>
    </motion.div>
  );
}

function Field({
  name, label, type = "text", placeholder, textarea = false,
}: {
  name: string; label: string; type?: string; placeholder?: string; textarea?: boolean;
}) {
  const base =
    "w-full px-4 py-3.5 rounded-2xl bg-white/10 border border-white/20 text-white text-sm " +
    "placeholder:text-white/30 focus:outline-none focus:border-[hsl(196_82%_70%)] " +
    "focus:ring-2 focus:ring-[hsl(196_82%_60%/0.25)] hover:border-white/40 " +
    "hover:bg-white/[0.14] transition-all duration-200";

  return (
    <label className="block">
      <span className="block text-[10px] text-white/55 mb-1.5 uppercase tracking-[0.2em] font-medium">{label}</span>
      {textarea ? (
        <textarea name={name} rows={5} maxLength={1000} placeholder={placeholder} className={`${base} resize-none`} />
      ) : (
        <input name={name} type={type} maxLength={255} placeholder={placeholder} className={base} />
      )}
    </label>
  );
}
