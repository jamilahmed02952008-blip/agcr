import { AlertCircle } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CollegeHeader } from './components/CollegeHeader';
import { DataUpdaterModal } from './components/DataUpdaterModal';
import {
  FilterToolbar,
  SortMode,
  SubjectOutcomeFilter,
} from './components/FilterToolbar';
import { MarksheetModal } from './components/MarksheetModal';
import { ResultTable } from './components/ResultTable';
import { StatusFilter, SummaryCards } from './components/SummaryCards';
import { INITIAL_STUDENTS_DATA } from './data/studentsData';
import { TRANSLATIONS } from './i18n/translations';
import { EvaluatedStudent, Language, StudentRecord, SubjectKey } from './types/results';
import { buildStandaloneHtml } from './utils/exportSingleHtml';
import { evaluateAllStudents, normalizeDigitsForSearch } from './utils/grading';

const STORAGE_KEY = 'alirgaon_college_2026_students';

function loadInitialRecords(): { records: StudentRecord[]; customized: boolean } {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as StudentRecord[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        return { records: parsed, customized: true };
      }
    }
  } catch {
    // Ignore storage read failure and fall back to embedded dataset
  }
  return { records: INITIAL_STUDENTS_DATA, customized: false };
}

export default function App() {
  const initial = useMemo(() => loadInitialRecords(), []);
  const [lang, setLang] = useState<Language>('bn');
  const [records, setRecords] = useState<StudentRecord[]>(initial.records);
  const [isCustomized, setIsCustomized] = useState<boolean>(initial.customized);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [subjectFilter, setSubjectFilter] = useState<SubjectKey | 'all'>('all');
  const [subjectOutcome, setSubjectOutcome] = useState<SubjectOutcomeFilter>('any');
  const [sortMode, setSortMode] = useState<SortMode>('roll');

  const [selectedRoll, setSelectedRoll] = useState<number | null>(null);
  const [isUpdaterOpen, setIsUpdaterOpen] = useState(false);

  const t = TRANSLATIONS[lang];

  const evaluatedStudents = useMemo(() => evaluateAllStudents(records), [records]);

  const summaryStats = useMemo(() => {
    const totalCount = evaluatedStudents.length;
    const absentCount = evaluatedStudents.filter((s) => s.overallStatus === 'absent').length;
    const presentCount = totalCount - absentCount;
    const passedCount = evaluatedStudents.filter(
      (s) => s.overallStatus === 'passed' || s.overallStatus === 'provisional_pass'
    ).length;
    const failedCount = evaluatedStudents.filter((s) => s.overallStatus === 'failed').length;
    const hasPendingPairs = evaluatedStudents.some((s) => s.pendingSubjects.length > 0);
    return {
      totalCount,
      presentCount,
      passedCount,
      failedCount,
      absentCount,
      hasPendingPairs,
    };
  }, [evaluatedStudents]);

  const filteredAndSorted = useMemo(() => {
    const normalizedQuery = normalizeDigitsForSearch(searchQuery.trim()).toLowerCase();

    const filtered = evaluatedStudents.filter((student) => {
      if (statusFilter === 'passed') {
        if (
          student.overallStatus !== 'passed' &&
          student.overallStatus !== 'provisional_pass'
        ) {
          return false;
        }
      } else if (statusFilter === 'failed' && student.overallStatus !== 'failed') {
        return false;
      } else if (statusFilter === 'absent' && student.overallStatus !== 'absent') {
        return false;
      }

      if (subjectFilter !== 'all') {
        if (student.overallStatus === 'absent') return false;
        const sub = student.subjects.find((s) => s.meta.key === subjectFilter);
        if (!sub) return false;
        if (subjectOutcome === 'pass' && sub.status !== 'pass') return false;
        if (subjectOutcome === 'fail' && sub.status !== 'fail') return false;
        if (subjectOutcome === 'na' && sub.status !== 'na') return false;
      }

      if (normalizedQuery) {
        const haystack =
          `${student.record.roll} ${student.record.nameBn} ${student.record.nameEn}`.toLowerCase();
        if (!haystack.includes(normalizedQuery)) return false;
      }

      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortMode === 'merit') {
        if (a.overallStatus === 'absent' && b.overallStatus !== 'absent') return 1;
        if (b.overallStatus === 'absent' && a.overallStatus !== 'absent') return -1;
        return b.record.total - a.record.total || a.record.roll - b.record.roll;
      }
      if (sortMode === 'fewest_failed') {
        if (a.overallStatus === 'absent' && b.overallStatus !== 'absent') return 1;
        if (b.overallStatus === 'absent' && a.overallStatus !== 'absent') return -1;
        return (
          a.failedSubjects.length - b.failedSubjects.length ||
          b.record.total - a.record.total ||
          a.record.roll - b.record.roll
        );
      }
      return a.record.roll - b.record.roll;
    });
  }, [evaluatedStudents, searchQuery, statusFilter, subjectFilter, subjectOutcome, sortMode]);

  const selectedIndex = useMemo(() => {
    if (selectedRoll === null) return -1;
    return filteredAndSorted.findIndex((s) => s.record.roll === selectedRoll);
  }, [filteredAndSorted, selectedRoll]);

  const selectedStudent: EvaluatedStudent | null =
    selectedIndex >= 0
      ? filteredAndSorted[selectedIndex]
      : evaluatedStudents.find((s) => s.record.roll === selectedRoll) ?? null;

  const handleResetFilters = () => {
    setSearchQuery('');
    setStatusFilter('all');
    setSubjectFilter('all');
    setSubjectOutcome('any');
    setSortMode('roll');
  };

  const handleApplyDataset = (nextRecords: StudentRecord[]) => {
    setRecords(nextRecords);
    setIsCustomized(true);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextRecords));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleResetDefault = () => {
    setRecords(INITIAL_STUDENTS_DATA);
    setIsCustomized(false);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handleExportHtml = () => {
    const html = buildStandaloneHtml(records);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'index.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <CollegeHeader
        lang={lang}
        t={t}
        onToggleLang={() => setLang((prev) => (prev === 'bn' ? 'en' : 'bn'))}
        onOpenUpdater={() => setIsUpdaterOpen(true)}
        onExportHtml={handleExportHtml}
      />

      <main className="no-print flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-5">
        <SummaryCards
          lang={lang}
          t={t}
          totalCount={summaryStats.totalCount}
          presentCount={summaryStats.presentCount}
          passedCount={summaryStats.passedCount}
          failedCount={summaryStats.failedCount}
          absentCount={summaryStats.absentCount}
          activeFilter={statusFilter}
          onSelectFilter={setStatusFilter}
        />

        {summaryStats.hasPendingPairs && (
          <div className="bg-amber-50/80 border border-amber-200 rounded-xl px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5 text-xs sm:text-sm text-amber-900">
              <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <span className="font-semibold">{t.pendingDataNoticeTitle}: </span>
                <span className="text-amber-800">{t.pendingDataNoticeBody}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsUpdaterOpen(true)}
              className="px-3 py-1.5 text-xs font-semibold text-amber-900 bg-white border border-amber-300 rounded-lg hover:bg-amber-100/70 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.openUpdaterLink}
            </button>
          </div>
        )}

        <FilterToolbar
          lang={lang}
          t={t}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          subjectFilter={subjectFilter}
          onSubjectFilterChange={setSubjectFilter}
          subjectOutcome={subjectOutcome}
          onSubjectOutcomeChange={setSubjectOutcome}
          sortMode={sortMode}
          onSortModeChange={setSortMode}
          shownCount={filteredAndSorted.length}
          totalCount={summaryStats.totalCount}
        />

        <ResultTable
          lang={lang}
          t={t}
          students={filteredAndSorted}
          subjectFilter={subjectFilter}
          onSelectStudent={(s) => setSelectedRoll(s.record.roll)}
          onResetFilters={handleResetFilters}
        />
      </main>

      <footer className="no-print border-t border-slate-200 bg-white mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            {t.collegeName} · {t.collegeAddress}
          </span>
          <span>{t.examTitle}</span>
        </div>
      </footer>

      <MarksheetModal
        lang={lang}
        t={t}
        student={selectedStudent}
        onClose={() => setSelectedRoll(null)}
        onPrev={
          selectedIndex > 0
            ? () => setSelectedRoll(filteredAndSorted[selectedIndex - 1].record.roll)
            : null
        }
        onNext={
          selectedIndex >= 0 && selectedIndex < filteredAndSorted.length - 1
            ? () => setSelectedRoll(filteredAndSorted[selectedIndex + 1].record.roll)
            : null
        }
      />

      <DataUpdaterModal
        lang={lang}
        isOpen={isUpdaterOpen}
        onClose={() => setIsUpdaterOpen(false)}
        onApplyDataset={handleApplyDataset}
        onResetDefault={handleResetDefault}
        isCustomized={isCustomized}
      />
    </div>
  );
}
