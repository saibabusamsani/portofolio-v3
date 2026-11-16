import { motion, type Variants } from "framer-motion";
import { Code2, Database, Radio, Smartphone, Wrench, type LucideIcon } from "lucide-react";
import { marqueeSkills, skillGroups } from "../../data/skills";
import type { SkillGroup } from "../../types";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { SpotlightCard } from "../ui/SpotlightCard";

const icons: Record<SkillGroup["icon"], LucideIcon> = {
  smartphone: Smartphone, code: Code2, database: Database, radio: Radio, wrench: Wrench,
};

const list: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.25 } } };
const chip: Variants = {
  hidden: { opacity: 0, y: 14, scale: 0.8 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 260, damping: 18 } },
};

function MarqueeRow({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <div className={`flex w-max gap-4 hover:[animation-play-state:paused] ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}>
        {[...items, ...items].map((s, i) => (
          <span key={i} className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-lg font-medium whitespace-nowrap backdrop-blur-md">
            <span className="size-2 rounded-full bg-linear-to-r from-brand-a to-brand-b shadow-[0_0_12px_var(--color-brand-a)]" />
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden bg-surface/40">
      <div className="pointer-events-none absolute top-1/4 -left-32 size-96 animate-blob rounded-full bg-brand-b/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 size-96 animate-blob rounded-full bg-brand-a/20 blur-3xl [animation-delay:-7s]" />

      <div className="section relative">
        <SectionHeading title="Skills" subtitle="Tools and technologies I use to build and ship mobile apps." />

        <Reveal className="mb-16 space-y-4">
          <MarqueeRow items={marqueeSkills} />
          <MarqueeRow items={[...marqueeSkills].reverse()} reverse />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => {
            const Icon = icons[g.icon];
            return (
              <Reveal key={g.title} delay={i * 0.08} className={i === 0 ? "lg:col-span-2" : ""}>
                <SpotlightCard>
                  <div className="mb-5 flex items-center gap-4">
                    <span className="grid size-12 place-items-center rounded-xl bg-linear-to-br from-brand-a to-brand-b shadow-lg shadow-brand-a/30 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                      <Icon size={22} />
                    </span>
                    <div>
                      <h3 className="text-xl font-semibold">{g.title}</h3>
                      <p className="text-xs text-muted">{g.items.length} technologies</p>
                    </div>
                  </div>
                  <motion.div variants={list} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} className="flex flex-wrap gap-2">
                    {g.items.map((item) => (
                      <motion.span
                        key={item}
                        variants={chip}
                        whileHover={{ y: -3, scale: 1.06 }}
                        className="cursor-default rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm transition-colors hover:border-transparent hover:bg-linear-to-r hover:from-brand-a/70 hover:to-brand-b/70"
                      >
                        {item}
                      </motion.span>
                    ))}
                  </motion.div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
