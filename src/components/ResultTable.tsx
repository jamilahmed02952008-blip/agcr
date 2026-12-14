import { AlertCircle, CheckCircle2, FileText, MinusCircle, XCircle } from 'lucide-react';
import { Translations } from '../i18n/translations';
import { EvaluatedStudent, Language, SubjectKey } from '../types/results';
import { formatNum } from '../utils/grading';

interface ResultTableProps {
  lang: Language;
  t: Translations;
  students: EvaluatedStudent[];
  subjectFilter: SubjectKey | 'all';
  onSelectStudent: (student: EvaluatedStudent) => void;
  onResetFilters: () => void;
}

export function ResultTable({
  lang,
  t,
  students,
  subjectFilter,
  onSelectStudent,
  onResetFilters,
}: ResultTableProps) {
  if (students.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
        <p className="text-base font-semibold text-slate-900">{t.noResultsTitle}</p>
        <p className="text-sm text-slate-500 mt-1">{t.noResultsDesc}</p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-4 px-4 py-2 text-sm font-medium text-white bg-emerald-800 rounded-lg hover:bg-emerald-900 transition-colors cursor-pointer"
        >
          {t.resetFilters}
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
              <th className="py-3 px-4 whitespace-nowrap">{t.colRank}</th>
              <th className="py-3 px-4 whitespace-nowrap">{t.colRoll}</th>
              <th className="py-3 px-4">{t.colName}</th>
              <th className="py-3 px-4 text-right whitespace-nowrap">{t.colTotal}</th>
              <th className="py-3 px-4">{t.colSubjectBreakdown}</th>
              <th className="py-3 px-4 whitespace-nowrap">{t.colStatus}</th>
              <th className="py-3 px-4 text-right whitespace-nowrap">{t.colAction}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {students.map((student) => {
              const { record, meritRank, failedSubjects, pendingSubjects, passedCount, overallStatus } =
                student;
              const selectedSub =
                subjectFilter !== 'all'
                  ? student.subjects.find((s) => s.meta.key === subjectFilter)
                  : undefined;

              return (
                <tr
                  key={record.roll}
                  onClick={() => onSelectStudent(student)}
                  className="hover:bg-slate-50/90 transition-colors cursor-pointer group"
                >
                  {/* Merit Rank */}
                  <td className="py-3 px-4 font-mono tabular-nums text-slate-700 font-medium whitespace-nowrap">
                    {meritRank !== null ? formatNum(meritRank, lang) : '—'}
                  </td>

                  {/* Roll */}
                  <td className="py-3 px-4 font-mono tabular-nums font-semibold text-slate-900 whitespace-nowrap">
                    {formatNum(record.roll, lang)}
                  </td>

                  {/* Student Name (Bn & En) */}
                  <td className="py-3 px-4 min-w-[200px]">
                    <div className="font-semibold text-slate-900">
                      {lang === 'bn' ? record.nameBn : record.nameEn}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {lang === 'bn' ? record.nameEn : record.nameBn}
                    </div>
                  </td>

                  {/* Total Marks */}
                  <td className="py-3 px-4 text-right font-mono tabular-nums whitespace-nowrap">
                    <span className="font-bold text-slate-900">
                      {formatNum(record.total, lang)}
                    </span>
                    {selectedSub && selectedSub.subjectTotal !== null && (
                      <div className="text-xs text-slate-500 mt-0.5">
                        {lang === 'bn' ? selectedSub.meta.shortBn : selectedSub.meta.shortEn}:{' '}
                        {formatNum(selectedSub.subjectTotal, lang)}
                      </div>
                    )}
                  </td>

                  {/* Subject Pass/Fail Breakdown */}
                  <td className="py-3 px-4 min-w-[220px] max-w-[300px]">
                    {overallStatus === 'absent' ? (
                      <span className="text-xs text-slate-400">{t.absentLabel}</span>
                    ) : failedSubjects.length > 0 ? (
                      <div className="space-y-0.5">
                        <div className="text-xs font-medium text-red-700">
                          {lang === 'bn'
                            ? `${formatNum(passedCount, lang)} উত্তীর্ণ · ${formatNum(
                                failedSubjects.length,
                                lang
                              )} অকৃতকার্য`
                            : `${passedCount} Passed · ${failedSubjects.length} Failed`}
                        </div>
                        <div className="text-xs text-slate-600 leading-snug">
                          {failedSubjects
                            .map((s) => (lang === 'bn' ? s.meta.shortBn : s.meta.shortEn))
                            .join(', ')}
                        </div>
                      </div>
                    ) : pendingSubjects.length > 0 ? (
                      <div className="text-xs text-amber-800">
                        {lang === 'bn'
                          ? `${formatNum(passedCount, lang)} উত্তীর্ণ · ${formatNum(
                              pendingSubjects.length,
                              lang
                            )} বিষয়ের MCQ/CQ বাকি`
                          : `${passedCount} Passed · ${pendingSubjects.length} MCQ/CQ pending`}
                      </div>
                    ) : (
                      <div className="text-xs font-medium text-emerald-700">
                        {t.passedAllLabel}
                      </div>
                    )}
                  </td>

                  {/* Overall Status Badge (Icon + Text) */}
                  <td className="py-3 px-4 whitespace-nowrap">
                    {overallStatus === 'passed' && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{t.statusPassed}</span>
                      </span>
                    )}
                    {overallStatus === 'provisional_pass' && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{t.statusProvisional}</span>
                      </span>
                    )}
                    {overallStatus === 'failed' && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-red-50 text-red-800 border border-red-200">
                        <XCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>
                          {lang === 'bn'
                            ? `${formatNum(failedSubjects.length, lang)} বিষয়ে অকৃতকার্য`
                            : t.failedInCount(failedSubjects.length)}
                        </span>
                      </span>
                    )}
                    {overallStatus === 'absent' && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-100 text-slate-600 border border-slate-200">
                        <MinusCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{t.statusAbsent}</span>
                      </span>
                    )}
                  </td>

                  {/* View Marksheet Button */}
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectStudent(student);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50/70 border border-emerald-200 rounded-lg hover:bg-emerald-800 hover:text-white hover:border-emerald-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.viewMarksheet}</span>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
