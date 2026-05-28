import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  MapPin,
  Clock,
  Briefcase,
  ArrowLeft,
  Upload,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import { Layout } from "@/components/site/Layout";

export const Route = createFileRoute("/career")({
  head: () => ({
    meta: [
      { title: "Career � VGE Jobs" },
      {
        name: "description",
        content: "Open roles at VGE Jobs. We're always looking for creative, self-driven team players.",
      },
      { property: "og:title", content: "Career � VGE Jobs" },
      { property: "og:description", content: "Join a team that ships premium digital experiences." },
    ],
  }),
  component: Career,
});

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z.string().trim().min(6, "Phone number is required").max(20),
  portfolio: z.string().trim().url("Please enter a valid URL").optional().or(z.literal("")),
  message: z.string().trim().max(1500).optional(),
});

type FieldErrors = Partial<Record<keyof z.infer<typeof schema> | 'resume', string>>;

function Career() {
  // Dedicated slug route handles rendering the apply page at `/career/:slug`.

  return (
    <Layout>
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 mesh-bg opacity-50 pointer-events-none" />
        <div className="absolute inset-0 grid-bg pointer-events-none" />

        <div className="absolute right-0 top-0 bottom-0 w-1/2 pointer-events-none overflow-hidden hidden lg:block">
          <img
            src="/src/assets/career.jpg"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover opacity-25"
            style={{
              maskImage: "linear-gradient(to right, transparent 0%, black 50%)",
              WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 50%)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/50 to-transparent" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs uppercase tracking-[0.25em] text-primary font-medium mb-7">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              We're hiring
            </span>

            <h1 className="text-5xl md:text-7xl font-display font-semibold tracking-tight leading-[0.93] mb-6">
              Build the <span className="text-gradient-primary">future</span> with us.
            </h1>

            <p className="text-muted-foreground text-lg leading-relaxed max-w-lg">
              We're always looking for creative, self-driven team players to join VGE Jobs. Check out our current openings below and fill out an application to get started with your hiring.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap gap-3 mt-10"
          >
            {[
              { v: `${jobs.length}`, l: "Open Roles" },
              { v: "Hybrid / On-site", l: "Work Mode" },
              { v: "Fresher � Senior", l: "Experience" },
            ].map((s) => (
              <div key={s.l} className="glass rounded-2xl px-5 py-3 flex items-center gap-3">
                <span className="text-lg font-display font-semibold text-gradient-primary">{s.v}</span>
                <span className="text-xs text-muted-foreground uppercase tracking-wider">{s.l}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="relative pb-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-center gap-4 mb-8">
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground font-medium">Open Positions</p>
            <div className="flex-1 h-px bg-white/8" />
            <p className="text-xs text-muted-foreground">{jobs.length} roles</p>
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="space-y-3"
          >
            {jobs.map((job, i) => {
              const Icon = job.icon;
              return (
                <motion.div key={job.slug} variants={fadeUp}>
                  <div className="group flex items-center gap-5 md:gap-7 glass rounded-2xl p-5 md:p-7 hover:border-primary/30 hover:bg-white/[0.03] transition-all duration-300">
                    <div className="shrink-0 flex flex-col items-center gap-2">
                      <span className="text-[10px] text-muted-foreground/60 font-mono tabular-nums">0{i + 1}</span>
                      <div className="w-12 h-12 rounded-xl glass flex items-center justify-center group-hover:bg-primary/10 group-hover:border-primary/30 transition-all duration-300">
                        <Icon size={18} className="text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                      </div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                        <h3 className="text-xl md:text-2xl font-display font-semibold group-hover:text-gradient-primary transition-all duration-300">
                          {job.title}
                        </h3>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wider glass text-muted-foreground">
                          {job.type}
                        </span>
                      </div>

                      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-1 mb-3">
                        {job.tagline}
                      </p>

                      <div className="flex items-center gap-4 flex-wrap">
                        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <MapPin size={11} /> {job.location}
                        </span>
                        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Clock size={11} /> {job.experience}
                        </span>
                        <div className="hidden md:flex gap-1.5 flex-wrap">
                          {job.skills.slice(0, 3).map((s) => (
                            <span key={s} className="px-2.5 py-0.5 rounded-full text-[10px] bg-white/5 border border-white/8 text-muted-foreground">
                              {s}
                            </span>
                          ))}
                          {job.skills.length > 3 && (
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] bg-white/5 border border-white/8 text-muted-foreground">
                              +{job.skills.length - 3} more
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <Link
                      to="/career/$slug"
                      params={{ slug: job.slug }}
                      className="w-11 h-11 rounded-full glass flex items-center justify-center group-hover:bg-primary/15 group-hover:border-primary/40 group-hover:scale-110 transition-all duration-300"
                    >
                      <ArrowUpRight size={16} className="group-hover:text-primary transition-colors duration-300" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-10 glass-strong rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center gap-6"
          >
            <div className="w-14 h-14 shrink-0 rounded-2xl bg-[image:var(--gradient-primary)] flex items-center justify-center pulse-glow">
              <span className="text-2xl">??</span>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-primary mb-1 font-medium">Our Culture</p>
              <p className="font-display font-semibold text-xl mb-1">No silos. No politics. Just talent meeting taste.</p>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xl">
                We move fast, ship beautiful work and back each other up. Whether you're a fresher finding your footing or a seasoned pro � if you care deeply about craft, you belong here.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}

export function CareerApplyPage({ job }: { job: Job }) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeError, setResumeError] = useState<string | undefined>(undefined);

  useEffect(() => {
    setSubmitted(false);
  }, [job.slug]);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);

    const parsed = schema.safeParse({
      name: fd.get("name"),
      email: fd.get("email"),
      phone: fd.get("phone"),
      portfolio: fd.get("portfolio") || "",
      message: fd.get("message"),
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
        <div className="mx-auto max-w-7xl px-6">
          <Link
            to="/career"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft size={16} /> Back to open roles
          </Link>

          <div className="mt-8 glass rounded-3xl p-8 md:p-10">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-3xl">
                <p className="text-xs uppercase tracking-[0.3em] text-primary font-medium mb-3">Apply for this role</p>
                <h1 className="text-4xl md:text-5xl font-display font-semibold tracking-tight mb-5">{job.title}</h1>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">{job.tagline}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <span className="rounded-full bg-primary/10 px-4 py-2 text-xs uppercase tracking-[0.25em] text-primary font-medium">{job.department}</span>
                <span className="rounded-full bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.25em] text-muted-foreground">{job.type}</span>
                <span className="rounded-full bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.25em] text-muted-foreground">{job.location}</span>
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl glass p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-3">Work mode</p>
                <p className="font-semibold text-sm">{job.workMode}</p>
              </div>
              <div className="rounded-3xl glass p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-3">Experience</p>
                <p className="font-semibold text-sm">{job.experience}</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#apply-form"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Apply now
              </a>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-3 text-sm text-muted-foreground">
                <Briefcase size={16} /> {job.salary ?? "Competitive salary"}
              </span>
            </div>
          </div>

          <div className="mt-10 grid gap-10 xl:grid-cols-[1.3fr_0.95fr]">
            <div className="space-y-8">
              <section className="glass rounded-3xl p-8">
                <h2 className="text-2xl font-semibold mb-4">About the role</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">{job.description}</p>
              </section>

              <section className="glass rounded-3xl p-8">
                <h2 className="text-2xl font-semibold mb-4">Responsibilities</h2>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  {job.responsibilities.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-1 text-primary">�</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="glass rounded-3xl p-8">
                <h2 className="text-2xl font-semibold mb-4">Requirements</h2>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  {job.requirements.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-1 text-primary">�</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <aside className="space-y-6">
              <div className="glass rounded-3xl p-8">
                <h2 className="text-2xl font-semibold mb-3">What you�ll bring</h2>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map((skill) => (
                    <span key={skill} className="rounded-full bg-white/5 px-3 py-2 text-xs text-muted-foreground">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div id="apply-form" className="glass rounded-3xl p-8">
                <h2 className="text-2xl font-semibold mb-4">Apply for this job</h2>
                <form onSubmit={onSubmit} className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field name="name" label="Full Name" placeholder="Your full name" error={fieldErrors.name} required />
                    <Field name="email" label="Email" placeholder="name@example.com" type="email" error={fieldErrors.email} required />
                  </div>

                  <Field name="phone" label="Phone" placeholder="+91 12345 67890" error={fieldErrors.phone} required />
                  <Field name="portfolio" label="Portfolio URL" placeholder="https://" type="url" error={fieldErrors.portfolio} />
                  <Field name="message" label="Message" textarea placeholder="Why are you a great fit?" error={fieldErrors.message} />

                  <ResumeUpload file={resumeFile} onFile={setResumeFile} error={resumeError} />

                  <button
                    type="submit"
                    className="w-full rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    {submitting ? "Sending application..." : submitted ? "Application sent" : "Submit application"}
                  </button>
                </form>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </Layout>
  );
}

function ResumeUpload({ file, onFile, error }: { file: File | null; onFile: (f: File | null) => void; error?: string }) {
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
      <span className="block text-xs text-muted-foreground uppercase tracking-wider">Resume / CV</span>
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`relative cursor-pointer rounded-2xl border-2 border-dashed transition-all duration-300 p-6 flex flex-col items-center justify-center gap-2 text-center
          ${dragging ? "border-primary bg-primary/10 scale-[1.01]" : error ? "border-red-500/50 bg-red-500/5" : "border-white/10 hover:border-primary/40 hover:bg-white/3"}`}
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
            <CheckCircle2 size={22} className="text-primary" />
            <p className="text-sm font-medium text-foreground">{file.name}</p>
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
            <Upload size={22} className="text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              <span className="text-primary font-medium">Click to upload</span> or drag & drop
            </p>
            <p className="text-xs text-muted-foreground/60">PDF, DOC, DOCX � max 5 MB</p>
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
}

function Field({ name, label, type = "text", placeholder, textarea = false, error, required }: FieldProps) {
  const base =
    "w-full px-4 py-3 rounded-2xl bg-white/5 border text-sm placeholder:text-muted-foreground/40 focus:outline-none transition-all duration-200";
  const borderCls = error
    ? "border-red-500/50 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
    : "border-white/10 focus:border-primary focus:ring-2 focus:ring-primary/20";

  return (
    <div className="space-y-1.5">
      <label className="block">
        <span className="block text-xs text-muted-foreground uppercase tracking-wider mb-1.5">
          {label}{required && <span className="text-primary ml-0.5">*</span>}
        </span>
        {textarea ? (
          <textarea
            name={name}
            rows={4}
            maxLength={1500}
            placeholder={placeholder}
            className={`${base} ${borderCls} resize-none`}
          />
        ) : (
          <input
            name={name}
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
    description:
      "We have immediate requirements for an SEO Expert profile. We welcome freshers with strong fundamentals and experienced candidates alike. If you understand how search engines think and you love turning data into visibility � this role is for you.",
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
      "Proficiency in English � spoken and written",
      "Ability to work independently and meet deadlines",
      "Freshers with demonstrable projects or certifications are welcome",
    ],
    skills: ["SEO Tools", "Google Search Console", "Ahrefs / SEMrush", "Content Strategy", "Analytics", "English Proficiency"],
    icon: Briefcase,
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
    description:
      "We have immediate openings for Web Developers. We welcome freshers with solid foundations and experienced engineers. If you enjoy turning ideas into working software that people love to use � we want to hear from you.",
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
    icon: Briefcase,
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
    tagline: "Where design meets engineering � craft the interfaces people remember.",
    description:
      "We have immediate openings for a Front-End Developer / Front-End Designer. We welcome freshers with strong fundamentals and experienced candidates. If you live at the intersection of design and code and obsess over every pixel and interaction � this is your role.",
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
      "Good communication skills � written and spoken English",
      "Good analytical skills and attention to detail",
      "Ability to translate design mockups into working code",
      "Eagerness to learn and grow in a fast-moving team",
    ],
    skills: ["HTML", "CSS", "JavaScript", "jQuery", "React", "Figma", "English (Spoken)", "English (Written)"],
    icon: Briefcase,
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
    description:
      "We have immediate openings for Graphic Designers. We welcome freshers with a strong portfolio and experienced designers. If you think visually, love building brand systems and get excited about both digital and print � join us.",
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
    icon: Briefcase,
  },
];