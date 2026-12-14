import { SUBJECTS } from '../data/studentsData';
import {
  EvaluatedStudent,
  EvaluatedSubject,
  FailReasonCode,
  Language,
  PairScore,
  SingleScore,
  StudentRecord,
  SubjectMeta,
} from '../types/results';

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toBanglaDigits(value: number | string): string {
  return String(value).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}

export function normalizeDigitsForSearch(value: string): string {
  return value.replace(/[০-৯]/g, (d) => String(BN_DIGITS.indexOf(d)));
}

export function formatNum(value: number | string, lang: Language): string {
  return lang === 'bn' ? toBanglaDigits(value) : String(value);
}

export function evaluateSubject(
  meta: SubjectMeta,
  raw: PairScore | SingleScore
): EvaluatedSubject {
  if (meta.hasMcq) {
    if (raw === undefined) {
      return {
        meta,
        mcq: null,
        cq: null,
        subjectTotal: null,
        status: 'pending',
      };
    }
    if (raw === null) {
      if (meta.isCompulsory) {
        return {
          meta,
          mcq: null,
          cq: null,
          subjectTotal: null,
          status: 'fail',
          failReasonCode: 'absent',
        };
      }
      return {
        meta,
        mcq: null,
        cq: null,
        subjectTotal: null,
        status: 'na',
      };
    }

    const [mcq, cq] = raw as [number, number];
    const mcqPass = meta.mcqPass ?? 10;
    const cqPass = meta.cqPass ?? 23;
    const passedMcq = mcq >= mcqPass;
    const passedCq = cq >= cqPass;

    let failReasonCode: FailReasonCode | undefined;
    if (!passedMcq && !passedCq) {
      failReasonCode = 'mcq_and_cq';
    } else if (!passedMcq) {
      failReasonCode = 'mcq_only';
    } else if (!passedCq) {
      failReasonCode = 'cq_only';
    }

    return {
      meta,
      mcq,
      cq,
      subjectTotal: mcq + cq,
      status: passedMcq && passedCq ? 'pass' : 'fail',
      failReasonCode,
    };
  }

  // Single written mark subject (bn2, en1, en2)
  if (raw === null || raw === undefined) {
    return {
      meta,
      mcq: null,
      cq: null,
      subjectTotal: null,
      status: 'fail',
      failReasonCode: 'absent',
    };
  }

  const mark = raw as number;
  const writtenPass = meta.writtenPass ?? 33;
  const passed = mark >= writtenPass;

  return {
    meta,
    mcq: null,
    cq: mark,
    subjectTotal: mark,
    status: passed ? 'pass' : 'fail',
    failReasonCode: passed ? undefined : 'written',
  };
}

export function isStudentAbsent(record: StudentRecord): boolean {
  if (record.total === 0) return true;
  const allNull = SUBJECTS.every((sub) => record[sub.key] === null);
  return allNull;
}

export function evaluateAllStudents(records: StudentRecord[]): EvaluatedStudent[] {
  // Compute Merit Rank among present students (total > 0) sorted by total descending
  const presentTotals = records
    .filter((r) => !isStudentAbsent(r))
    .map((r) => r.total)
    .sort((a, b) => b - a);

  const rankByTotal = new Map<number, number>();
  presentTotals.forEach((total, index) => {
    if (!rankByTotal.has(total)) {
      rankByTotal.set(total, index + 1);
    }
  });

  return records.map((record) => {
    const absent = isStudentAbsent(record);
    if (absent) {
      const subjects: EvaluatedSubject[] = SUBJECTS.map((meta) => ({
        meta,
        mcq: null,
        cq: null,
        subjectTotal: null,
        status: 'na',
      }));
      return {
        record,
        meritRank: null,
        subjects,
        takenCount: 0,
        passedCount: 0,
        failedSubjects: [],
        pendingSubjects: [],
        overallStatus: 'absent',
      };
    }

    const subjects = SUBJECTS.map((meta) => evaluateSubject(meta, record[meta.key]));
    const takenSubjects = subjects.filter((s) => s.status !== 'na');
    const passedCount = subjects.filter((s) => s.status === 'pass').length;
    const failedSubjects = subjects.filter((s) => s.status === 'fail');
    const pendingSubjects = subjects.filter((s) => s.status === 'pending');

    let overallStatus: EvaluatedStudent['overallStatus'] = 'passed';
    if (failedSubjects.length > 0) {
      overallStatus = 'failed';
    } else if (pendingSubjects.length > 0) {
      overallStatus = 'provisional_pass';
    }

    return {
      record,
      meritRank: rankByTotal.get(record.total) ?? null,
      subjects,
      takenCount: takenSubjects.length,
      passedCount,
      failedSubjects,
      pendingSubjects,
      overallStatus,
    };
  });
}

export function getFailReasonText(sub: EvaluatedSubject, lang: Language): string {
  if (sub.status === 'pass') {
    return lang === 'bn' ? 'উত্তীর্ণ' : 'Passed';
  }
  if (sub.status === 'na') {
    return lang === 'bn' ? 'নেওয়া হয়নি (প্রযোজ্য নয়)' : 'Not Taken / N/A';
  }
  if (sub.status === 'pending') {
    return lang === 'bn' ? 'MCQ/CQ তথ্য বাকি' : 'MCQ/CQ Data Pending';
  }

  const mcqPass = sub.meta.mcqPass ?? 10;
  const cqPass = sub.meta.cqPass ?? 23;
  const writtenPass = sub.meta.writtenPass ?? 33;

  switch (sub.failReasonCode) {
    case 'absent':
      return lang === 'bn' ? 'অনুপস্থিত / অকৃতকার্য' : 'Absent / Fail';
    case 'mcq_only':
      return lang === 'bn'
        ? `MCQ-তে অকৃতকার্য (<${toBanglaDigits(mcqPass)})`
        : `Failed in MCQ (<${mcqPass})`;
    case 'cq_only':
      return lang === 'bn'
        ? `CQ-তে অকৃতকার্য (<${toBanglaDigits(cqPass)})`
        : `Failed in CQ (<${cqPass})`;
    case 'mcq_and_cq':
      return lang === 'bn'
        ? `MCQ (<${toBanglaDigits(mcqPass)}) ও CQ (<${toBanglaDigits(cqPass)}) উভয়েই অকৃতকার্য`
        : `Failed in MCQ (<${mcqPass}) & CQ (<${cqPass})`;
    case 'written':
      return lang === 'bn'
        ? `লিখিত অংশে অকৃতকার্য (<${toBanglaDigits(writtenPass)})`
        : `Failed in Written (<${writtenPass})`;
    default:
      return lang === 'bn' ? 'অকৃতকার্য' : 'Failed';
  }
}

/**
 * Parses either JSON array or JS array literal (like `const studentsData = [...]`)
 * into a validated StudentRecord[].
 */
export function parseStudentsInput(rawText: string): StudentRecord[] {
  let cleaned = rawText.trim();
  // Strip `const studentsData =` or `let/var ... =` and trailing semicolon
  cleaned = cleaned.replace(/^(const|let|var)\s+\w+\s*=\s*/i, '');
  cleaned = cleaned.replace(/;\s*$/, '');

  // Try JSON.parse first, otherwise safe JS literal evaluation via Function
  let parsed: unknown;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    // Allow unquoted JS object keys from standard JS array literal
    const fn = new Function(`"use strict"; return (${cleaned});`);
    parsed = fn();
  }

  if (!Array.isArray(parsed) || parsed.length === 0) {
    throw new Error('Input must be a non-empty array of student records.');
  }

  const subjectKeys = SUBJECTS.map((s) => s.key);

  return parsed.map((item, idx) => {
    if (!item || typeof item !== 'object') {
      throw new Error(`Invalid student object at index ${idx}.`);
    }
    const obj = item as Record<string, unknown>;
    const roll = Number(obj.roll);
    if (!Number.isFinite(roll)) {
      throw new Error(`Invalid roll number at index ${idx}.`);
    }

    const record: StudentRecord = {
      roll,
      nameBn: String(obj.nameBn ?? ''),
      nameEn: String(obj.nameEn ?? ''),
      bn1: normalizePair(obj.bn1),
      bn2: normalizeSingle(obj.bn2),
      en1: normalizeSingle(obj.en1),
      en2: normalizeSingle(obj.en2),
      ict: normalizePair(obj.ict),
      econ: normalizePair(obj.econ),
      soc: normalizePair(obj.soc),
      civ: normalizePair(obj.civ),
      hist: normalizePair(obj.hist),
      logic: normalizePair(obj.logic),
      total: Number.isFinite(Number(obj.total)) ? Number(obj.total) : 0,
    };

    // Recompute total if omitted or zero while subject scores exist
    if (record.total === 0) {
      let sum = 0;
      for (const k of subjectKeys) {
        const val = record[k];
        if (Array.isArray(val)) sum += val[0] + val[1];
        else if (typeof val === 'number') sum += val;
      }
      if (sum > 0) record.total = sum;
    }

    return record;
  });
}

function normalizePair(val: unknown): PairScore {
  if (val === undefined) return undefined;
  if (val === null) return null;
  if (Array.isArray(val) && val.length >= 2) {
    const a = Number(val[0]);
    const b = Number(val[1]);
    if (Number.isFinite(a) && Number.isFinite(b)) return [a, b];
  }
  return undefined;
}

function normalizeSingle(val: unknown): SingleScore {
  if (val === undefined) return undefined;
  if (val === null) return null;
  const n = Number(val);
  return Number.isFinite(n) ? n : null;
}
