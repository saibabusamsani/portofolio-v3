import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { Mail, MapPin, Send } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { profile } from "../../data/profile";
import { Reveal } from "../ui/Reveal";

const field = "w-full rounded-full border border-white/50 bg-white/10 px-5 py-3 placeholder:text-white/70 transition focus:bg-white focus:text-bg focus:placeholder:text-bg/60 focus:outline-none";

export function Contact() {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.current) return;
    const { VITE_EMAILJS_SERVICE_ID: service, VITE_EMAILJS_TEMPLATE_ID: template, VITE_EMAILJS_PUBLIC_KEY: key } = import.meta.env;
    if (!service || !template || !key) return void toast.error("Contact form is not configured yet.");

    setStatus("sending");
    try {
      await emailjs.sendForm(service, template, form.current, { publicKey: key });
      setStatus("sent");
      toast.success("Message sent successfully!");
      form.current.reset();
    } catch {
      setStatus("idle");
      toast.error("Message failed to send. Please try again.");
    }
  };

  return (
    <section id="connect" className="px-3 py-10">
      <div className="mx-auto max-w-6xl rounded-[3rem] bg-linear-to-r from-brand-a to-brand-b">
        <div className="grid items-center gap-10 p-8 md:grid-cols-2 md:p-14">
          <Reveal>
            <h2 className="mb-4 text-4xl font-bold">Get In Touch</h2>
            <p className="mb-8 text-white/80">Have a mobile project or role in mind? Send a message and I’ll get back to you.</p>
            <p className="mb-3 flex items-center gap-3"><Mail size={18} /> <a href={`mailto:${profile.email}`} className="hover:underline">{profile.email}</a></p>
            <p className="flex items-center gap-3"><MapPin size={18} /> {profile.location}</p>
          </Reveal>

          <Reveal delay={0.15}>
            <form ref={form} onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
              <input className={field} name="first_name" placeholder="First name" required />
              <input className={field} name="last_name" placeholder="Last name" required />
              <input className={field} type="email" name="user_email" placeholder="Email" required />
              <input className={field} type="tel" name="user_phone" placeholder="Phone number" />
              <textarea className={`${field} min-h-32 rounded-3xl sm:col-span-2`} name="message" placeholder="Message" required />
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
