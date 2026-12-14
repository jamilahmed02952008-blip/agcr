export type Language = 'bn' | 'en';

/**
 * [mcq, cq] tuple when present,
 * null when explicitly not taken / absent in the dataset,
 * undefined when the [mcq, cq] pair was omitted from the pasted source array.
 */
export type PairScore = [number, number] | null | undefined;
export type SingleScore = number | null | undefined;

export type SubjectKey =
  | 'bn1'
  | 'bn2'
  | 'en1'
  | 'en2'
  | 'ict'
  | 'econ'
  | 'soc'
  | 'civ'
  | 'hist'
  | 'logic';

export interface StudentRecord {
  roll: number;
  nameBn: string;
  nameEn: string;
  bn1: PairScore;
  bn2: SingleScore;
  en1: SingleScore;
  en2: SingleScore;
  ict: PairScore;
  econ: PairScore;
  soc: PairScore;
  civ: PairScore;
  hist: PairScore;
  logic: PairScore;
  total: number;
}

export interface SubjectMeta {
  key: SubjectKey;
  nameBn: string;
  nameEn: string;
  shortBn: string;
  shortEn: string;
  isCompulsory: boolean;
  hasMcq: boolean;
  fullMarks: number;
  mcqPass?: number;
  cqPass?: number;
  writtenPass?: number;
}

export type SubjectStatus = 'pass' | 'fail' | 'na' | 'pending';

export type FailReasonCode =
  | 'absent'
  | 'mcq_only'
  | 'cq_only'
  | 'mcq_and_cq'
  | 'written';

export interface EvaluatedSubject {
  meta: SubjectMeta;
  mcq: number | null;
  cq: number | null;
  subjectTotal: number | null;
  status: SubjectStatus;
  failReasonCode?: FailReasonCode;
}

export type OverallStatus = 'passed' | 'provisional_pass' | 'failed' | 'absent';

export interface EvaluatedStudent {
  record: StudentRecord;
  meritRank: number | null;
  subjects: EvaluatedSubject[];
  takenCount: number;
  passedCount: number;
  failedSubjects: EvaluatedSubject[];
  pendingSubjects: EvaluatedSubject[];
  overallStatus: OverallStatus;
}
