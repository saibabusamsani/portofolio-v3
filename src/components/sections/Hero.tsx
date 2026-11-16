import { motion } from "framer-motion";
import { Download, MapPin } from "lucide-react";
import { profile } from "../../data/profile";
import { useTyping } from "../../hooks/useTyping";
import { CountUp } from "../ui/CountUp";

const bars = [70, 45, 85, 55];

/** Decorative phone mockup. Replace with an <img> of your own if you prefer. */
function PhoneMockup() {
  return (
    <div className="relative mx-auto w-64 animate-float">
      <div className="absolute -inset-6 rounded-full bg-linear-to-r from-brand-a to-brand-b opacity-30 blur-3xl" />
      <div className="relative rounded-[2.5rem] border-4 border-white/20 bg-surface p-4 shadow-2xl">
        <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-white/20" />
        <div className="mb-3 rounded-2xl bg-linear-to-r from-brand-a to-brand-b p-4">
          <p className="text-xs opacity-80">Heart rate</p>
          <p className="text-3xl font-bold">72 <span className="text-sm font-normal">bpm</span></p>
        </div>
        <div className="space-y-3 rounded-2xl bg-white/5 p-4">
          {bars.map((w, i) => (
            <motion.div key={i} initial={{ width: 0 }} animate={{ width: `${w}%` }} transition={{ delay: 0.8 + i * 0.15, duration: 0.9 }} className="h-2 rounded-full bg-white/40" />
          ))}
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {["BLE", "Video", "Sync"].map((t) => <span key={t} className="rounded-xl bg-white/5 py-3 text-center text-xs">{t}</span>)}
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  const role = useTyping(profile.roles);
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="pointer-events-none absolute -top-24 -left-24 size-96 animate-blob rounded-full bg-brand-a/25 blur-3xl" />
      <div className="pointer-events-none absolute right-0 bottom-0 size-96 animate-blob rounded-full bg-brand-b/25 blur-3xl [animation-delay:-6s]" />

      <div className="section relative grid items-center gap-12 pt-36 md:grid-cols-[1.2fr_1fr]">
        <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
          <span className="inline-block rounded-lg border border-white/50 bg-linear-to-r from-brand-a/50 to-brand-b/50 px-3 py-1 text-sm">Welcome to my Portfolio</span>
          <h1 className="mt-4 text-5xl font-bold md:text-7xl">{profile.name}</h1>
          <p className="mt-2 text-3xl font-bold text-muted md:text-4xl">
            {"{ "}<span className="gradient-text">{role || "\u00a0"}</span><span className="animate-pulse">|</span>{" }"}
          </p>
          <p className="mt-6 flex items-center gap-2 text-sm text-muted"><MapPin size={16} /> {profile.location}</p>
          <p className="mt-4 max-w-xl leading-relaxed text-muted">{profile.summary}</p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#connect" className="rounded-full bg-white px-7 py-3 font-medium text-bg transition hover:scale-105">Let’s Connect</a>
            <a href="/resume.pdf" download className="flex items-center gap-2 rounded-full border border-white/40 px-7 py-3 transition hover:bg-white/10"><Download size={18} /> Resume</a>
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

        <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.3 }}>
          <PhoneMockup />
        </motion.div>
      </div>
    </section>
  );
}
