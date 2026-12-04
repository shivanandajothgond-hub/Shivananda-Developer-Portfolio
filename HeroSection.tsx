import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Check, Code2, Download } from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/portfolioData';
import { downloadResumePdf } from '../utils/resumeGenerator';

interface HeroSectionProps {
  onOpenResumeModal: () => void;
}

export default function HeroSection({ onOpenResumeModal }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const handleDirectDownload = () => {
    downloadResumePdf();
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2500);
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-800/70 bg-gradient-to-b from-[#070B14] via-[#091020] to-[#070B14]"
    >
      <div className="mx-auto max-w-[1200px] px-6 pt-12 pb-14 lg:pt-20 lg:pb-20">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic Hierarchy */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-medium tracking-wide text-blue-400">
              {PROFILE.location}
              <span className="mx-2 text-slate-600" aria-hidden="true">
                ·
              </span>
              <span className="text-slate-300">{PROFILE.role}</span>
            </p>

            <h1 className="mt-4 text-balance font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Shivananda B.
              <span className="mt-2 block text-slate-300 font-semibold text-2xl sm:text-4xl lg:text-[2.5rem] lg:leading-[1.15]">
                Engineering clean web applications &amp; structured software.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-[17px]">
              Computer Science and Engineering student at {PROFILE.university} graduating in{' '}
              <span className="tabular-nums font-medium text-slate-100">{PROFILE.graduationYear}</span>. Focused on
              turning foundational programming in C, Python, MySQL, and modern web technologies into dependable,
              user-ready applications.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070B14] whitespace-nowrap shrink-0"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleDirectDownload}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700/80 bg-[#0E1525] px-5 py-3 text-sm font-semibold text-slate-200 transition-colors duration-150 hover:border-blue-500/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {downloaded ? (
                  <>
                    <Check className="h-4 w-4 text-blue-400" aria-hidden="true" />
                    <span>Resume PDF Downloaded</span>
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4 text-blue-400" aria-hidden="true" />
                    <span>Download Resume</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onOpenResumeModal}
                className="inline-flex min-h-[44px] items-center gap-1.5 px-2 py-2 text-sm font-medium text-slate-300 transition-colors hover:text-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Preview Resume</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Column: Matching-height Visual Container */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0E1525] lg:aspect-auto lg:h-full lg:min-h-[380px]">
              {!imgError ? (
                <>
                  <img
                    src={PROFILE.heroImage}
                    alt="Minimalist dark software developer workspace with laptop and ambient cobalt blue lighting"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070B14]/95 via-[#070B14]/45 to-transparent"
                    aria-hidden="true"
                  />
                </>
              ) : (
                <div className="flex h-full min-h-[260px] flex-col items-center justify-center bg-gradient-to-br from-[#0E1525] to-[#132242] p-8 text-center">
                  <Code2 className="h-12 w-12 text-blue-400" aria-hidden="true" />
                  <p className="mt-4 font-display text-lg font-semibold text-white">{PROFILE.name}</p>
                  <p className="mt-1 text-sm text-slate-300">{PROFILE.degree}</p>
                </div>
              )}

              <div className="absolute right-0 bottom-0 left-0 p-5 sm:p-6">
                <p className="text-xs font-medium text-blue-300">
                  {PROFILE.university}
                  <span className="mx-2 text-slate-500" aria-hidden="true">
                    /
                  </span>
                  B.Tech CSE {PROFILE.graduationYear}
                </p>
                <p className="mt-1 text-sm text-slate-200">
                  Building practical software across C, Python, Web &amp; MySQL.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column Key Metrics Strip below the hero split */}
        <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-slate-800/80 bg-slate-800/60 lg:mt-12 lg:grid-cols-4">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="bg-[#0B111E] px-4 py-4 sm:px-6 sm:py-5">
              <p className="text-xs font-medium text-slate-400">{metric.label}</p>
              <p className="mt-1.5 font-display text-xl font-bold tracking-tight text-white tabular-nums sm:text-2xl">
                {metric.value}
              </p>
              <p className="mt-1 text-xs text-blue-400">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
