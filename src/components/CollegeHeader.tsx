import { Download, Globe, Upload } from 'lucide-react';
import { Translations } from '../i18n/translations';
import { Language } from '../types/results';

interface CollegeHeaderProps {
  lang: Language;
  t: Translations;
  onToggleLang: () => void;
  onOpenUpdater: () => void;
  onExportHtml: () => void;
}

export function CollegeHeader({
  lang,
  t,
  onToggleLang,
  onOpenUpdater,
  onExportHtml,
}: CollegeHeaderProps) {
  return (
    <header className="no-print bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          {/* Formal Institutional Identity */}
          <div className="flex items-start sm:items-center gap-4">
            <div
              className="w-14 h-14 shrink-0 rounded-xl bg-emerald-950 text-emerald-50 flex items-center justify-center border border-emerald-900"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 40 40"
                className="w-9 h-9"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <path
                  d="M20 7v24M20 11c-4.2-2.4-9-2.8-13-1.4v18.6c4-1.4 8.8-1 13 1.4M20 11c4.2-2.4 9-2.8 13-1.4v18.6c-4-1.4-8.8-1-13 1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="20" cy="6.5" r="2" fill="currentColor" stroke="none" />
                <path
                  d="M8.5 33.5c3.5 1.8 7.5 2.5 11.5 2.5s8-.7 11.5-2.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div className="min-w-0">
              <h1
                className={`text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 ${
                  lang === 'bn' ? 'font-serif-bn' : ''
                }`}
              >
                {t.collegeName}
              </h1>
              <p className="text-sm text-slate-600 mt-0.5">{t.collegeAddress}</p>
              <p className="text-sm sm:text-base font-semibold text-emerald-800 mt-1">
                {t.examTitle}
              </p>
            </div>
          </div>

          {/* Action Controls */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenUpdater}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
            >
              <Upload className="w-4 h-4 text-slate-500" />
              <span>{t.updateDataBtn}</span>
            </button>

            <button
              type="button"
              onClick={onExportHtml}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
            >
              <Download className="w-4 h-4 text-slate-500" />
              <span>{t.exportHtmlBtn}</span>
            </button>

            <button
              type="button"
              onClick={onToggleLang}
              aria-label={
                lang === 'bn' ? 'Switch interface to English' : 'বাংলা ভাষায় পরিবর্তন করুন'
              }
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-emerald-800 rounded-lg hover:bg-emerald-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
            >
              <Globe className="w-4 h-4" />
              <span>{t.langToggleLabel}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
