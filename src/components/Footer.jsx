import { ArrowUp } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-6 px-6 sm:flex-row">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-[#FF3300] to-[#EE7926] font-display text-sm font-semibold text-white">
            A
          </span>
          <span className="font-display text-sm font-medium tracking-tight text-white/80">
            © 2026 Andrew Eugenio
          </span>
        </a>

        <p className="text-center text-sm text-white/45">
          Designed &amp; built by Andrew Eugenio — React, Tailwind &amp; a bit of motion.
        </p>

        <div className="flex items-center gap-2">
          <a
            href="#"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] text-white/60 transition-colors hover:border-[#EE7926]/40 hover:text-white"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <a
            href="#"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] text-white/60 transition-colors hover:border-[#EE7926]/40 hover:text-white"
          >
            <LinkedinIcon className="h-4 w-4" />
          </a>
          <a
            href="#top"
            aria-label="Back to top"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#FF3300] to-[#EE7926] text-white transition-transform hover:scale-110"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}