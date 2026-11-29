import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { z } from "zod";
import { ArrowUpRight, Download, Github, Linkedin, Mail, MapPin, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import cv from "@/assets/cv.pdf.asset.json";
import { education, experience, profile, projects, skills, type Project } from "@/lib/portfolio";

const TITLE = "Phan Minh Hai — Flutter Developer in Hanoi";
const DESC = "Flutter developer building fast, reliable cross-platform apps with Firebase, Provider and REST APIs. See experience, projects and get in touch.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org", "@type": "Person", name: profile.name, jobTitle: profile.title,
        email: profile.email, address: { "@type": "PostalAddress", addressLocality: "Hanoi", addressCountry: "VN" },
        sameAs: [profile.github, profile.linkedin],
        alumniOf: education.school,
      }),
    }],
  }),
  component: Index,
});

const nav = [["experience", "Experience"], ["projects", "Projects"], ["skills", "Skills"], ["contact", "Contact"]] as const;

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <a href="#top" className="font-display text-lg font-semibold">PMH<span className="text-primary">.</span></a>
        <nav className="hidden gap-8 md:flex" aria-label="Main">
          {nav.map(([id, l]) => <a key={id} href={`#${id}`} className="text-sm text-muted-foreground transition-colors hover:text-foreground">{l}</a>)}
        </nav>
        <Button asChild size="sm" variant="outline" className="hidden md:inline-flex"><a href={cv.url} download>Résumé</a></Button>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 border-t border-border px-6 py-4 md:hidden" aria-label="Mobile">
          {nav.map(([id, l]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="py-2 text-muted-foreground">{l}</a>)}
        </nav>
      )}
    </header>
  );
}

function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const bounds = element.getBoundingClientRect();
    setVisible(bounds.top < window.innerHeight && bounds.bottom > 0);

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(16px)",
        transition: visible ? "opacity 600ms ease-out, transform 600ms ease-out" : "none",
        transitionDelay: visible ? `${delay}s` : "0s",
      }}
    >
      {children}
    </div>
  );
}

function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-5xl px-6 py-24">
      <Reveal>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">{title}</h2>
      </Reveal>
      <div className="mt-12">{children}</div>
    </section>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return <span className="rounded-full border border-border bg-secondary px-3 py-1 font-mono text-xs text-muted-foreground">{children}</span>;
}

const schema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  message: z.string().trim().min(10, "Message should be at least 10 characters").max(1000),
});

function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const r = schema.safeParse(Object.fromEntries(new FormData(e.currentTarget)));
    if (!r.success) {
      const errs: Record<string, string> = {};
      r.error.issues.forEach((i) => { errs[String(i.path[0])] = i.message; });
      setErrors(errs); return;
    }
    setErrors({});
    const body = `${r.data.message}\n\n— ${r.data.name} (${r.data.email})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Hello from ${r.data.name}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }
  return (
    <form onSubmit={submit} noValidate className="space-y-4 rounded-2xl border border-border bg-card p-6 md:p-8">
      {(["name", "email"] as const).map((f) => (
        <div key={f}>
          <label htmlFor={f} className="mb-2 block text-sm capitalize">{f}</label>
          <Input id={f} name={f} type={f === "email" ? "email" : "text"} maxLength={f === "email" ? 255 : 100} />
          {errors[f] && <p className="mt-1 text-sm text-destructive">{errors[f]}</p>}
        </div>
      ))}
      <div>
        <label htmlFor="message" className="mb-2 block text-sm">Message</label>
        <Textarea id="message" name="message" rows={5} maxLength={1000} />
        {errors["message"] && <p className="mt-1 text-sm text-destructive">{errors["message"]}</p>}
      </div>
      <Button type="submit" className="w-full">Send message</Button>
      {sent && <p className="text-center text-sm text-muted-foreground">Your email app should open with the message ready to send.</p>}
    </form>
  );
}

function Index() {
  const [active, setActive] = useState<Project | null>(null);
  return (
    <div id="top" className="min-h-screen">
      <Header />
      <main>
        <section className="bg-glow">
          <div className="mx-auto max-w-5xl px-6 pb-24 pt-24 md:pt-36">
            <div className="grid items-center gap-12 md:grid-cols-[minmax(0,1fr)_16rem] lg:grid-cols-[minmax(0,1fr)_18rem]">
              <div>
                <Reveal>
                  <p className="eyebrow flex items-center gap-2"><MapPin className="h-3.5 w-3.5" />{profile.location} · Open to work</p>
                  <h1 className="mt-6 font-display text-5xl font-bold tracking-tight lg:text-7xl">{profile.name}</h1>
                  <p className="mt-3 font-display text-2xl text-primary md:text-3xl">{profile.title}</p>
                </Reveal>
                <Reveal delay={0.1}>
                  <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">{profile.summary}</p>
                </Reveal>
                <Reveal delay={0.2}>
                  <div className="mt-10 flex flex-wrap gap-3">
                    <Button asChild size="lg"><a href={cv.url} download><Download />Download CV</a></Button>
                    <Button asChild size="lg" variant="outline"><a href="#contact"><Mail />Contact me</a></Button>
                  </div>
                </Reveal>
              </div>
              <Reveal delay={0.3} className="mx-auto md:mx-0">
                <div className="rounded-full border border-primary/30 bg-primary/5 p-2">
                  <img
                    src={profile.avatar}
                    alt={`${profile.name} avatar`}
                    className="h-56 w-56 rounded-full object-cover md:h-64 md:w-64 lg:h-72 lg:w-72"
                  />
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.3}>
              <dl className="mt-16 grid max-w-xl grid-cols-3 gap-6 border-t border-border pt-8">
              {[["20%+", "faster app response"], ["10+", "features shipped"], ["2", "solo apps on GitHub"]].map(([n, l]) => (
                <div key={l}><dt className="font-display text-3xl font-semibold">{n}</dt><dd className="mt-1 text-sm text-muted-foreground">{l}</dd></div>
              ))}
              </dl>
            </Reveal>
          </div>
        </section>

        <Section id="experience" eyebrow="01 · Experience" title="Where I've shipped">
          <ol className="relative border-l border-border">
            {experience.map((x) => (
              <li key={x.company} className="mb-12 ml-8">
                <span className="absolute -left-1.75 mt-1.5 h-3.5 w-3.5 rounded-full border-2 border-primary bg-background" />
                <Reveal delay={0.1}>
                  <p className="font-mono text-xs text-muted-foreground">{x.period}</p>
                  <h3 className="mt-2 font-display text-xl font-semibold">{x.role} · <span className="text-primary">{x.company}</span></h3>
                  <p className="mt-1 text-muted-foreground">{x.project}</p>
                  <ul className="mt-5 space-y-3">
                    {x.points.map((p) => <li key={p} className="flex gap-3 leading-relaxed"><span className="mt-2.5 h-1 w-3 shrink-0 bg-primary" />{p}</li>)}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-2">{x.stack.map((s) => <Tag key={s}>{s}</Tag>)}</div>
                </Reveal>
              </li>
            ))}
            <li className="ml-8">
              <span className="absolute -left-1.75 mt-1.5 h-3.5 w-3.5 rounded-full border-2 border-border bg-background" />
              <Reveal delay={0.1}>
                <p className="font-mono text-xs text-muted-foreground">{education.period}</p>
                <h3 className="mt-2 font-display text-xl font-semibold">{education.degree}</h3>
                <p className="mt-1 text-muted-foreground">{education.school} · {education.extra}</p>
              </Reveal>
            </li>
          </ol>
        </Section>

        <Section id="projects" eyebrow="02 · Projects" title="Things I built end-to-end">
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((p, index) => (
              <Reveal key={p.slug} delay={index * 0.1}>
                <button onClick={() => setActive(p)} className="group w-full rounded-2xl border border-border bg-card p-7 text-left transition-all hover:-translate-y-1 hover:border-primary/50">
                  <div className="flex items-start justify-between">
                    <p className="font-mono text-xs text-muted-foreground">{p.period}</p>
                    <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-primary" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-semibold">{p.name}</h3>
                  <p className="mt-2 text-muted-foreground">{p.tagline}</p>
                  <div className="mt-6 flex flex-wrap gap-2">{p.stack.slice(0, 4).map((s) => <Tag key={s}>{s}</Tag>)}</div>
                </button>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="skills" eyebrow="03 · Skills" title="Toolkit">
          <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((g, index) => (
              <Reveal key={g.group} delay={index * 0.1} className="bg-background p-6">
                <h3 className="eyebrow">{g.group}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">{g.items.map((i) => <li key={i}><Tag>{i}</Tag></li>)}</ul>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="contact" eyebrow="04 · Contact" title="Let's build something">
          <div className="grid gap-10 md:grid-cols-2">
            <Reveal className="space-y-6">
              <p className="text-lg leading-relaxed text-muted-foreground">Hiring for a Flutter role or need a mobile app built? Send a note — I usually reply within a day.</p>
              <ul className="space-y-4">
                <li><a href={`mailto:${profile.email}`} className="flex items-center gap-3 hover:text-primary"><Mail className="h-5 w-5" />{profile.email}</a></li>
                <li><a href={profile.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-primary"><Github className="h-5 w-5" />GitHub</a></li>
                <li><a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-primary"><Linkedin className="h-5 w-5" />LinkedIn</a></li>
              </ul>
            </Reveal>
            <Reveal delay={0.1}><ContactForm /></Reveal>
          </div>
        </Section>
      </main>
      <footer className="border-t border-border py-8 text-center font-mono text-xs text-muted-foreground">© 2026 {profile.name}</footer>

      <Dialog open={!!active} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent className="max-w-lg">
          {active && (<>
            <DialogHeader>
              <p className="font-mono text-xs text-muted-foreground">{active.period} · Solo project</p>
              <DialogTitle className="font-display text-2xl">{active.name}</DialogTitle>
              <DialogDescription>{active.overview}</DialogDescription>
            </DialogHeader>
            <ul className="space-y-3 text-sm">
              {active.highlights.map((h) => <li key={h} className="flex gap-3"><span className="mt-2 h-1 w-3 shrink-0 bg-primary" />{h}</li>)}
            </ul>
            <div className="flex flex-wrap gap-2">{active.stack.map((s) => <Tag key={s}>{s}</Tag>)}</div>
            <Button asChild variant="outline"><a href={active.github} target="_blank" rel="noreferrer"><Github />View on GitHub</a></Button>
          </>)}
        </DialogContent>
      </Dialog>
    </div>
  );
}
