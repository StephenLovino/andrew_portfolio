import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

const AVATARS = [
  { src: "https://i.pravatar.cc/96?img=12", fallback: "from-rose-400 to-orange-300" },
  { src: "https://i.pravatar.cc/96?img=32", fallback: "from-sky-400 to-indigo-300" },
  { src: "https://i.pravatar.cc/96?img=47", fallback: "from-lime-400 to-emerald-300" },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.14, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 44 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Hero() {
  return (
    <motion.section
      variants={container}
      initial="hidden"
      animate="show"
      className="flex flex-1 items-center justify-center px-6 pb-24 pt-14"
    >
      <div className="mx-auto max-w-4xl text-center">
        <motion.div variants={item} className="flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-white/85 backdrop-blur-md">
            <span className="pulse-dot h-2 w-2 rounded-full bg-[#31fb78]" />
            Available for new projects
          </span>
        </motion.div>

        <motion.h1
          variants={item}
          className="font-display mx-auto mt-7 max-w-4xl text-5xl font-medium leading-[1.04] tracking-[-0.03em] text-white sm:text-6xl"
        >
          Turning ambitious ideas into{" "}
          <span className="bg-gradient-to-r from-[#FF3300] to-[#EE7926] bg-clip-text text-transparent">
            polished web products
          </span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/90 sm:text-xl"
        >
          I'm Andrew Eugenio — a product engineer &amp; designer helping brands and
          stores ship faster, look better and sell more.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <motion.a
            href="#services"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="group relative block rounded-full"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full bg-orange-600 opacity-20 blur-lg transition-opacity duration-300 group-hover:opacity-60"
            />
            <span className="relative flex items-center overflow-hidden rounded-full bg-gradient-to-r from-[#FF3300] to-[#EE7926] px-8 py-4">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full border border-white/20"
              />
              <ArrowRight className="pointer-events-none absolute left-6 h-5 w-5 -translate-x-6 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
              <span className="transition-transform duration-300 group-hover:translate-x-4">
                View My Work
              </span>
            </span>
          </motion.a>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="relative block rounded-full bg-white/90 px-8 py-4 font-medium text-black backdrop-blur transition-colors duration-300 hover:bg-white"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full border border-black/5"
            />
            <span className="relative">Hire Me</span>
          </motion.a>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5"
        >
          <div className="flex -space-x-3">
            {AVATARS.map(({ src, fallback }) => (
              <div
                key={src}
                className={`relative h-11 w-11 overflow-hidden rounded-full border-2 border-[#0a0a0b] bg-gradient-to-br ${fallback}`}
              >
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  className="absolute inset-0 h-full w-full rounded-full object-cover"
                />
              </div>
            ))}
          </div>
          <p className="text-sm text-white/80">
            Trusted by <span className="font-medium text-white">40+ brands</span> worldwide
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
}