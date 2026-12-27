import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState, type MouseEvent } from "react";
import { navItems, profile } from "../../data/profile";
import { useActiveSection } from "../../hooks/useActiveSection";
import { SocialIcon } from "../ui/Icons";

const ids = navItems.map((n) => n.href.slice(1));

export function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(ids);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu first, then scroll: scrolling while it collapses gets cancelled on mobile.
  const goTo = (href: string) => (e: MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    window.setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      window.history.pushState(null, "", href);
    }, 350);
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? "bg-bg/90 py-3 backdrop-blur" : "py-5"}`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5">
        <a href="#home" className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-full bg-linear-to-r from-brand-a to-brand-b text-sm font-bold">{profile.initials}</span>
          <span className="text-xl font-semibold">portfolio</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {navItems.map((n) => (
            <li key={n.href}>
              <a href={n.href} className={`text-sm transition-colors hover:text-white ${active === n.href.slice(1) ? "text-white" : "text-muted"}`}>
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-4 md:flex">
          {profile.socials.filter((s) => s.icon !== "mail").map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="grid size-9 place-items-center rounded-full border border-line transition hover:scale-110 hover:bg-white/10">
              <SocialIcon icon={s.icon} size={16} />
            </a>
          ))}
          <a href="#connect" className="rounded-full border border-white px-5 py-2 text-sm font-medium transition hover:bg-white hover:text-bg">Let’s Connect</a>
        </div>

        <button className="md:hidden" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden md:hidden">
            <ul className="flex max-h-[70vh] flex-col gap-4 overflow-y-auto px-5 py-5">
              {[...navItems, { label: "Let’s Connect", href: "#connect" }].map((n) => (
                <li key={n.href}><a href={n.href} onClick={goTo(n.href)} className="text-lg">{n.label}</a></li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
