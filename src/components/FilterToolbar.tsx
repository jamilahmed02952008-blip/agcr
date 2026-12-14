import { ArrowUpDown, Filter, Search, X } from 'lucide-react';
import { SUBJECTS } from '../data/studentsData';
import { Translations } from '../i18n/translations';
import { Language, SubjectKey } from '../types/results';
import { StatusFilter } from './SummaryCards';

export type SortMode = 'roll' | 'merit' | 'fewest_failed';
export type SubjectOutcomeFilter = 'any' | 'pass' | 'fail' | 'na';

interface FilterToolbarProps {
  lang: Language;
  t: Translations;
  searchQuery: string;
  onSearchChange: (val: string) => void;
  statusFilter: StatusFilter;
  onStatusFilterChange: (val: StatusFilter) => void;
  subjectFilter: SubjectKey | 'all';
  onSubjectFilterChange: (val: SubjectKey | 'all') => void;
  subjectOutcome: SubjectOutcomeFilter;
  onSubjectOutcomeChange: (val: SubjectOutcomeFilter) => void;
  sortMode: SortMode;
  onSortModeChange: (val: SortMode) => void;
  shownCount: number;
  totalCount: number;
}

export function FilterToolbar({
  lang,
  t,
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  subjectFilter,
  onSubjectFilterChange,
  subjectOutcome,
  onSubjectOutcomeChange,
  sortMode,
  onSortModeChange,
  shownCount,
  totalCount,
}: FilterToolbarProps) {
  const statusOptions: { key: StatusFilter; label: string }[] = [
    { key: 'all', label: t.filterAll },
    { key: 'passed', label: t.filterPassed },
    { key: 'failed', label: t.filterFailed },
    { key: 'absent', label: t.filterAbsent },
  ];

  return (
    <section className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
      <div className="flex flex-col lg:flex-row gap-3 lg:items-center lg:justify-between">
        {/* Search Input */}
        <div className="relative flex-1 min-w-0">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t.searchPlaceholder}
            aria-label={t.searchPlaceholder}
            className="w-full pl-10 pr-9 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-emerald-700 focus:outline-none transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label={lang === 'bn' ? 'অনুসন্ধান মুছুন' : 'Clear search'}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Status Segmented Filter */}
        <div
          role="group"
          aria-label={lang === 'bn' ? 'ফলাফলের অবস্থা অনুযায়ী ফিল্টার' : 'Filter by status'}
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg shrink-0"
        >
          {statusOptions.map((opt) => {
            const active = statusFilter === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => onStatusFilterChange(opt.key)}
                className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Second Row: Subject Filter, Subject Outcome, Sort, Count */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-2 border-t border-slate-100">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-slate-600">
            <Filter className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
            <select
              value={subjectFilter}
              onChange={(e) => {
                const next = e.target.value as SubjectKey | 'all';
                onSubjectFilterChange(next);
                if (next === 'all') onSubjectOutcomeChange('any');
              }}
              aria-label={t.subjectFilterAll}
              className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs sm:text-sm font-medium text-slate-800 focus:border-emerald-700 focus:outline-none cursor-pointer"
            >
              <option value="all">{t.subjectFilterAll}</option>
              {SUBJECTS.map((sub) => (
                <option key={sub.key} value={sub.key}>
                  {lang === 'bn' ? sub.nameBn : sub.nameEn}
                </option>
              ))}
            </select>
          </div>

          {subjectFilter !== 'all' && (
            <select
              value={subjectOutcome}
              onChange={(e) => onSubjectOutcomeChange(e.target.value as SubjectOutcomeFilter)}
              aria-label={t.subjectOutcomeAll}
              className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs sm:text-sm font-medium text-slate-800 focus:border-emerald-700 focus:outline-none cursor-pointer"
            >
              <option value="any">{t.subjectOutcomeAll}</option>
              <option value="pass">{t.subjectOutcomePass}</option>
              <option value="fail">{t.subjectOutcomeFail}</option>
              <option value="na">{t.subjectOutcomeNa}</option>
            </select>
          )}

          <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-slate-600">
            <ArrowUpDown className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
            <select
              value={sortMode}
              onChange={(e) => onSortModeChange(e.target.value as SortMode)}
              aria-label={t.sortRoll}
              className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs sm:text-sm font-medium text-slate-800 focus:border-emerald-700 focus:outline-none cursor-pointer"
            >
              <option value="roll">{t.sortRoll}</option>
              <option value="merit">{t.sortMerit}</option>
              <option value="fewest_failed">{t.sortFewestFailed}</option>
            </select>
          </div>
        </div>

        <div className="text-xs sm:text-sm text-slate-500 tabular-nums">
          {t.showingCount(shownCount, totalCount)}
        </div>
      </div>
    </section>
  );
}
