import { GraduationCap } from "lucide-react";
import { education, experiences } from "../../data/experience";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="section">
      <SectionHeading title="Experience" />
      <ol className="relative mx-auto max-w-3xl border-l-2 border-line pl-8">
        {experiences.map((e, i) => (
          <Reveal key={e.company} delay={i * 0.1} className="relative mb-12">
            <span className="absolute top-1.5 -left-[2.65rem] size-4 rounded-full bg-linear-to-r from-brand-a to-brand-b ring-4 ring-bg" />
            <p className="text-sm text-muted">{e.period}</p>
            <h3 className="text-2xl font-semibold">{e.role}</h3>
            <p className="mb-3 gradient-text font-medium">{e.company} · {e.location}</p>
            <ul className="list-disc space-y-2 pl-5 text-muted">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </Reveal>
        ))}
      </ol>

      <div className="mx-auto mt-6 grid max-w-3xl gap-4 sm:grid-cols-2">
        {education.map((ed, i) => (
          <Reveal key={ed.degree} delay={i * 0.1}>
            <div className="h-full rounded-2xl border border-line bg-surface p-5">
              <GraduationCap className="mb-3 text-brand-a" />
              <h4 className="font-semibold">{ed.degree}</h4>
              <p className="text-sm text-muted">{ed.school}</p>
              <p className="mt-2 text-xs text-muted">{ed.period} · {ed.note}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
