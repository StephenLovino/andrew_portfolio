import { motion } from "motion/react";
import { Check, Sparkles } from "lucide-react";

const PLANS = [
  {
    name: "Starter",
    price: "$499",
    period: "one-time",
    tagline: "For founders testing an idea",
    features: [
      "Single landing page (up to 5 sections)",
      "Responsive, mobile-first build",
      "Basic SEO setup",
      "1 revision round",
      "2-week delivery",
    ],
    featured: false,
  },
  {
    name: "Growth",
    price: "$1,199",
    period: "one-time",
    tagline: "For growing brands",
    features: [
      "Up to 6 custom pages",
      "CMS-ready or headless setup",
      "Advanced SEO + analytics",
      "2 weeks of revisions",
      "3-week delivery",
    ],
    featured: true,
  },
  {
    name: "Scale",
    price: "Custom",
    period: "let's talk",
    tagline: "For teams with big launches",
    features: [
      "Full product or web app",
      "Backend, integrations & auth",
      "Performance tuning",
      "30 days priority support",
      "Ongoing maintenance",
    ],
    featured: false,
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

export function Pricing() {
  return (
    <section id="pricing" className="relative scroll-mt-24 py-28">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={reveal}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-sm font-medium uppercase tracking-[0.25em] text-[#EE7926]">
            Pricing
          </span>
          <h2 className="font-display mt-4 text-4xl font-medium tracking-tight text-white sm:text-5xl">
            Simple plans, honest pricing
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white/70">
            Pick a package or tell me what you need — every project starts with a free discovery call.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          className="mt-14 grid items-stretch gap-6 lg:grid-cols-3"
        >
          {PLANS.map(({ name, price, period, tagline, features, featured }) => (
            <motion.article
              key={name}
              variants={reveal}
              className={`relative flex flex-col rounded-3xl p-8 ${
                featured
                  ? "border border-[#EE7926]/50 bg-gradient-to-b from-[#FF3300]/15 via-white/[0.05] to-white/[0.03] shadow-2xl shadow-orange-950/40"
                  : "border border-white/10 bg-white/[0.04]"
              }`}
            >
              {featured && (
                <span className="absolute -top-3.5 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#FF3300] to-[#EE7926] px-4 py-1.5 text-xs font-medium text-white shadow-lg shadow-orange-900/40">
                  <Sparkles className="h-3.5 w-3.5" />
                  Most Popular
                </span>
              )}

              <h3 className="font-display text-lg font-medium text-white">{name}</h3>
              <p className="mt-1 text-sm text-white/55">{tagline}</p>

              <div className="mt-6 flex items-end gap-2">
                <span
                  className={`font-display text-5xl font-medium tracking-tight ${
                    featured ? "text-transparent bg-clip-text bg-gradient-to-r from-[#FF3300] to-[#EE7926]" : "text-white"
                  }`}
                >
                  {price}
                </span>
                <span className="pb-1.5 text-sm text-white/50">/ {period}</span>
              </div>

              <ul className="mt-8 flex flex-col gap-3.5">
                {features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-[15px] text-white/75">
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                        featured ? "bg-[#FF3300]/25" : "bg-white/10"
                      }`}
                    >
                      <Check className={`h-3 w-3 ${featured ? "text-[#EE7926]" : "text-white/80"}`} strokeWidth={3} />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`group/btn relative mt-10 block rounded-full px-6 py-3.5 text-center text-sm font-medium transition-all duration-300 ${
                  featured
                    ? "bg-gradient-to-r from-[#FF3300] to-[#EE7926] text-white shadow-lg shadow-orange-900/40 hover:scale-[1.02]"
                    : "border border-white/15 bg-white/5 text-white hover:border-white/30 hover:bg-white/10"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 rounded-full ${
                    featured ? "border border-white/20" : "border border-black/5"
                  }`}
                />
                <span className="relative">Get Started</span>
              </a>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}