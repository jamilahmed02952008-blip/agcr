import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MinusCircle,
  Printer,
  X,
  XCircle,
} from 'lucide-react';
import { useEffect } from 'react';
import { Translations } from '../i18n/translations';
import { EvaluatedStudent, Language } from '../types/results';
import { formatNum, getFailReasonText } from '../utils/grading';

interface MarksheetModalProps {
  lang: Language;
  t: Translations;
  student: EvaluatedStudent | null;
  onClose: () => void;
  onPrev: (() => void) | null;
  onNext: (() => void) | null;
}

export function MarksheetModal({
  lang,
  t,
  student,
  onClose,
  onPrev,
  onNext,
}: MarksheetModalProps) {
  useEffect(() => {
    if (!student) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [student, onClose, onPrev, onNext]);

  if (!student) return null;

  const { record, meritRank, subjects, failedSubjects, overallStatus } = student;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="marksheet-modal-title"
      onClick={onClose}
      className="print-only-container fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-[1px] flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="print-sheet bg-white border border-slate-200 rounded-xl w-full max-w-4xl max-h-[92vh] overflow-y-auto shadow-xl"
      >
        {/* Top Modal Action Bar (Hidden on Print) */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 px-6 py-3.5 bg-slate-50 border-b border-slate-200 sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={!onPrev}
              onClick={onPrev ?? undefined}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>{t.prevStudent}</span>
            </button>
            <button
              type="button"
              disabled={!onNext}
              onClick={onNext ?? undefined}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <span>{t.nextStudent}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-white bg-emerald-800 rounded-lg hover:bg-emerald-900 transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>{t.printMarksheet}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.closeModal}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
              <span>{t.closeModal}</span>
            </button>
          </div>
        </div>

        {/* Printable Transcript Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Formal Transcript Header */}
          <div className="text-center border-b border-slate-200 pb-5">
            <h2
              id="marksheet-modal-title"
              className={`text-xl sm:text-2xl font-bold text-slate-900 ${
                lang === 'bn' ? 'font-serif-bn' : ''
              }`}
            >
              {t.collegeName}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{t.collegeAddress}</p>
            <p className="text-sm sm:text-base font-semibold text-emerald-800 mt-1.5">
              {t.examTitle}
            </p>
            <p className="text-xs font-medium text-slate-500 mt-1">{t.marksheetTitle}</p>
          </div>

          {/* Student Particulars Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-slate-50 border border-slate-200 rounded-lg p-4 text-sm">
            <div className="sm:col-span-2">
              <div className="text-xs text-slate-500">{t.studentNameLabel}</div>
              <div className="font-bold text-slate-900 mt-0.5 text-base">
                {lang === 'bn' ? record.nameBn : record.nameEn}
              </div>
              <div className="text-xs text-slate-600">
                {lang === 'bn' ? record.nameEn : record.nameBn}
              </div>
            </div>

            <div>
              <div className="text-xs text-slate-500">{t.rollLabel}</div>
              <div className="font-mono tabular-nums font-bold text-slate-900 text-base mt-0.5">
                {formatNum(record.roll, lang)}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">{t.departmentLabel}</div>
            </div>

            <div>
              <div className="text-xs text-slate-500">
                {t.totalMarksLabel} · {t.meritLabel}
              </div>
              <div className="font-mono tabular-nums font-bold text-slate-900 text-base mt-0.5">
                {formatNum(record.total, lang)}
                <span className="text-slate-400 font-normal mx-1.5">/</span>
                <span className="text-emerald-800">
                  {meritRank !== null ? `#${formatNum(meritRank, lang)}` : '—'}
                </span>
              </div>
              <div className="mt-1">
                {overallStatus === 'passed' && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{t.statusPassed}</span>
                  </span>
                )}
                {overallStatus === 'provisional_pass' && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{t.statusProvisional}</span>
                  </span>
                )}
                {overallStatus === 'failed' && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700">
                    <XCircle className="w-3.5 h-3.5" />
                    <span>
                      {lang === 'bn'
                        ? `${formatNum(failedSubjects.length, lang)} বিষয়ে অকৃতকার্য`
                        : t.failedInCount(failedSubjects.length)}
                    </span>
                  </span>
                )}
                {overallStatus === 'absent' && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600">
                    <MinusCircle className="w-3.5 h-3.5" />
                    <span>{t.statusAbsent}</span>
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Subject-by-Subject Breakdown Table */}
          <div className="border border-slate-200 rounded-lg overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-2.5 px-3.5">{t.subNameCol}</th>
                  <th className="py-2.5 px-3 text-center">{t.fullMarksCol}</th>
                  <th className="py-2.5 px-3 text-center">{t.mcqCol}</th>
                  <th className="py-2.5 px-3 text-center">{t.cqWrittenCol}</th>
                  <th className="py-2.5 px-3 text-center">{t.subTotalCol}</th>
                  <th className="py-2.5 px-3.5">{t.remarkCol}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {subjects.map((sub) => {
                  const reason = getFailReasonText(sub, lang);
                  return (
                    <tr
                      key={sub.meta.key}
                      className={
                        sub.status === 'fail'
                          ? 'bg-red-50/40'
                          : sub.status === 'na'
                          ? 'bg-slate-50/50 text-slate-500'
                          : ''
                      }
                    >
                      <td className="py-2.5 px-3.5">
                        <div className="font-medium text-slate-900">
                          {lang === 'bn' ? sub.meta.nameBn : sub.meta.nameEn}
                        </div>
                        <div className="text-xs text-slate-500">
                          {lang === 'bn' ? sub.meta.nameEn : sub.meta.nameBn}
                        </div>
                      </td>

                      <td className="py-2.5 px-3 text-center font-mono tabular-nums text-slate-700">
                        {formatNum(sub.meta.fullMarks, lang)}
                      </td>

                      <td className="py-2.5 px-3 text-center font-mono tabular-nums text-slate-800">
                        {sub.meta.hasMcq
                          ? sub.mcq !== null
                            ? formatNum(sub.mcq, lang)
                            : '—'
                          : '—'}
                      </td>

                      <td className="py-2.5 px-3 text-center font-mono tabular-nums text-slate-800">
                        {sub.cq !== null ? formatNum(sub.cq, lang) : '—'}
                      </td>

                      <td className="py-2.5 px-3 text-center font-mono tabular-nums font-bold text-slate-900">
                        {sub.subjectTotal !== null ? formatNum(sub.subjectTotal, lang) : '—'}
                      </td>

                      <td className="py-2.5 px-3.5">
                        <div className="flex flex-wrap items-center gap-2">
                          {sub.status === 'pass' && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                              <CheckCircle2 className="w-3 h-3" />
                              <span>{t.badgePass}</span>
                            </span>
                          )}
                          {sub.status === 'fail' && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold bg-red-50 text-red-800 border border-red-200">
                              <XCircle className="w-3 h-3" />
                              <span>{t.badgeFail}</span>
                            </span>
                          )}
                          {sub.status === 'na' && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold bg-slate-100 text-slate-600 border border-slate-200">
                              <MinusCircle className="w-3 h-3" />
                              <span>{t.badgeNa}</span>
                            </span>
                          )}
                          {sub.status === 'pending' && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                              <AlertCircle className="w-3 h-3" />
                              <span>{t.badgePending}</span>
                            </span>
                          )}

                          {sub.status !== 'pass' && (
                            <span
                              className={`text-xs ${
                                sub.status === 'fail'
                                  ? 'text-red-700 font-medium'
                                  : 'text-slate-500'
                              }`}
                            >
                              {reason}
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Failed Summary Note (if failed) */}
          {failedSubjects.length > 0 && (
            <div className="border border-red-200 bg-red-50/50 rounded-lg px-4 py-3 text-xs sm:text-sm text-red-800">
              <span className="font-semibold">
                {lang === 'bn' ? 'অকৃতকার্য বিষয়সমূহ: ' : 'Failed Subjects: '}
              </span>
              <span>
                {failedSubjects
                  .map((s) => `${lang === 'bn' ? s.meta.nameBn : s.meta.nameEn} (${getFailReasonText(s, lang)})`)
                  .join(' · ')}
              </span>
            </div>
          )}

          {/* Print Signature Footer */}
          <div className="pt-10 flex items-end justify-between gap-8 text-xs sm:text-sm text-slate-600">
            <div className="text-center">
              <div className="w-40 border-t border-slate-400 pt-1.5">{t.teacherSign}</div>
            </div>
            <div className="text-center">
              <div className="w-40 border-t border-slate-400 pt-1.5">{t.principalSign}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
