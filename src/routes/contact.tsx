import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Mail, Phone, MapPin, Globe, Send } from "lucide-react";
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
  email: z.string().trim().email("Invalid email").max(255),
  mobile: z.string().trim().min(6, "Mobile required").max(20),
  subject: z.string().trim().min(1, "Subject required").max(200),
  message: z.string().trim().min(1, "Message required").max(1000),
});

function Contact() {
  const [busy, setBusy] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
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
      <section className="relative pt-40 pb-32 overflow-hidden">
        <div className="absolute inset-0 mesh-bg opacity-70 pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs uppercase tracking-[0.25em] text-muted-foreground mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-primary pulse-glow" /> Get in touch
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-semibold leading-[0.95] tracking-tight max-w-4xl">
            Let's start <span className="text-gradient-primary">something</span> together.
          </h1>

          <div className="grid lg:grid-cols-12 gap-10 mt-20">
            {/* contact cards */}
            <div className="lg:col-span-5 space-y-4">
              <InfoCard icon={MapPin} title="Studio" lines={["North Market, Upper Bazar", "Ranchi, Jharkhand — 834001"]} />
              <InfoCard icon={Phone} title="Phone" lines={["0651 220 3766"]} />
              <InfoCard icon={Mail} title="Email" lines={["info@vgejobs.com"]} />
              <InfoCard icon={Globe} title="Web" lines={["www.vgejobs.com"]} />
            </div>

            {/* form */}
            <motion.form
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              onSubmit={onSubmit}
              className="lg:col-span-7 glass-strong rounded-3xl p-8 md:p-10 glow-violet"
            >
              <h2 className="text-2xl md:text-3xl font-display font-medium mb-6">Get in touch</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <Field name="name" label="Your name" />
                <Field name="email" label="Your email" type="email" />
                <Field name="mobile" label="Mobile number" type="tel" />
                <Field name="subject" label="Subject" />
              </div>
              <div className="mt-4">
                <Field name="message" label="Your message" textarea />
              </div>
              <button disabled={busy} className="btn-neon mt-6 disabled:opacity-60">
                {busy ? "Sending…" : <>Submit <Send size={14} /></>}
              </button>
            </motion.form>
          </div>
        </div>
      </section>
    </Layout>
  );
}

function InfoCard({ icon: Icon, title, lines }: { icon: typeof Mail; title: string; lines: string[] }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="glass rounded-3xl p-6 flex gap-4 hover:border-primary/40 transition-colors"
    >
      <div className="w-12 h-12 rounded-2xl bg-[image:var(--gradient-primary)] flex items-center justify-center shrink-0 glow-cyan">
        <Icon size={18} className="text-background" />
      </div>
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-1">{title}</p>
        {lines.map((l) => <p key={l} className="text-sm leading-relaxed">{l}</p>)}
      </div>
    </motion.div>
  );
}

function Field({ name, label, type = "text", textarea = false }: { name: string; label: string; type?: string; textarea?: boolean }) {
  const cls = "w-full px-4 py-3.5 rounded-2xl bg-white/5 border border-white/10 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition placeholder:text-muted-foreground/50";
  return (
    <label className="block">
      <span className="block text-xs text-muted-foreground mb-1.5 uppercase tracking-wider">{label}</span>
      {textarea ? (
        <textarea name={name} rows={5} maxLength={1000} className={cls} />
      ) : (
        <input name={name} type={type} maxLength={255} className={cls} />
      )}
    </label>
  );
}
