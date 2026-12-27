import { AnimatePresence, motion } from "framer-motion";
import { Mail, MapPin, Send } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { profile } from "../../data/profile";
import { Reveal } from "../ui/Reveal";

const field = "w-full rounded-full border border-white/50 bg-white/10 px-5 py-3 placeholder:text-white/70 transition focus:bg-white focus:text-bg focus:placeholder:text-bg/60 focus:outline-none";

const validate: Record<string, (v: string) => string> = {
  first_name: (v) => (v ? "" : "Enter your first name"),
  last_name: (v) => (v ? "" : "Enter your last name"),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Enter a valid email address"),
  phone: (v) => (!v || /^[6-9]\d{9}$/.test(v) ? "" : "Enter a valid 10-digit mobile number"),
  message: (v) => (v ? "" : "Enter your message"),
};

/** Error text that slides down from the top. */
function FieldError({ text }: { text?: string }) {
  return (
    <AnimatePresence>
      {text && (
        <motion.p role="alert" initial={{ opacity: 0, height: 0, y: -12 }} animate={{ opacity: 1, height: "auto", y: 0 }} exit={{ opacity: 0, height: 0, y: -12 }} transition={{ duration: 0.3 }} className="overflow-hidden px-4 pt-1 text-sm text-yellow-200">
          {text}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

export function Contact() {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Clear a field's error as soon as the person edits it.
  const onInput = (e: FormEvent<HTMLFormElement>) => {
    const { name } = e.target as HTMLInputElement;
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.current) return;
    const formData = new FormData(form.current);
    const found = Object.fromEntries(
      Object.entries(validate).map(([name, check]) => [name, check(String(formData.get(name) ?? "").trim())]),
    );
    setErrors(found);
    const firstBad = Object.keys(found).find((name) => found[name]);
    if (firstBad) return void form.current.querySelector<HTMLElement>(`[name="${firstBad}"]`)?.focus();
    // Web3Forms access keys are meant to be used in front-end code.
    formData.append("access_key", "c5c148c9-b5f0-4833-8722-5828085990e8");
    formData.append("subject", "Job Notification from Portfolio");
    formData.append("from_name", "Saibabu Portfolio");

    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body: formData });
      const data = await response.json();
      if (!data.success) throw new Error(data.message);
      setStatus("sent");
      toast.success("Message sent successfully!");
      form.current.reset();
    } catch (error) {
      console.error("Contact form error:", error);
      setStatus("idle");
      toast.error(`Message failed to send. Please email ${profile.email} directly.`);
    }
  };

  return (
    <section id="connect" className="px-3 py-10">
      <div className="mx-auto max-w-6xl rounded-[3rem] bg-linear-to-r from-brand-a to-brand-b">
        <div className="grid items-center gap-10 p-8 md:grid-cols-2 md:p-14">
          <Reveal className="min-w-0">
            <h2 className="mb-4 text-4xl font-bold">Get In Touch</h2>
            <p className="mb-8 text-white/80">Have a mobile project or role in mind? Send a message and I’ll get back to you.</p>
            <p className="mb-3 flex items-center gap-3"><Mail size={18} /> <a href={`mailto:${profile.email}`} className="min-w-0 break-all hover:underline">{profile.email}</a></p>
            <p className="flex items-center gap-3"><MapPin size={18} /> {profile.location}</p>
          </Reveal>

          <Reveal delay={0.15} className="min-w-0">
            <form ref={form} noValidate onInput={onInput} onSubmit={onSubmit} className="grid items-start gap-4 sm:grid-cols-2">
              <div>
                <input className={field} name="first_name" placeholder="First name" />
                <FieldError text={errors.first_name} />
              </div>
              <div>
                <input className={field} name="last_name" placeholder="Last name" />
                <FieldError text={errors.last_name} />
              </div>
              <div>
                <input className={field} type="email" name="email" placeholder="Email" />
                <FieldError text={errors.email} />
              </div>
              <div>
                <input className={field} type="tel" name="phone" placeholder="Mobile number" inputMode="numeric" maxLength={10} onInput={(e) => { e.currentTarget.value = e.currentTarget.value.replace(/\D/g, ""); }} />
                <FieldError text={errors.phone} />
              </div>
              <div className="sm:col-span-2">
                <textarea className={`${field} min-h-32 rounded-3xl`} name="message" placeholder="Message" />
                <FieldError text={errors.message} />
              </div>
              <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} disabled={status === "sending"} className="flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-medium text-bg disabled:opacity-70 sm:col-span-2">
                <Send size={16} /> {status === "sending" ? "Sending..." : status === "sent" ? "Sent" : "Send"}
              </motion.button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}