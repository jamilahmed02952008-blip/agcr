import { Translations } from '../i18n/translations';
import { Language } from '../types/results';
import { formatNum } from '../utils/grading';

export type StatusFilter = 'all' | 'passed' | 'failed' | 'absent';

interface SummaryCardsProps {
  lang: Language;
  t: Translations;
  totalCount: number;
  presentCount: number;
  passedCount: number;
  failedCount: number;
  absentCount: number;
  activeFilter: StatusFilter;
  onSelectFilter: (filter: StatusFilter) => void;
}

export function SummaryCards({
  lang,
  t,
  totalCount,
  presentCount,
  passedCount,
  failedCount,
  absentCount,
  activeFilter,
  onSelectFilter,
}: SummaryCardsProps) {
  const cards: {
    key: StatusFilter | 'present';
    label: string;
    value: number;
    accentClass: string;
    clickable: boolean;
  }[] = [
    {
      key: 'all',
      label: t.totalStudents,
      value: totalCount,
      accentClass: 'text-slate-900',
      clickable: true,
    },
    {
      key: 'present',
      label: t.presentStudents,
      value: presentCount,
      accentClass: 'text-slate-900',
      clickable: false,
    },
    {
      key: 'passed',
      label: t.passedStudents,
      value: passedCount,
      accentClass: 'text-emerald-700',
      clickable: true,
    },
    {
      key: 'failed',
      label: t.failedStudents,
      value: failedCount,
      accentClass: 'text-red-700',
      clickable: true,
    },
    {
      key: 'absent',
      label: t.absentStudents,
      value: absentCount,
      accentClass: 'text-slate-600',
      clickable: true,
    },
  ];

  return (
    <section
      aria-label={lang === 'bn' ? 'ফলাফলের সারসংক্ষেপ' : 'Result Summary'}
      className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3"
    >
      {cards.map((card) => {
        const isActive = card.clickable && activeFilter === card.key;
        const baseClasses =
          'text-left bg-white rounded-xl border p-4 transition-colors';
        const stateClasses = isActive
          ? 'border-emerald-700 bg-emerald-50/40'
          : 'border-slate-200';

        if (!card.clickable) {
          return (
            <div key={card.key} className={`${baseClasses} ${stateClasses}`}>
              <div className="text-xs sm:text-sm font-medium text-slate-600 truncate">
                {card.label}
              </div>
              <div
                className={`text-2xl sm:text-3xl font-bold mt-1.5 font-mono tabular-nums ${card.accentClass}`}
              >
                {formatNum(card.value, lang)}
              </div>
            </div>
          );
        }

        return (
          <button
            key={card.key}
            type="button"
            onClick={() => onSelectFilter(card.key as StatusFilter)}
            className={`${baseClasses} ${stateClasses} hover:border-slate-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700`}
          >
            <div className="text-xs sm:text-sm font-medium text-slate-600 truncate">
              {card.label}
            </div>
            <div
              className={`text-2xl sm:text-3xl font-bold mt-1.5 font-mono tabular-nums ${card.accentClass}`}
            >
              {formatNum(card.value, lang)}
            </div>
          </button>
        );
      })}
    </section>
  );
}
