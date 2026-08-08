import { motion } from "motion/react";
import {
  Boxes,
  Compass,
  Gem,
  Hexagon,
  Layers,
  Orbit,
  Rocket,
  Shapes,
  Triangle,
} from "lucide-react";

const CLIENTS = [
  { name: "Nova Labs", icon: Orbit },
  { name: "Brightline", icon: Compass },
  { name: "Ferro & Co.", icon: Gem },
  { name: "Lumos", icon: Shapes },
  { name: "PixelPress", icon: Hexagon },
  { name: "Harbor & Tide", icon: Layers },
  { name: "Keystone", icon: Triangle },
  { name: "Orbital", icon: Rocket },
];

export function Clients() {
  return (
    <section id="clients" className="relative scroll-mt-24 border-y border-white/10 bg-white/[0.02] py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <span className="text-sm font-medium uppercase tracking-[0.25em] text-[#EE7926]">
            Clients
          </span>
          <h2 className="font-display mt-4 text-4xl font-medium tracking-tight text-white sm:text-5xl">
            Brands I've worked with
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-white/70">
            Startups, stores and studios that trusted me with their product and their money.
          </p>
        </motion.div>
      </div>

      <div className="relative mt-14 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="marquee-track flex w-max items-center gap-16 pr-16">
          {[...CLIENTS, ...CLIENTS].map(({ name, icon: Icon }, i) => (
            <div
              key={`${name}-${i}`}
              className="flex shrink-0 items-center gap-3 text-white/40 transition-colors hover:text-white/90"
            >
              <Icon className="h-6 w-6" strokeWidth={2} />
              <span className="font-display text-xl font-medium tracking-tight">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}