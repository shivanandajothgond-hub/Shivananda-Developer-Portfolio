import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import { EDUCATION_RECORD, PROFILE, PROJECTS, SKILLS } from '../data/portfolioData';
import {
  buildResumeHtmlDocument,
  downloadResumePdf,
  triggerFileDownload,
} from '../utils/resumeGenerator';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleDownloadHtml = () => {
    const html = buildResumeHtmlDocument();
    triggerFileDownload('Shivananda_B_Resume.html', html, 'text/html;charset=utf-8');
  };

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm print:static print:bg-white print:p-0"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-800 bg-[#0B111E] shadow-2xl print:max-h-none print:border-0 print:bg-white print:shadow-none"
      >
        {/* Toolbar (hidden on print) */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 px-6 py-4">
          <h3 id="resume-modal-title" className="font-display text-lg font-bold text-white">
            Resume Preview
          </h3>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={downloadResumePdf}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 whitespace-nowrap cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </button>
            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0E1525] px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-blue-500 hover:text-white whitespace-nowrap cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadHtml}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-800 px-3.5 py-2 text-xs font-semibold text-slate-300 hover:border-slate-600 hover:text-white whitespace-nowrap cursor-pointer"
            >
              <span>HTML</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 text-slate-300 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable Resume Sheet */}
        <div className="bg-white p-6 text-slate-900 sm:p-12">
          <header className="border-b-2 border-blue-600 pb-5">
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              {PROFILE.name}
            </h1>
            <p className="mt-1 text-sm font-medium text-slate-700">
              {PROFILE.role} · {EDUCATION_RECORD.degree}
            </p>
            <p className="mt-2 text-xs text-slate-600">
              {PROFILE.location} · {PROFILE.placeholders.email} · {PROFILE.placeholders.phone} ·{' '}
              {PROFILE.placeholders.github}
            </p>
          </header>

          <section className="mt-6">
            <h2 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-blue-700 uppercase">
              Summary
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
              Computer Science and Engineering undergraduate (Class of {PROFILE.graduationYear}, CGPA{' '}
              {PROFILE.cgpa}) at {PROFILE.university}, based in {PROFILE.location}. Focused on core programming in C
              and Python, responsive web interfaces using HTML, CSS, and JavaScript, and relational data management
              with MySQL.
            </p>
          </section>

          <section className="mt-6">
            <h2 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-blue-700 uppercase">
              Education
            </h2>
            <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="text-sm font-bold text-slate-900">{EDUCATION_RECORD.institution}</p>
                <p className="text-sm text-slate-700">{EDUCATION_RECORD.degree}</p>
              </div>
              <div className="text-left text-xs text-slate-600 tabular-nums sm:text-right">
                <p>Graduation: {EDUCATION_RECORD.graduationYear}</p>
                <p className="font-semibold text-slate-800">
                  CGPA: {EDUCATION_RECORD.cgpa} / {PROFILE.cgpaScale}
                </p>
              </div>
            </div>
          </section>

          <section className="mt-6">
            <h2 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-blue-700 uppercase">
              Technical Skills
            </h2>
            <p className="mt-2.5 text-sm text-slate-800">
              <span className="font-semibold">Languages &amp; Web Technologies:</span>{' '}
              {SKILLS.map((s) => s.name).join(' · ')}
            </p>
            <p className="mt-1 text-sm text-slate-700">
              <span className="font-semibold">Coursework:</span> {EDUCATION_RECORD.coursework.join(', ')}
            </p>
          </section>

          <section className="mt-6">
            <h2 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-blue-700 uppercase">
              Projects
            </h2>
            <div className="mt-3 space-y-4">
              {PROJECTS.map((proj) => (
                <div key={proj.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-slate-900">{proj.title}</h3>
                    <span className="text-xs text-slate-600">{proj.stack.join(' · ')}</span>
                  </div>
                  <p className="mt-1 text-sm text-slate-700">{proj.summary}</p>
                  <ul className="mt-1 list-disc pl-5 text-xs leading-relaxed text-slate-700">
                    {proj.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <p className="mt-8 border-t border-dashed border-slate-300 pt-3 text-xs text-slate-500">
            Placeholder contact values (email, phone, GitHub) are marked intentionally and should be replaced before
            submitting job applications.
          </p>
        </div>
      </div>
    </div>
  );
}
