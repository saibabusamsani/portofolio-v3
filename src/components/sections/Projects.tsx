import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Smartphone } from "lucide-react";
import { useState } from "react";
import { projects } from "../../data/projects";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function Projects() {
  const [index, setIndex] = useState(0);
  const p = projects[index];

  return (
    <section id="projects" className="bg-surface/60">
      <div className="section">
        <SectionHeading title="Projects" />

        <div className="mb-8 flex justify-center gap-2 overflow-x-auto pb-2" role="tablist">
          {projects.map((pr, i) => (
            <button key={pr.name} role="tab" aria-selected={i === index} onClick={() => setIndex(i)} className="relative shrink-0 rounded-lg px-5 py-2 text-sm font-medium">
              {i === index && <motion.span layoutId="project-tab" className="absolute inset-0 rounded-lg bg-linear-to-r from-brand-a to-brand-b" />}
              <span className="relative">Project {i + 1}</span>
            </button>
          ))}
        </div>

        <Reveal>
        <AnimatePresence mode="wait">
          <motion.article
            key={p.name}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.35 }}
            className="mx-auto grid max-w-5xl items-center gap-8 rounded-2xl border border-brand-a/50 bg-bg p-6 md:grid-cols-[300px_1fr] md:p-10 *:min-w-0"
          >
            <div className="grid aspect-square place-items-center overflow-hidden rounded-2xl bg-linear-to-br from-brand-a/40 to-brand-b/40">
              {p.image ? <img src={p.image} alt={p.name} className="size-full object-contain p-6" /> : <Smartphone size={96} className="opacity-80" />}
            </div>

            <div>
              <h3 className="text-2xl font-bold md:text-3xl">{p.name}</h3>
              <p className="mb-3 gradient-text font-medium">{p.tag}</p>
              <p className="mb-4 text-muted">{p.description}</p>
              <ul className="mb-5 list-disc space-y-1.5 pl-5 text-sm text-muted">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
              <div className="mb-5 flex flex-wrap gap-2">
                {p.stack.map((s) => <span key={s} className="rounded-md bg-white px-2.5 py-1 text-xs text-bg">{s}</span>)}
              </div>
              <div className="flex flex-wrap gap-3">
                {p.links?.map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-white/40 px-4 py-2 text-sm transition hover:bg-white/10">
                    <ExternalLink size={14} /> {l.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}
