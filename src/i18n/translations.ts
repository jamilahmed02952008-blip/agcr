import { Language } from '../types/results';

export interface Translations {
  collegeName: string;
  collegeAddress: string;
  examTitle: string;
  departmentLabel: string;
  langToggleLabel: string;
  totalStudents: string;
  presentStudents: string;
  passedStudents: string;
  failedStudents: string;
  absentStudents: string;
  searchPlaceholder: string;
  filterAll: string;
  filterPassed: string;
  filterFailed: string;
  filterAbsent: string;
  subjectFilterAll: string;
  subjectOutcomeAll: string;
  subjectOutcomePass: string;
  subjectOutcomeFail: string;
  subjectOutcomeNa: string;
  sortRoll: string;
  sortMerit: string;
  sortFewestFailed: string;
  colRank: string;
  colRoll: string;
  colName: string;
  colTotal: string;
  colSubjectBreakdown: string;
  colStatus: string;
  colAction: string;
  viewMarksheet: string;
  statusPassed: string;
  statusProvisional: string;
  statusFailed: string;
  statusAbsent: string;
  failedInCount: (n: number) => string;
  passedAllLabel: string;
  provisionalLabel: string;
  absentLabel: string;
  noResultsTitle: string;
  noResultsDesc: string;
  resetFilters: string;
  marksheetTitle: string;
  studentNameLabel: string;
  rollLabel: string;
  meritLabel: string;
  totalMarksLabel: string;
  overallResultLabel: string;
  subNameCol: string;
  fullMarksCol: string;
  mcqCol: string;
  cqWrittenCol: string;
  subTotalCol: string;
  remarkCol: string;
  badgePass: string;
  badgeFail: string;
  badgeNa: string;
  badgePending: string;
  printMarksheet: string;
  closeModal: string;
  prevStudent: string;
  nextStudent: string;
  teacherSign: string;
  principalSign: string;
  exportHtmlBtn: string;
  updateDataBtn: string;
  showingCount: (shown: number, total: number) => string;
  pendingDataNoticeTitle: string;
  pendingDataNoticeBody: string;
  openUpdaterLink: string;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  bn: {
    collegeName: 'আলীরগাঁও কলেজ',
    collegeAddress: 'ডাক: লাফনাউট, গোয়াইনঘাট, সিলেট',
    examTitle: 'প্রাক-নির্বাচনী পরীক্ষা-২০২৬ এর ফলাফল বিবরণী — মানবিক বিভাগ',
    departmentLabel: 'মানবিক বিভাগ',
    langToggleLabel: 'English',
    totalStudents: 'মোট পরীক্ষার্থী',
    presentStudents: 'উপস্থিত পরীক্ষার্থী',
    passedStudents: 'সকল বিষয়ে উত্তীর্ণ',
    failedStudents: 'অকৃতকার্য (১+ বিষয়)',
    absentStudents: 'অনুপস্থিত',
    searchPlaceholder: 'রোল নং বা শিক্ষার্থীর নাম লিখুন (বাংলা/ইংরেজি)...',
    filterAll: 'সকল',
    filterPassed: 'উত্তীর্ণ',
    filterFailed: 'অকৃতকার্য',
    filterAbsent: 'অনুপস্থিত',
    subjectFilterAll: 'সকল বিষয় (ফিল্টার)',
    subjectOutcomeAll: 'সব ফলাফল',
    subjectOutcomePass: 'বিষয়ে উত্তীর্ণ',
    subjectOutcomeFail: 'বিষয়ে অকৃতকার্য',
    subjectOutcomeNa: 'বিষয় নেয়নি (N/A)',
    sortRoll: 'রোল নং অনুযায়ী',
    sortMerit: 'সর্বোচ্চ নম্বর (মেধা তালিকা)',
    sortFewestFailed: 'সর্বনিম্ন অকৃতকার্য বিষয়',
    colRank: 'মেধাক্রম',
    colRoll: 'রোল',
    colName: 'শিক্ষার্থীর নাম',
    colTotal: 'মোট নম্বর',
    colSubjectBreakdown: 'বিষয়ভিত্তিক অবস্থা',
    colStatus: 'সার্বিক ফলাফল',
    colAction: 'নম্বরপত্র',
    viewMarksheet: 'বিস্তারিত দেখুন',
    statusPassed: 'উত্তীর্ণ',
    statusProvisional: 'আংশিক উত্তীর্ণ',
    statusFailed: 'অকৃতকার্য',
    statusAbsent: 'অনুপস্থিত',
    failedInCount: (n) => `${n}টি বিষয়ে অকৃতকার্য`,
    passedAllLabel: 'সকল গুনিত বিষয়ে উত্তীর্ণ',
    provisionalLabel: 'জানা বিষয়ে উত্তীর্ণ (MCQ/CQ তথ্য বাকি)',
    absentLabel: 'পরীক্ষায় অনুপস্থিত',
    noResultsTitle: 'কোনো ফলাফল পাওয়া যায়নি',
    noResultsDesc: 'অনুগ্রহ করে অনুসন্ধান বা ফিল্টার পরিবর্তন করে পুনরায় চেষ্টা করুন।',
    resetFilters: 'ফিল্টার রিসেট করুন',
    marksheetTitle: 'একাডেমিক নম্বরপত্র (Transcript)',
    studentNameLabel: 'শিক্ষার্থীর নাম',
    rollLabel: 'রোল নম্বর',
    meritLabel: 'মেধাক্রম',
    totalMarksLabel: 'প্রাপ্ত মোট নম্বর',
    overallResultLabel: 'সার্বিক ফলাফল',
    subNameCol: 'বিষয়ের নাম',
    fullMarksCol: 'পূর্ণমান',
    mcqCol: 'MCQ',
    cqWrittenCol: 'CQ / লিখিত',
    subTotalCol: 'বিষয় মোট',
    remarkCol: 'ফলাফল ও মন্তব্য',
    badgePass: 'উত্তীর্ণ',
    badgeFail: 'অকৃতকার্য',
    badgeNa: 'প্রযোজ্য নয়',
    badgePending: 'তথ্য বাকি',
    printMarksheet: 'নম্বরপত্র প্রিন্ট করুন',
    closeModal: 'বন্ধ করুন',
    prevStudent: 'পূর্ববর্তী',
    nextStudent: 'পরবর্তী',
    teacherSign: 'শ্রেণি শিক্ষকের স্বাক্ষর',
    principalSign: 'অধ্যক্ষের স্বাক্ষর',
    exportHtmlBtn: 'GitHub Pages HTML ডাউনলোড',
    updateDataBtn: 'ডেটা আপডেট / পেস্ট',
    showingCount: (shown, total) => `${total} জন শিক্ষার্থীর মধ্যে ${shown} জন প্রদর্শিত হচ্ছে`,
    pendingDataNoticeTitle: 'MCQ ও CQ নম্বর তথ্য আংশিক বাকি রয়েছে',
    pendingDataNoticeBody:
      'ইনপুটকৃত তালিকায় কিছু বিষয়ের [MCQ, CQ] নম্বর উল্লেখ না থাকায় সেগুলো "তথ্য বাকি" হিসেবে দেখানো হয়েছে। সম্পূর্ণ ফলাফলের জন্য "ডেটা আপডেট / পেস্ট" বাটনে ক্লিক করে পূর্ণাঙ্গ তালিকা যুক্ত করুন।',
    openUpdaterLink: 'ডেটা আপডেট করুন',
  },
  en: {
    collegeName: 'Alirgaon College',
    collegeAddress: 'Post: Lafnaut, Gowainghat, Sylhet',
    examTitle: 'Pre-Test Exam 2026 Result Sheet — Humanities',
    departmentLabel: 'Humanities',
    langToggleLabel: 'বাংলা',
    totalStudents: 'Total Students',
    presentStudents: 'Present Students',
    passedStudents: 'All-Subject Passed',
    failedStudents: 'Failed (1+ Subjects)',
    absentStudents: 'Absent Students',
    searchPlaceholder: 'Search by Roll No. or Student Name (Bangla/English)...',
    filterAll: 'All',
    filterPassed: 'All Passed',
    filterFailed: 'Failed',
    filterAbsent: 'Absent',
    subjectFilterAll: 'All Subjects (Filter)',
    subjectOutcomeAll: 'Any Outcome',
    subjectOutcomePass: 'Passed in Subject',
    subjectOutcomeFail: 'Failed in Subject',
    subjectOutcomeNa: 'Not Taken (N/A)',
    sortRoll: 'By Roll No.',
    sortMerit: 'Highest Score (Merit List)',
    sortFewestFailed: 'Fewest Failed Subjects',
    colRank: 'Merit Rank',
    colRoll: 'Roll',
    colName: 'Student Name',
    colTotal: 'Total Marks',
    colSubjectBreakdown: 'Subject Summary',
    colStatus: 'Overall Status',
    colAction: 'Marksheet',
    viewMarksheet: 'View Marksheet',
    statusPassed: 'ALL PASSED',
    statusProvisional: 'PROVISIONAL PASS',
    statusFailed: 'FAILED',
    statusAbsent: 'ABSENT',
    failedInCount: (n) => `Failed in ${n} ${n === 1 ? 'Subject' : 'Subjects'}`,
    passedAllLabel: 'Passed all evaluated subjects',
    provisionalLabel: 'Passed known subjects (MCQ/CQ pending)',
    absentLabel: 'Absent in examination',
    noResultsTitle: 'No matching students found',
    noResultsDesc: 'Try adjusting your roll/name search or clearing active filters.',
    resetFilters: 'Reset Filters',
    marksheetTitle: 'Official Academic Marksheet',
    studentNameLabel: 'Student Name',
    rollLabel: 'Roll Number',
    meritLabel: 'Merit Position',
    totalMarksLabel: 'Total Marks',
    overallResultLabel: 'Overall Status',
    subNameCol: 'Subject Name',
    fullMarksCol: 'Full Marks',
    mcqCol: 'MCQ',
    cqWrittenCol: 'CQ / Written',
    subTotalCol: 'Subject Total',
    remarkCol: 'Status & Remarks',
    badgePass: 'PASS',
    badgeFail: 'FAIL',
    badgeNa: 'N/A',
    badgePending: 'PENDING',
    printMarksheet: 'Print Marksheet',
    closeModal: 'Close',
    prevStudent: 'Previous',
    nextStudent: 'Next',
    teacherSign: 'Class Teacher Signature',
    principalSign: 'Principal Signature',
    exportHtmlBtn: 'Export GitHub Pages HTML',
    updateDataBtn: 'Update / Paste Dataset',
    showingCount: (shown, total) => `Showing ${shown} of ${total} students`,
    pendingDataNoticeTitle: 'Some [MCQ, CQ] subject pairs are pending',
    pendingDataNoticeBody:
      'Several [mcq, cq] array values were omitted in the pasted dataset. Available subjects are strictly graded, and missing pairs are marked as Pending without fabricating scores.',
    openUpdaterLink: 'Update Dataset',
  },
};
