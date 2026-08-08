import { motion } from "motion/react";
import {
  Code2,
  Gauge,
  LifeBuoy,
  Palette,
  PenTool,
  ShoppingCart,
} from "lucide-react";

const SERVICES = [
  {
    icon: Code2,
    title: "Web Development",
    description:
      "Fast, accessible React & Node applications engineered to scale with your business.",
  },
  {
    icon: PenTool,
    title: "UI/UX Design",
    description:
      "Clean, conversion-focused interfaces grounded in research, taste and restraint.",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce",
    description:
      "Storefronts, checkout flows and billing systems designed to close sales.",
  },
  {
    icon: Palette,
    title: "Brand Identity",
    description:
      "Logos, color systems and guidelines that make your product memorable.",
  },
  {
    icon: Gauge,
    title: "Performance & SEO",
    description:
      "Core Web Vitals, Lighthouse scores and search visibility tuned for rankings.",
  },
  {
    icon: LifeBuoy,
    title: "Support & Maintenance",
    description:
      "Ongoing care, updates and monitoring to keep your product healthy after launch.",
  },
];

const reveal = {
  hidden: { opacity: 0, y: 36 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Services() {
  return (
    <section id="services" className="relative scroll-mt-24 py-28">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={reveal}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-sm font-medium uppercase tracking-[0.25em] text-[#EE7926]">
            Services
          </span>
          <h2 className="font-display mt-4 text-4xl font-medium tracking-tight text-white sm:text-5xl">
            Everything you need to ship
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white/70">
            From first sketch to final deploy — one partner for design,
            development and everything in between.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map(({ icon: Icon, title, description }) => (
            <motion.article
              key={title}
              variants={reveal}
              className="group rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#EE7926]/40 hover:bg-white/[0.07]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF3300] to-[#EE7926] shadow-lg shadow-orange-900/30">
                <Icon className="h-6 w-6 text-white" strokeWidth={2} />
              </div>
              <h3 className="font-display mt-5 text-xl font-medium tracking-tight text-white">
                {title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-white/65">
                {description}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}