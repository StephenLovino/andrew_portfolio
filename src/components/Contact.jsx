import { useState } from "react";
import { motion } from "motion/react";
import { Mail, MapPin, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "./BrandIcons";

const inputClasses =
  "w-full rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 text-[15px] text-white placeholder:text-white/35 outline-none transition-colors focus:border-[#EE7926]/60 focus:bg-white/[0.07]";

export function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 border-t border-white/10 bg-gradient-to-b from-white/[0.03] to-transparent py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-sm font-medium uppercase tracking-[0.25em] text-[#EE7926]">
            Contact
          </span>
          <h2 className="font-display mt-4 text-4xl font-medium tracking-tight text-white sm:text-5xl">
            Let's build something together
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-white/70">
            Have a project in mind? Tell me about it and I'll get back to you within 24 hours.
          </p>

          <ul className="mt-10 flex flex-col gap-5">
            <li>
              <a
                href="mailto:hello@andreweugenio.dev"
                className="group flex items-center gap-4 text-white/75 transition-colors hover:text-white"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] transition-colors group-hover:border-[#EE7926]/40">
                  <Mail className="h-5 w-5" />
                </span>
                <span className="text-[15px] font-medium">hello@andreweugenio.dev</span>
              </a>
            </li>
            <li className="flex items-center gap-4 text-white/75">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05]">
                <MapPin className="h-5 w-5" />
              </span>
              <span className="text-[15px] font-medium">Manila, Philippines · Remote worldwide</span>
            </li>
          </ul>

          <div className="mt-10 flex gap-3">
            {[
              { href: "#", icon: GithubIcon, label: "GitHub" },
              { href: "#", icon: LinkedinIcon, label: "LinkedIn" },
              { href: "#", icon: TwitterIcon, label: "X (Twitter)" },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-white/70 transition-all hover:-translate-y-0.5 hover:border-[#EE7926]/40 hover:text-white"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="flex flex-col gap-5 rounded-3xl border border-white/10 bg-white/[0.04] p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-medium text-white/80">
                Name
              </label>
              <input id="name" name="name" type="text" required placeholder="Jane Doe" className={inputClasses} />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-medium text-white/80">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="jane@company.com"
                className={inputClasses}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="project" className="text-sm font-medium text-white/80">
              What do you need?
            </label>
            <select id="project" name="project" className={`${inputClasses} appearance-none text-white/70`}>
              <option className="bg-[#121214]" value="website">Website / Landing page</option>
              <option className="bg-[#121214]" value="webapp">Web application</option>
              <option className="bg-[#121214]" value="ecommerce">E-commerce store</option>
              <option className="bg-[#121214]" value="design">Design & branding</option>
              <option className="bg-[#121214]" value="other">Something else</option>
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="text-sm font-medium text-white/80">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              placeholder="Tell me about your project, timeline and budget…"
              className={`${inputClasses} resize-none`}
            />
          </div>

          <button
            type="submit"
            className="group relative mt-2 rounded-full bg-gradient-to-r from-[#FF3300] to-[#EE7926] px-8 py-4 text-[15px] font-medium text-white shadow-lg shadow-orange-900/40 transition-all duration-300 hover:scale-[1.02]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full border border-white/20"
            />
            <span className="relative flex items-center justify-center gap-2">
              {sent ? "Message Sent — I'll reply soon" : "Send Message"}
              {!sent && (
                <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
              )}
            </span>
          </button>
        </motion.form>
      </div>
    </section>
  );
}