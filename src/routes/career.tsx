import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight, MapPin, Clock, Briefcase, ArrowLeft,
  Upload, CheckCircle2, AlertCircle, Code2, Search,
  Palette, Megaphone, Users, Zap, Filter, Sparkles,
} from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import { Layout } from "@/components/site/Layout";
import { SpotlightSection } from "@/components/premium/spotlight-section";
import { GlowCard } from "@/components/premium/glow-card";
import { MovingBorder } from "@/components/premium/moving-border";
import careerImg from "@/assets/career.jpg";

export const Route = createFileRoute("/career")({
  head: () => ({
    meta: [
      { title: "Career — VGE Jobs" },
      { name: "description", content: "Open roles at VGE Jobs. We're always looking for creative, self-driven team players." },
      { property: "og:title", content: "Career — VGE Jobs" },
      { property: "og:description", content: "Join a team that ships premium digital experiences." },
    ],
  }),
  component: Career,
});

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const fadeUp  = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const schema = z.object({
  name:      z.string().trim().min(1, "Name is required").max(100),
  email:     z.string().trim().max(255).refine((v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), "Please enter a valid email"),
  phone:     z.string().trim().min(6, "Phone number is required").max(20),
  portfolio: z.string().trim().refine((v) => v === "" || /^https?:\/\/.+/.test(v), "Please enter a valid URL").optional().or(z.literal("")),
  message:   z.string().trim().max(1500).optional(),
});

type FieldErrors = Partial<Record<keyof z.infer<typeof schema> | "resume", string>>;

const DEPARTMENTS = ["All", "Engineering", "Marketing", "Design", "Product"] as const;
type Dept = (typeof DEPARTMENTS)[number];

const deptIcons: Record<Dept, React.ComponentType<{ size?: number; className?: string }>> = {
  All:         Filter,
  Engineering: Code2,
  Marketing:   Megaphone,
  Design:      Palette,
  Product:     Zap,
};

function Career() {
  const [filter, setFilter] = useState<Dept>("All");

  const visible = filter === "All"
    ? jobs
    : jobs.filter((j) => j.department === filter);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden" style={{ background: "linear-gradient(to bottom, oklch(0.91 0.09 222), white 70%)" }}>
        <div className="absolute inset-0 dot-grid-bg opacity-25 pointer-events-none" />

        {/* Right side — brand gradient panel matching the homepage hero style */}
        <div className="absolute right-0 top-0 bottom-0 w-[52%] pointer-events-none overflow-hidden hidden lg:block">
          {/* Deep blue gradient */}
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(135deg, hsl(196 82% 40%) 0%, hsl(207 80% 26%) 55%, hsl(218 82% 14%) 100%)" }}
          />
          {/* Dot grid texture */}
          <div className="absolute inset-0 dot-grid-bg opacity-[0.12]" />
          {/* Career image blended on top of gradient */}
          <img
            src={careerImg}
            alt=""
            aria-hidden
            className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-30"
          />
          {/* Glow orbs */}
          <div
            className="absolute -top-20 right-6 w-80 h-80 rounded-full"
            style={{ background: "radial-gradient(circle, hsl(196 90% 68% / 0.4) 0%, transparent 65%)" }}
          />
          <div
            className="absolute bottom-10 left-16 w-56 h-56 rounded-full"
            style={{ background: "radial-gradient(circle, hsl(218 80% 55% / 0.32) 0%, transparent 65%)" }}
          />
          {/* Floating rings */}
          <div className="absolute top-[20%] right-[12%] w-32 h-32 rounded-3xl border border-white/15 rotate-12 animate-spin-slower" />
          <div className="absolute bottom-[22%] right-[8%] w-24 h-24 rounded-full border border-white/12" />
          {/* Fade left edge into the sky-blue hero background */}
          <div className="absolute inset-y-0 left-0 w-52 bg-gradient-to-r from-white to-transparent" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs uppercase tracking-[0.25em] text-primary font-medium mb-7">
              <span className="relative flex h-2 w-2">
                <span className="ping-ring absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              We're hiring
            </span>

            <h1 className="text-5xl md:text-7xl font-display font-semibold tracking-tight leading-[0.92] mb-6">
              Build the{" "}
              <span className="text-gradient-primary">future</span>{" "}
              with us.
            </h1>

            <p className="text-muted-foreground text-lg leading-relaxed max-w-lg">
              We're always looking for creative, self-driven team players to join VGE Jobs. Check out our current openings and start your journey.
            </p>
          </motion.div>

          {/* Stat pills */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="flex flex-wrap gap-3 mt-10"
          >
            {[
              { v: `${jobs.length}`, l: "Open Roles", icon: Briefcase },
              { v: "Hybrid / On-site", l: "Work Mode", icon: MapPin },
              { v: "Fresher → Senior", l: "Experience", icon: Users },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.l} className="glass rounded-2xl px-5 py-3 flex items-center gap-3">
                  <Icon size={14} className="text-primary shrink-0" />
                  <span className="text-sm font-display font-semibold text-gradient-primary">{s.v}</span>
                  <span className="text-[10px] text-muted-foreground uppercase tracking-wider">{s.l}</span>
                </div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Jobs */}
      <SpotlightSection className="relative pb-32">
        <div className="mx-auto max-w-7xl px-6">
          {/* Filter pills */}
          <div className="flex items-center gap-3 mb-10 flex-wrap">
            {DEPARTMENTS.map((dept) => {
              const Icon = deptIcons[dept];
              const active = filter === dept;
              return (
                <button
                  key={dept}
                  onClick={() => setFilter(dept)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-medium transition-all duration-300 ${
                    active
                      ? "bg-primary text-primary-foreground shadow-md scale-105"
                      : "glass text-muted-foreground hover:text-foreground hover:border-slate-300 hover:scale-[1.02]"
                  }`}
                >
                  <Icon size={12} />
                  {dept}
                  {dept !== "All" && (
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${active ? "bg-white/30" : "bg-black/8"}`}>
                      {jobs.filter((j) => j.department === dept).length}
                    </span>
                  )}
                </button>
              );
            })}

            <div className="ml-auto flex items-center gap-2 text-xs text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-primary pulse-glow" />
              {visible.length} role{visible.length !== 1 ? "s" : ""} open
            </div>
          </div>

          {/* Job list */}
          <AnimatePresence mode="popLayout">
            <motion.div
              key={filter}
              variants={stagger}
              initial="hidden"
              animate="show"
              className="space-y-3"
            >
              {visible.map((job, i) => {
                const Icon = job.icon;
                return (
                  <motion.div key={job.slug} variants={fadeUp} layout>
                    <GlowCard
                      className="group gradient-border-card hover:border-primary/25 transition-all duration-300 cursor-default"
                      glowColor="hsl(196 82% 43%)"
                    >
                      <div className="flex items-center gap-5 md:gap-7 p-5 md:p-7">
                        {/* Index + icon */}
                        <div className="shrink-0 flex flex-col items-center gap-2">
                          <span className="text-[10px] text-muted-foreground/50 font-mono tabular-nums">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <div className="w-12 h-12 rounded-xl glass flex items-center justify-center group-hover:bg-primary/12 group-hover:border-primary/30 transition-all duration-300">
                            <Icon size={18} className="text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                          </div>
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                            <h3 className="text-xl md:text-2xl font-display font-semibold group-hover:text-gradient-primary transition-all duration-300">
                              {job.title}
                            </h3>
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wider bg-primary/10 text-primary border border-primary/20">
                              {job.type}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wider glass text-muted-foreground">
                              {job.department}
                            </span>
                          </div>

                          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-1 mb-3">
                            {job.tagline}
                          </p>

                          <div className="flex items-center gap-4 flex-wrap">
                            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                              <MapPin size={11} className="text-primary" /> {job.location}
                            </span>
                            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                              <Clock size={11} className="text-primary" /> {job.experience}
                            </span>
                            <div className="hidden md:flex gap-1.5 flex-wrap">
                              {job.skills.slice(0, 3).map((s) => (
                                <span key={s} className="px-2.5 py-1 rounded-full text-[10px] bg-slate-50 border border-slate-200 text-slate-500 hover:border-primary/40 hover:text-primary transition-colors">
                                  {s}
                                </span>
                              ))}
                              {job.skills.length > 3 && (
                                <span className="px-2.5 py-1 rounded-full text-[10px] bg-slate-50 border border-slate-200 text-slate-500">
                                  +{job.skills.length - 3} more
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* CTA */}
                        <Link
                          to="/requirements"
                          search={{ job: job.slug }}
                          className="shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-full glass text-xs font-medium text-muted-foreground hover:text-primary hover:border-primary/40 group-hover:bg-primary/10 transition-all duration-300 hover:scale-105"
                        >
                          <span className="hidden sm:inline">Apply</span>
                          <ArrowUpRight size={14} />
                        </Link>
                      </div>
                    </GlowCard>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>

          {/* Empty state */}
          {visible.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-24 glass rounded-3xl"
            >
              <p className="text-4xl mb-4">🔍</p>
              <p className="font-display font-semibold text-xl mb-2">No roles in {filter}</p>
              <p className="text-sm text-muted-foreground">Check back soon — we're always growing.</p>
              <button
                onClick={() => setFilter("All")}
                className="mt-6 btn-ghost !py-2.5 !px-5 !text-sm"
              >
                View all roles
              </button>
            </motion.div>
          )}

          {/* Culture banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-10"
          >
            <MovingBorder containerClassName="w-full" className="p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="w-14 h-14 shrink-0 rounded-2xl bg-[image:var(--gradient-primary)] flex items-center justify-center pulse-glow shadow-lg">
                <Sparkles size={24} className="text-[oklch(0.08_0.015_270)]" />
              </div>
              <div className="flex-1">
                <p className="text-[10px] uppercase tracking-[0.3em] text-primary mb-1.5 font-medium">Our Culture</p>
                <p className="font-display font-bold text-xl mb-2">No silos. No politics. Just talent meeting taste.</p>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-xl">
                  We move fast, ship beautiful work and back each other up. Whether you're a fresher finding your footing or a seasoned pro — if you care deeply about craft, you belong here.
                </p>
              </div>
              <Link to="/contact" className="btn-neon !py-2.5 !px-5 !text-xs shrink-0">
                Get in touch <ArrowUpRight size={14} />
              </Link>
            </MovingBorder>
          </motion.div>
        </div>
      </SpotlightSection>
    </Layout>
  );
}

/* ────────── APPLY PAGE ────────── */
export function CareerApplyPage({ job }: { job: Job }) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeError, setResumeError] = useState<string | undefined>(undefined);

  useEffect(() => {
    setSubmitted(false);
  }, [job.slug]);

  const onSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);

    const parsed = schema.safeParse({
      name:      fd.get("name"),
      email:     fd.get("email"),
      phone:     fd.get("phone"),
      portfolio: fd.get("portfolio") || "",
      message:   fd.get("message"),
    });

    const errors: FieldErrors = {};
    if (!parsed.success) {
      parsed.error.issues.forEach((issue) => {
        const key = issue.path[0] as keyof FieldErrors;
        if (!errors[key]) errors[key] = issue.message;
      });
    }

    if (!resumeFile) {
      setResumeError("Please upload your resume.");
      errors.resume = "Please upload your resume." as any;
    } else {
      setResumeError(undefined);
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      toast.error("Please fix the highlighted fields before submitting.");
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      toast.success("Application submitted successfully.");
      e.currentTarget.reset();
      setResumeFile(null);
    }, 1200);
  };

  return (
    <Layout>
      <div className="relative pt-28 pb-20">
        {/* Subtle tint */}
        <div className="absolute inset-0 section-tint pointer-events-none" />

        <div className="mx-auto max-w-7xl px-6">
          <Link
            to="/career"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft size={15} /> Back to open roles
          </Link>

          {/* Job header */}
          <MovingBorder containerClassName="w-full" className="p-8 md:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-3xl">
                <p className="text-[10px] uppercase tracking-[0.3em] text-primary font-medium mb-3">Apply for this role</p>
                <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-5">{job.title}</h1>
                <p className="text-lg text-muted-foreground leading-relaxed">{job.tagline}</p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <span className="rounded-full bg-primary/10 border border-primary/20 px-4 py-2 text-xs uppercase tracking-[0.2em] text-primary font-medium">
                  {job.department}
                </span>
                <span className="rounded-full glass px-4 py-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">{job.type}</span>
                <span className="rounded-full glass px-4 py-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">{job.location}</span>
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { label: "Work mode",  value: job.workMode },
                { label: "Experience", value: job.experience },
              ].map((item) => (
                <div key={item.label} className="rounded-2xl glass p-5">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-2">{item.label}</p>
                  <p className="font-semibold text-sm">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#apply-form" className="btn-neon !py-2.5 !px-5 !text-sm">
                Apply now <ArrowUpRight size={14} />
              </a>
              <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-2.5 text-sm text-muted-foreground">
                <Briefcase size={14} className="text-primary" /> {job.salary ?? "Competitive salary"}
              </span>
            </div>
          </MovingBorder>

          <div className="mt-10 grid gap-8 xl:grid-cols-[1.3fr_0.95fr]">
            {/* Left: role details */}
            <div className="space-y-6">
              {[
                { title: "About the role",     items: null,                     body: job.description },
                { title: "Responsibilities",    items: job.responsibilities,     body: null },
                { title: "Requirements",        items: job.requirements,         body: null },
              ].map((section) => (
                <GlowCard key={section.title} className="p-8">
                  <h2 className="text-xl font-display font-semibold mb-5">{section.title}</h2>
                  {section.body && (
                    <p className="text-sm leading-relaxed text-muted-foreground">{section.body}</p>
                  )}
                  {section.items && (
                    <ul className="space-y-3 text-sm text-muted-foreground">
                      {section.items.map((item) => (
                        <li key={item} className="flex gap-3">
                          <CheckCircle2 size={14} className="text-primary mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </GlowCard>
              ))}
            </div>

            {/* Right: skills + form */}
            <aside className="space-y-6">
              <GlowCard className="p-8">
                <h2 className="text-xl font-display font-semibold mb-4">What you'll bring</h2>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map((skill) => (
                    <span key={skill} className="rounded-full glass px-3 py-1.5 text-xs text-muted-foreground hover:text-primary hover:border-primary/30 transition-colors cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </GlowCard>

              <div id="apply-form">
              <GlowCard className="p-8">
                <h2 className="text-xl font-display font-semibold mb-5">Apply for this job</h2>

                {submitted ? (
                  <div className="flex flex-col items-center gap-4 py-8 text-center">
                    <div className="w-16 h-16 rounded-full bg-primary/15 border border-primary/25 flex items-center justify-center">
                      <CheckCircle2 size={28} className="text-primary" />
                    </div>
                    <p className="font-display font-semibold text-xl">Application sent!</p>
                    <p className="text-sm text-muted-foreground">We'll be in touch within 3–5 business days.</p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="btn-ghost !py-2 !px-5 !text-sm mt-2"
                    >
                      Submit another
                    </button>
                  </div>
                ) : (
                  <form onSubmit={onSubmit} className="space-y-5">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field name="name"  label="Full Name"  placeholder="Your full name"     error={fieldErrors.name}  required />
                      <Field name="email" label="Email"      placeholder="name@example.com"   type="email" error={fieldErrors.email} required />
                    </div>
                    <Field name="phone"     label="Phone"         placeholder="+91 12345 67890"  error={fieldErrors.phone} required />
                    <Field name="portfolio" label="Portfolio URL"  placeholder="https://"         type="url" error={fieldErrors.portfolio} />
                    <Field name="message"   label="Message"       placeholder="Why are you a great fit?" textarea error={fieldErrors.message} />
                    <ResumeUpload file={resumeFile} onFile={setResumeFile} error={resumeError} />
                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-neon w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {submitting ? (
                        <>
                          <span className="w-4 h-4 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground animate-spin" />
                          Sending…
                        </>
                      ) : (
                        <>Submit application <ArrowUpRight size={15} /></>
                      )}
                    </button>
                  </form>
                )}
              </GlowCard>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </Layout>
  );
}

/* ────────── FORM COMPONENTS ────────── */
function ResumeUpload({
  file,
  onFile,
  error,
}: {
  file: File | null;
  onFile: (f: File | null) => void;
  error?: string;
}) {
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) onFile(f);
  };

  return (
    <div className="space-y-1.5">
      <span className="block text-[10px] text-muted-foreground uppercase tracking-[0.2em] mb-1.5">
        Resume / CV
      </span>
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`relative cursor-pointer rounded-2xl border-2 border-dashed transition-all duration-300 p-7 flex flex-col items-center justify-center gap-2.5 text-center ${
          dragging
            ? "border-primary bg-primary/8 scale-[1.01]"
            : error
            ? "border-red-400 bg-red-50"
            : "border-slate-200 hover:border-primary/40 hover:bg-slate-50"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.doc,.docx"
          className="hidden"
          onChange={(e) => onFile(e.currentTarget.files?.[0] ?? null)}
        />
        {file ? (
          <>
            <CheckCircle2 size={24} className="text-primary" />
            <p className="text-sm font-semibold">{file.name}</p>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); onFile(null); }}
              className="text-xs text-muted-foreground hover:text-red-400 transition-colors flex items-center gap-1"
            >
              <AlertCircle size={11} /> Remove
            </button>
          </>
        ) : (
          <>
            <Upload size={24} className="text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              <span className="text-primary font-semibold">Click to upload</span> or drag &amp; drop
            </p>
            <p className="text-[11px] text-muted-foreground/50">PDF, DOC, DOCX — max 5 MB</p>
          </>
        )}
      </div>
      {error && (
        <p className="flex items-center gap-1.5 text-xs text-red-400">
          <AlertCircle size={11} /> {error}
        </p>
      )}
    </div>
  );
}

interface FieldProps {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  textarea?: boolean;
  error?: string;
  required?: boolean;
  id?: string;
}

function Field({ name, label, type = "text", placeholder, textarea = false, error, required, id }: FieldProps) {
  const base =
    "w-full px-4 py-3 rounded-2xl bg-slate-50 border text-sm placeholder:text-muted-foreground/50 focus:outline-none transition-all duration-200 focus:ring-2";
  const borderCls = error
    ? "border-red-400 focus:border-red-500 focus:ring-red-500/15"
    : "border-slate-200 focus:border-primary/60 focus:ring-primary/15 hover:border-slate-300";

  return (
    <div className="space-y-1.5">
      <label className="block">
        <span className="block text-[10px] text-muted-foreground uppercase tracking-[0.2em] mb-1.5">
          {label}{required && <span className="text-primary ml-0.5">*</span>}
        </span>
        {textarea ? (
          <textarea
            name={name}
            id={id}
            rows={4}
            maxLength={1500}
            placeholder={placeholder}
            className={`${base} ${borderCls} resize-none`}
          />
        ) : (
          <input
            name={name}
            id={id}
            type={type}
            maxLength={255}
            placeholder={placeholder}
            className={`${base} ${borderCls}`}
          />
        )}
      </label>
      {error && (
        <p className="flex items-center gap-1.5 text-xs text-red-400">
          <AlertCircle size={11} /> {error}
        </p>
      )}
    </div>
  );
}

/* ────────── DATA ────────── */
interface Job {
  slug: string;
  title: string;
  department: string;
  type: string;
  experience: string;
  location: string;
  workMode: string;
  salary?: string;
  tagline: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  skills: string[];
  icon: React.ComponentType<any>;
}

export const jobs: Job[] = [
  {
    slug: "on-page-seo-expert",
    title: "On-Page SEO Expert",
    department: "Marketing",
    type: "Full-time",
    experience: "Fresher / Experienced",
    location: "Hyderabad, India",
    workMode: "Hybrid",
    salary: "Competitive",
    tagline: "Drive organic growth and make us impossible to ignore.",
    description: "We have immediate requirements for an SEO Expert profile. We welcome freshers with strong fundamentals and experienced candidates alike.",
    responsibilities: [
      "Conduct thorough on-page SEO audits and devise keyword strategies",
      "Optimise metadata, headings, content structure and internal linking",
      "Track rank progression and build clear outcome-focused reports",
      "Perform competitive analysis and identify content gap opportunities",
      "Collaborate with the content and development teams on technical SEO fixes",
      "Monitor Core Web Vitals and page experience signals",
    ],
    requirements: [
      "Strong understanding of Google Search algorithms and ranking factors",
      "Good analytical and problem-solving skills",
      "Proficiency in English — spoken and written",
      "Ability to work independently and meet deadlines",
      "Freshers with demonstrable projects or certifications are welcome",
    ],
    skills: ["SEO Tools", "Google Search Console", "Ahrefs / SEMrush", "Content Strategy", "Analytics", "English Proficiency"],
    icon: Search,
  },
  {
    slug: "web-developer",
    title: "Web Developer",
    department: "Engineering",
    type: "Full-time",
    experience: "Fresher / Experienced",
    location: "Hyderabad, India",
    workMode: "On-site",
    salary: "Competitive",
    tagline: "Build fast, beautiful, production-grade web experiences.",
    description: "We have immediate openings for Web Developers. We welcome freshers with solid foundations and experienced engineers.",
    responsibilities: [
      "Build responsive, performant websites end-to-end",
      "Work with HTML, CSS, JavaScript and modern frameworks",
      "Integrate frontends with APIs and backend services",
      "Maintain code quality with clean, readable, and well-documented code",
      "Collaborate with designers to translate mockups into pixel-perfect UI",
      "Troubleshoot cross-browser and cross-device compatibility issues",
    ],
    requirements: [
      "Solid understanding of web fundamentals (HTML, CSS, JS)",
      "Familiarity with PHP and WordPress is a plus",
      "Good communication and teamwork skills",
      "Eye for detail and design sensibility",
      "Ability to learn new tools and adapt quickly",
    ],
    skills: ["HTML", "CSS", "JavaScript", "PHP", "WordPress", "REST APIs", "Git"],
    icon: Code2,
  },
  {
    slug: "front-end-developer",
    title: "Front-End Developer / Designer",
    department: "Product",
    type: "Full-time",
    experience: "Fresher / Experienced",
    location: "Hyderabad, India",
    workMode: "Hybrid",
    salary: "Competitive",
    tagline: "Where design meets engineering — craft the interfaces people remember.",
    description: "We have immediate openings for a Front-End Developer / Front-End Designer. If you live at the intersection of design and code, this is your role.",
    responsibilities: [
      "Work on UI / UX of web pages end-to-end",
      "Integrate pages with servers and backend APIs",
      "Optimise web pages for SEO and page load speed",
      "Build responsive, accessible interfaces with HTML, CSS and JavaScript",
      "Use jQuery, React or similar frameworks for interactive UI",
      "Prototype and iterate rapidly based on feedback",
    ],
    requirements: [
      "Strong experience in front-end development including JavaScript, jQuery, HTML, CSS",
      "Good communication skills — written and spoken English",
      "Good analytical skills and attention to detail",
      "Ability to translate design mockups into working code",
      "Eagerness to learn and grow in a fast-moving team",
    ],
    skills: ["HTML", "CSS", "JavaScript", "jQuery", "React", "Figma", "English (Spoken)", "English (Written)"],
    icon: Zap,
  },
  {
    slug: "graphic-designer",
    title: "Graphic Designer",
    department: "Design",
    type: "Full-time",
    experience: "Fresher / Experienced",
    location: "Hyderabad, India",
    workMode: "On-site",
    salary: "Competitive",
    tagline: "Shape the visual identity of a growing digital studio.",
    description: "We have immediate openings for Graphic Designers. If you think visually and love building brand systems, join us.",
    responsibilities: [
      "Craft brand identities, campaigns and marketing assets",
      "Work across digital and print media with consistent quality",
      "Collaborate closely with product and marketing teams",
      "Create social media graphics, banners, pitch decks and brochures",
      "Maintain and evolve the VGE visual language and design system",
      "Present and explain design decisions clearly to stakeholders",
    ],
    requirements: [
      "Strong portfolio demonstrating range across brand and digital work",
      "Proficiency in Figma and Adobe Creative Suite",
      "Understanding of typography, colour theory and layout principles",
      "Good communication skills",
      "Ability to handle multiple projects and meet deadlines",
    ],
    skills: ["Figma", "Adobe Illustrator", "Adobe Photoshop", "Adobe InDesign", "Typography", "Brand Systems", "Motion Graphics"],
    icon: Palette,
  },
];
