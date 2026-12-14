import { RotateCcw, X } from 'lucide-react';
import { useState } from 'react';
import { Language, StudentRecord } from '../types/results';
import { parseStudentsInput } from '../utils/grading';

interface DataUpdaterModalProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
  onApplyDataset: (records: StudentRecord[]) => void;
  onResetDefault: () => void;
  isCustomized: boolean;
}

export function DataUpdaterModal({
  lang,
  isOpen,
  onClose,
  onApplyDataset,
  onResetDefault,
  isCustomized,
}: DataUpdaterModalProps) {
  const [rawInput, setRawInput] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleApply = () => {
    setErrorMsg(null);
    try {
      const parsed = parseStudentsInput(rawInput);
      onApplyDataset(parsed);
      setRawInput('');
      onClose();
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : lang === 'bn'
          ? 'ডেটা পার্স করতে সমস্যা হয়েছে। অনুগ্রহ করে সঠিক JS/JSON অ্যারে দিন।'
          : 'Failed to parse dataset. Please paste a valid JS or JSON array.'
      );
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      className="no-print fixed inset-0 z-50 bg-slate-900/55 flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white border border-slate-200 rounded-xl w-full max-w-2xl p-6 space-y-4 shadow-xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {lang === 'bn'
                ? 'শিক্ষার্থীর ফলাফল ডেটা আপডেট (studentsData)'
                : 'Update Student Dataset (studentsData)'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              {lang === 'bn'
                ? 'সম্পূর্ণ [MCQ, CQ] নম্বরসহ const studentsData = [...] অথবা JSON অ্যারে পেস্ট করুন।'
                : 'Paste the full const studentsData = [...] JavaScript array or JSON array with [mcq, cq] pairs.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
            className="p-1.5 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <textarea
          value={rawInput}
          onChange={(e) => setRawInput(e.target.value)}
          rows={10}
          placeholder={`const studentsData = [\n  { roll: 801, nameBn: "সুলতানা বেগম", nameEn: "Sultana Begum", bn1: [16, 40], bn2: 41, en1: 23, en2: 33, ict: [15, 32], econ: [12, 30], soc: [14, 34], civ: [13, 32], hist: [11, 29], logic: null, total: 363 },\n  ...\n];`}
          className="w-full font-mono text-xs p-3 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:border-emerald-700 focus:outline-none"
        />

        {errorMsg && (
          <div className="text-xs sm:text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
            {errorMsg}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div>
            {isCustomized && (
              <button
                type="button"
                onClick={() => {
                  onResetDefault();
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{lang === 'bn' ? 'ডিফল্ট ডেটায় ফিরুন' : 'Reset to Default'}</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer"
            >
              {lang === 'bn' ? 'বাতিল' : 'Cancel'}
            </button>
            <button
              type="button"
              disabled={!rawInput.trim()}
              onClick={handleApply}
              className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-emerald-800 rounded-lg hover:bg-emerald-900 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              {lang === 'bn' ? 'ডেটা প্রয়োগ করুন' : 'Apply Dataset'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
