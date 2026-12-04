import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="no-print border-t border-slate-800/80 bg-[#060911] py-10">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-base font-semibold text-white">{PROFILE.name}</p>
          <p className="mt-1 text-xs text-slate-400">
            {PROFILE.location}
            <span className="mx-2 text-slate-600" aria-hidden="true">
              ·
            </span>
            {PROFILE.university} ({PROFILE.graduationYear})
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-xs text-slate-400">
          <a href="#home" className="transition-colors hover:text-slate-100 whitespace-nowrap">
            Home
          </a>
          <a href="#about" className="transition-colors hover:text-slate-100 whitespace-nowrap">
            About
          </a>
          <a href="#education" className="transition-colors hover:text-slate-100 whitespace-nowrap">
            Education
          </a>
          <a href="#skills" className="transition-colors hover:text-slate-100 whitespace-nowrap">
            Skills
          </a>
          <a href="#projects" className="transition-colors hover:text-slate-100 whitespace-nowrap">
            Projects
          </a>
          <a href="#resume" className="transition-colors hover:text-slate-100 whitespace-nowrap">
            Resume
          </a>
          <a href="#contact" className="transition-colors hover:text-slate-100 whitespace-nowrap">
            Contact
          </a>
        </nav>

        <p className="text-xs text-slate-500 tabular-nums">
          © {PROFILE.graduationYear} {PROFILE.name}
        </p>
      </div>
    </footer>
  );
}
