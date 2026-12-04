import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Download, Eye, FileText } from 'lucide-react';
import { EDUCATION_RECORD, PROFILE, PROJECTS, SKILLS } from '../data/portfolioData';
import {
  buildResumeHtmlDocument,
  buildResumePlainText,
  downloadResumePdf,
  triggerFileDownload,
} from '../utils/resumeGenerator';

interface ResumeSectionProps {
  onOpenResumeModal: () => void;
}

export default function ResumeSection({ onOpenResumeModal }: ResumeSectionProps) {
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const showStatus = (msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(null), 2600);
  };

  const handleDownloadPdf = () => {
    downloadResumePdf();
    showStatus('Downloaded Shivananda_B_Resume.pdf');
  };

  const handleDownloadHtml = () => {
    const html = buildResumeHtmlDocument();
    triggerFileDownload('Shivananda_B_Resume.html', html, 'text/html;charset=utf-8');
    showStatus('Downloaded Shivananda_B_Resume.html');
  };

  const handleDownloadText = () => {
    const txt = buildResumePlainText();
    triggerFileDownload('Shivananda_B_Resume.txt', txt, 'text/plain;charset=utf-8');
    showStatus('Downloaded Shivananda_B_Resume.txt');
  };

  return (
    <section id="resume" className="border-b border-slate-800/70 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-slate-800/90 bg-gradient-to-br from-[#0E1525] via-[#0E1525] to-[#111D38] p-6 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-blue-400">Resume Download</p>
              <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Ready for fresher software developer roles &amp; internships.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
                Download a formatted PDF copy directly or preview the resume containing my education at{' '}
                {EDUCATION_RECORD.institution} (CGPA {EDUCATION_RECORD.cgpa}), technical skills, and featured
                projects. Placeholder contact fields are clearly marked for quick updating.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume (PDF)</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenResumeModal}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700 bg-[#0A101E] px-5 py-2.5 text-sm font-semibold text-slate-200 transition-colors duration-150 hover:border-blue-500/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Eye className="h-4 w-4 text-blue-400" aria-hidden="true" />
                  <span>Preview Resume</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadHtml}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-800 bg-transparent px-4 py-2.5 text-sm font-medium text-slate-300 transition-colors duration-150 hover:border-slate-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>HTML</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadText}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-800 bg-transparent px-4 py-2.5 text-sm font-medium text-slate-300 transition-colors duration-150 hover:border-slate-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileText className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  <span>TXT</span>
                </button>
              </div>

              {statusMessage && (
                <p role="status" className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-blue-300">
                  <Check className="h-4 w-4 text-blue-400" aria-hidden="true" />
                  <span>{statusMessage}</span>
                </p>
              )}
            </div>

            {/* Clean Resume Snapshot */}
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-slate-800/90 bg-[#070B14] p-6">
                <div className="border-b border-slate-800/80 pb-4">
                  <p className="font-display text-lg font-bold text-white">{PROFILE.name}</p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {PROFILE.location}
                    <span className="mx-1.5 text-slate-600" aria-hidden="true">
                      ·
                    </span>
                    {PROFILE.role}
                  </p>
                </div>

                <dl className="mt-4 space-y-3 text-sm">
                  <div>
                    <dt className="text-xs text-slate-400">Degree</dt>
                    <dd className="mt-0.5 text-slate-200">
                      B.Tech CSE, {EDUCATION_RECORD.institution} ({EDUCATION_RECORD.graduationYear})
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-400">Skills Included</dt>
                    <dd className="mt-0.5 text-slate-200">{SKILLS.map((s) => s.name).join(' · ')}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-400">Projects Listed</dt>
                    <dd className="mt-0.5 text-slate-200 tabular-nums">
                      {PROJECTS.length} core software &amp; web projects
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
