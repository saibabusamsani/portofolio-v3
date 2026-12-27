import { motion } from "framer-motion";
import { Download, MapPin } from "lucide-react";
import { profile } from "../../data/profile";
import { useTyping } from "../../hooks/useTyping";
import { CountUp } from "../ui/CountUp";

export function Hero() {
  const role = useTyping(profile.roles);
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="pointer-events-none absolute -top-24 -left-24 size-96 animate-blob rounded-full bg-brand-a/25 blur-3xl" />
      <div className="pointer-events-none absolute right-0 bottom-0 size-96 animate-blob rounded-full bg-brand-b/25 blur-3xl [animation-delay:-6s]" />

      <div className="section relative grid items-center gap-10 pt-32 md:grid-cols-[1.5fr_1fr] md:pt-36">
        <motion.div className="min-w-0" initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
          <span className="inline-block rounded-lg border border-white/50 bg-linear-to-r from-brand-a/50 to-brand-b/50 px-3 py-1 text-sm">Welcome to my Portfolio</span>
          <h1 className="mt-4 text-4xl font-bold sm:text-5xl md:text-7xl">{profile.name}</h1>
          <p className="mt-2 text-2xl font-bold text-muted sm:text-3xl md:text-4xl">
            {"{ "}<span className="gradient-text">{role || "\u00a0"}</span><span className="animate-pulse">|</span>{" }"}
          </p>
          <p className="mt-6 flex items-center gap-2 text-sm text-muted"><MapPin size={16} /> {profile.location}</p>
          <p className="mt-4 max-w-xl leading-relaxed text-muted">{profile.summary}</p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#connect" className="rounded-full bg-white px-7 py-3 font-medium text-bg transition hover:scale-105">Let’s Connect</a>
            <a href="/saibabusamsani_reactnative_developer_resume.pdf" download className="flex items-center gap-2 rounded-full border border-white/40 px-7 py-3 transition hover:bg-white/10"><Download size={18} /> Resume</a>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-3 gap-4">
            {profile.stats.map((s) => (
              <div key={s.label}>
                <dt className="text-3xl font-bold gradient-text"><CountUp to={s.value} suffix={s.suffix} /></dt>
                <dd className="text-xs text-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        {/* Profile photo: replace public/profile.jpg. Shows above the name on mobile. */}
        <motion.div className="order-first md:order-last" initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.3 }}>
          <div className="mx-auto size-48 rounded-full bg-linear-to-br from-brand-a to-brand-b p-1.5 shadow-2xl sm:size-64 md:size-80">
            <img src="/profile.jpg" alt={profile.name} className="size-full rounded-full object-cover" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
