import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, Github, Linkedin, Phone, Send, Ticket } from "lucide-react";
import ScreenHeader from "../components/ScreenHeader";
import { profile } from "../data";
import { useSound } from "../hooks/useSound";

const links = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "niha-shiv",
    href: profile.links.linkedin,
    icon: Linkedin,
  },
  {
    label: "GitHub",
    value: "NiharikaShivarathri",
    href: profile.links.github,
    icon: Github,
  },
  {
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\D/g, "")}`,
    icon: Phone,
  },
];

export default function BoxOffice() {
  const play = useSound();
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    play("chime");
    const data = new FormData(e.currentTarget);
    const name = data.get("name");
    const email = data.get("email");
    const message = data.get("message");
    const body = encodeURIComponent(
      `From: ${name} <${email}>\n\n${message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      "Booking Request via Portfolio"
    )}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="box-office" className="relative overflow-hidden py-28 md:py-36">
      {/* Warm backdrop */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(ellipse at 70% 30%, rgba(176,28,36,0.3) 0%, transparent 60%), radial-gradient(ellipse at 20% 80%, rgba(212,175,55,0.15) 0%, transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <ScreenHeader
          number="06"
          title="Box Office."
          subtitle="Book the director · get tickets · inquire within"
        />

        <div className="grid gap-10 md:grid-cols-12">
          {/* Contact form ticket */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="md:col-span-7"
          >
            <form
              onSubmit={submit}
              className="ticket relative rounded-sm p-6 md:p-10"
            >
              <div className="flex items-baseline justify-between border-b border-[var(--color-gold)]/20 pb-4">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--color-gold)]/70">
                    Admit One
                  </div>
                  <h3 className="mt-2 font-serif text-3xl font-bold md:text-4xl">
                    Reserve a <span className="gold-text">seat</span>.
                  </h3>
                </div>
                <Ticket className="h-10 w-10 text-[var(--color-gold)]/70" />
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <Field label="Your Name" name="name" required />
                <Field label="Email" name="email" type="email" required />
              </div>
              <div className="mt-4">
                <Field label="Showtime / Role" name="subject" placeholder="e.g. SWE New-Grad, Summer 2026" />
              </div>
              <div className="mt-4">
                <label className="block font-mono text-[10px] uppercase tracking-[0.3em] text-white/50">
                  Your Message
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about the role / the team / the popcorn."
                  className="mt-2 w-full resize-none rounded-sm border border-[var(--color-gold)]/20 bg-black/40 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition focus:border-[var(--color-gold)]/60"
                />
              </div>
              <div className="mt-6 flex items-center justify-between">
                <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
                  Seat · TBD · Row · A
                </div>
                <button
                  type="submit"
                  data-hover
                  data-cursor="Send"
                  onMouseEnter={() => play("hover", 150)}
                  className="btn-ticket"
                >
                  <Send className="h-4 w-4" />
                  {sent ? "Seat Reserved" : "Book Now"}
                </button>
              </div>
            </form>
          </motion.div>

          {/* Direct links */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="md:col-span-5"
          >
            <div className="space-y-3">
              {links.map((l, i) => (
                <motion.a
                  key={l.label}
                  href={l.href}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  onClick={() => play("click")}
                  onMouseEnter={() => play("hover", 150)}
                  data-hover
                  data-cursor={l.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="spot group flex items-center justify-between rounded-sm border border-[var(--color-gold)]/20 bg-[#0b0605]/60 p-5 transition hover:border-[var(--color-gold)]/60"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-sm border border-[var(--color-gold)]/30 bg-black/40 text-[var(--color-gold)] transition group-hover:bg-[var(--color-gold)]/15">
                      <l.icon className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-mono text-[9px] uppercase tracking-[0.3em] text-white/40">
                        {l.label}
                      </div>
                      <div className="mt-0.5 text-sm text-white/90">{l.value}</div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-white/40 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--color-gold)]" />
                </motion.a>
              ))}
            </div>

            <div className="mt-6 rounded-sm border border-[var(--color-gold)]/20 bg-black/40 p-5">
              <div className="font-mono text-[9px] uppercase tracking-[0.3em] text-[var(--color-gold)]/70">
                Showtimes
              </div>
              <div className="mt-2 space-y-1 text-sm text-white/75">
                <div className="flex justify-between">
                  <span>Monday – Friday</span>
                  <span className="text-white/90">9am — 9pm CT</span>
                </div>
                <div className="flex justify-between">
                  <span>Weekends</span>
                  <span className="text-white/90">Matinée by request</span>
                </div>
                <div className="flex justify-between">
                  <span>Status</span>
                  <span className="text-emerald-400">NOW BOOKING · 2026</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Footer reel */}
        <div className="mt-20 flex flex-col items-center gap-3 border-t border-[var(--color-gold)]/15 pt-10 text-center">
          <div className="font-display text-4xl tracking-[0.35em] text-[var(--color-gold)]/80 md:text-6xl">
            FIN.
          </div>
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
            © 2026 · {profile.name} · All productions screened with care
          </div>
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/30">
            Shot on React · Edited in Vite · Scored with Framer Motion
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block font-mono text-[10px] uppercase tracking-[0.3em] text-white/50">
        {label}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="mt-2 w-full rounded-sm border border-[var(--color-gold)]/20 bg-black/40 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition focus:border-[var(--color-gold)]/60"
      />
    </div>
  );
}
