import { profile } from "../../data/profile";
import { SocialIcon } from "../ui/Icons";

export function Footer() {
  return (
    <footer className="border-t border-line py-10 text-center">
      <div className="mb-4 flex justify-center gap-3">
        {profile.socials.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="grid size-10 place-items-center rounded-full border border-line transition hover:-translate-y-1 hover:bg-white/10">
            <SocialIcon icon={s.icon} size={16} />
          </a>
        ))}
      </div>
      <p className="text-sm text-muted">Copyright © {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
    </footer>
  );
}
