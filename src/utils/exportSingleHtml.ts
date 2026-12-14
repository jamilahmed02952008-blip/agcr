import { StudentRecord } from '../types/results';

/**
 * Generates a 100% self-contained single-file HTML/CSS/JS portal
 * ready to upload directly to GitHub Pages as `index.html`.
 */
export function buildStandaloneHtml(students: StudentRecord[]): string {
  const serialized = JSON.stringify(
    students.map((s) => ({
      roll: s.roll,
      nameBn: s.nameBn,
      nameEn: s.nameEn,
      bn1: s.bn1 === undefined ? null : s.bn1,
      bn2: s.bn2 ?? null,
      en1: s.en1 ?? null,
      en2: s.en2 ?? null,
      ict: s.ict === undefined ? null : s.ict,
      econ: s.econ === undefined ? null : s.econ,
      soc: s.soc === undefined ? null : s.soc,
      civ: s.civ === undefined ? null : s.civ,
      hist: s.hist === undefined ? null : s.hist,
      logic: s.logic === undefined ? null : s.logic,
      total: s.total,
      _pendingKeys: (['bn1', 'ict', 'econ', 'soc', 'civ', 'hist', 'logic'] as const).filter(
        (k) => s[k] === undefined
      ),
    })),
    null,
    2
  );

  return `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>আলীরগাঁও কলেজ — প্রাক-নির্বাচনী পরীক্ষা-২০২৬ ফলাফল | Alirgaon College</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&family=Noto+Serif+Bengali:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    :root {
      --bg: #f8fafc;
      --surface: #ffffff;
      --border: #e2e8f0;
      --ink: #0f172a;
      --muted: #475569;
      --accent: #047857;
      --accent-soft: #ecfdf5;
      --danger: #dc2626;
      --danger-soft: #fef2f2;
      --warn: #b45309;
      --warn-soft: #fffbeb;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      background: var(--bg);
      color: var(--ink);
      font-family: "Plus Jakarta Sans", "Hind Siliguri", system-ui, sans-serif;
      line-height: 1.5;
    }
    .mono { font-family: "IBM Plex Mono", monospace; font-variant-numeric: tabular-nums; }
    .container { max-width: 1200px; margin: 0 auto; padding: 20px 16px 48px; }
    .header-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 20px 24px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }
    .college-title {
      font-family: "Noto Serif Bengali", "Hind Siliguri", serif;
      font-size: 1.55rem;
      font-weight: 700;
      margin: 0;
    }
    .sub-text { color: var(--muted); font-size: 0.92rem; margin: 2px 0; }
    .exam-title { color: var(--accent); font-weight: 600; font-size: 1rem; margin: 4px 0 0; }
    .btn {
      cursor: pointer;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--ink);
      padding: 8px 16px;
      border-radius: 8px;
      font-size: 0.875rem;
      font-weight: 600;
      font-family: inherit;
      white-space: nowrap;
    }
    .btn-primary { background: var(--accent); color: #fff; border-color: var(--accent); }
    .kpi-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
      gap: 12px;
      margin-top: 16px;
    }
    .kpi-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 14px 16px;
    }
    .kpi-label { font-size: 0.8rem; color: var(--muted); font-weight: 500; }
    .kpi-val { font-size: 1.65rem; font-weight: 700; margin-top: 4px; }
    .toolbar {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 14px 16px;
      margin-top: 16px;
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      align-items: center;
      justify-content: space-between;
    }
    .input, .select {
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 8px 12px;
      font-size: 0.875rem;
      font-family: inherit;
      background: #fff;
      color: var(--ink);
    }
    .input { min-width: 240px; flex: 1; }
    .seg-group { display: flex; flex-wrap: wrap; gap: 4px; background: #f1f5f9; padding: 4px; border-radius: 8px; }
    .seg-btn {
      border: none; background: transparent; padding: 6px 12px; border-radius: 6px;
      cursor: pointer; font-size: 0.82rem; font-weight: 600; color: var(--muted); font-family: inherit;
    }
    .seg-btn.active { background: #fff; color: var(--ink); box-shadow: 0 1px 2px rgba(0,0,0,0.06); }
    .table-wrap {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      overflow-x: auto;
      margin-top: 16px;
    }
    table { width: 100%; border-collapse: collapse; text-align: left; font-size: 0.88rem; }
    th, td { padding: 11px 14px; border-bottom: 1px solid var(--border); }
    th { background: #f8fafc; font-weight: 600; color: var(--muted); font-size: 0.8rem; }
    tbody tr:hover { background: #f8fafc; cursor: pointer; }
    .status-tag { display: inline-flex; align-items: center; gap: 6px; font-weight: 600; font-size: 0.8rem; padding: 3px 8px; border-radius: 6px; white-space: nowrap; }
    .st-pass { background: var(--accent-soft); color: var(--accent); }
    .st-fail { background: var(--danger-soft); color: var(--danger); }
    .st-warn { background: var(--warn-soft); color: var(--warn); }
    .st-abs { background: #f1f5f9; color: var(--muted); }
    .modal-backdrop {
      position: fixed; inset: 0; background: rgba(15,23,42,0.55); display: none;
      align-items: center; justify-content: center; padding: 16px; z-index: 50;
    }
    .modal-backdrop.open { display: flex; }
    .modal-card {
      background: #fff; border-radius: 12px; max-width: 820px; width: 100%;
      max-height: 92vh; overflow-y: auto; padding: 24px; border: 1px solid var(--border);
    }
    @media print {
      .no-print { display: none !important; }
      .modal-backdrop { position: static; background: none; padding: 0; display: block !important; }
      .modal-card { border: none; max-height: none; overflow: visible; padding: 0; }
    }
  </style>
</head>
<body>
  <div class="container no-print">
    <header class="header-card">
      <div>
        <h1 class="college-title" id="h-college"></h1>
        <p class="sub-text" id="h-address"></p>
        <p class="exam-title" id="h-exam"></p>
      </div>
      <button class="btn btn-primary" id="lang-btn"></button>
    </header>
    <section class="kpi-grid" id="kpi-grid"></section>
    <section class="toolbar">
      <input class="input" id="search-input" type="search" />
      <div class="seg-group" id="status-filters"></div>
      <select class="select" id="subject-filter"></select>
      <select class="select" id="sort-select"></select>
    </section>
    <section class="table-wrap">
      <table>
        <thead>
          <tr id="table-head"></tr>
        </thead>
        <tbody id="table-body"></tbody>
      </table>
    </section>
  </div>
  <div class="modal-backdrop" id="modal-backdrop">
    <div class="modal-card" id="modal-content"></div>
  </div>
  <script>
    const studentsData = ${serialized};
    const SUBJECTS = [
      { key: 'bn1', bn: 'বাংলা ১ম পত্র', en: 'Bangla 1st Paper', comp: true, mcq: true, full: 100, mPass: 10, cPass: 23 },
      { key: 'bn2', bn: 'বাংলা ২য় পত্র', en: 'Bangla 2nd Paper', comp: true, mcq: false, full: 100, wPass: 33 },
      { key: 'en1', bn: 'ইংরেজি ১ম পত্র', en: 'English 1st Paper', comp: true, mcq: false, full: 50, wPass: 17 },
      { key: 'en2', bn: 'ইংরেজি ২য় পত্র', en: 'English 2nd Paper', comp: true, mcq: false, full: 100, wPass: 33 },
      { key: 'ict', bn: 'আইসিটি', en: 'ICT', comp: true, mcq: true, full: 100, mPass: 10, cPass: 23 },
      { key: 'econ', bn: 'অর্থনীতি', en: 'Economics', comp: false, mcq: true, full: 100, mPass: 10, cPass: 23 },
      { key: 'soc', bn: 'সমাজবিজ্ঞান', en: 'Sociology', comp: false, mcq: true, full: 100, mPass: 10, cPass: 23 },
      { key: 'civ', bn: 'পৌরনীতি ও সুশাসন', en: 'Civics & Good Governance', comp: false, mcq: true, full: 100, mPass: 10, cPass: 23 },
      { key: 'hist', bn: 'ইসলামের ইতিহাস ও সংস্কৃতি', en: 'Islamic History & Culture', comp: false, mcq: true, full: 100, mPass: 10, cPass: 23 },
      { key: 'logic', bn: 'যুক্তিবিদ্যা', en: 'Logic', comp: false, mcq: true, full: 100, mPass: 10, cPass: 23 }
    ];
    let lang = 'bn', statusFilter = 'all', subjectFilter = 'all', sortMode = 'roll', query = '';
    const bnDigits = ['০','১','২','৩','৪','৫','৬','৭','৮','৯'];
    const fmt = (v) => lang === 'bn' ? String(v).replace(/\\d/g, d => bnDigits[d]) : String(v);
    const normSearch = (s) => String(s).replace(/[০-৯]/g, d => bnDigits.indexOf(d)).toLowerCase();

    function evaluate() {
      const totals = studentsData.filter(s => s.total > 0).map(s => s.total).sort((a,b)=>b-a);
      const rankMap = new Map();
      totals.forEach((t,i) => { if (!rankMap.has(t)) rankMap.set(t, i+1); });
      return studentsData.map(s => {
        if (s.total === 0) return { s, rank: null, subs: [], failed: [], pending: [], passedCount: 0, overall: 'absent' };
        const pendingKeys = s._pendingKeys || [];
        const subs = SUBJECTS.map(m => {
          const val = s[m.key];
          if (m.mcq) {
            if (pendingKeys.includes(m.key)) return { m, mcq: null, cq: null, tot: null, st: 'pending', reason: '' };
            if (val === null) return m.comp ? { m, mcq: null, cq: null, tot: null, st: 'fail', reason: 'absent' } : { m, mcq: null, cq: null, tot: null, st: 'na', reason: '' };
            const [mcq, cq] = val;
            const pm = mcq >= m.mPass, pc = cq >= m.cPass;
            const reason = !pm && !pc ? 'mcq_cq' : !pm ? 'mcq' : !pc ? 'cq' : '';
            return { m, mcq, cq, tot: mcq+cq, st: pm && pc ? 'pass' : 'fail', reason };
          } else {
            if (val === null) return { m, mcq: null, cq: null, tot: null, st: 'fail', reason: 'absent' };
            const ok = val >= m.wPass;
            return { m, mcq: null, cq: val, tot: val, st: ok ? 'pass' : 'fail', reason: ok ? '' : 'written' };
          }
        });
        const failed = subs.filter(x => x.st === 'fail');
        const pending = subs.filter(x => x.st === 'pending');
        const passedCount = subs.filter(x => x.st === 'pass').length;
        const overall = failed.length > 0 ? 'failed' : (pending.length > 0 ? 'provisional' : 'passed');
        return { s, rank: rankMap.get(s.total) || null, subs, failed, pending, passedCount, overall };
      });
    }

    function reasonText(x) {
      if (x.st === 'pass') return lang==='bn' ? 'উত্তীর্ণ' : 'PASS';
      if (x.st === 'na') return lang==='bn' ? 'প্রযোজ্য নয়' : 'N/A';
      if (x.st === 'pending') return lang==='bn' ? 'তথ্য বাকি' : 'Pending';
      if (x.reason === 'absent') return lang==='bn' ? 'অনুপস্থিত / অকৃতকার্য' : 'Absent / Fail';
      if (x.reason === 'mcq') return lang==='bn' ? 'MCQ (<১০)' : 'Failed in MCQ (<10)';
      if (x.reason === 'cq') return lang==='bn' ? 'CQ (<২৩)' : 'Failed in CQ (<23)';
      if (x.reason === 'mcq_cq') return lang==='bn' ? 'MCQ ও CQ অকৃতকার্য' : 'Failed in MCQ & CQ';
      return lang==='bn' ? 'লিখিত অকৃতকার্য' : 'Failed in Written (<' + x.m.wPass + ')';
    }

    function render() {
      const evaluated = evaluate();
      document.getElementById('h-college').textContent = lang==='bn' ? 'আলীরগাঁও কলেজ' : 'Alirgaon College';
      document.getElementById('h-address').textContent = lang==='bn' ? 'ডাক: লাফনাউট, গোয়াইনঘাট, সিলেট' : 'Post: Lafnaut, Gowainghat, Sylhet';
      document.getElementById('h-exam').textContent = lang==='bn' ? 'প্রাক-নির্বাচনী পরীক্ষা-২০২৬ এর ফলাফল বিবরণী — মানবিক বিভাগ' : 'Pre-Test Exam 2026 Result Sheet — Humanities';
      document.getElementById('lang-btn').textContent = lang==='bn' ? 'English' : 'বাংলা';

      const totalCount = evaluated.length;
      const presentCount = evaluated.filter(e => e.overall !== 'absent').length;
      const passedCount = evaluated.filter(e => e.overall === 'passed').length;
      const failedCount = evaluated.filter(e => e.overall === 'failed').length;
      const absentCount = evaluated.filter(e => e.overall === 'absent').length;

      const kpis = [
        [lang==='bn'?'মোট পরীক্ষার্থী':'Total Students', totalCount],
        [lang==='bn'?'উপস্থিত পরীক্ষার্থী':'Present Students', presentCount],
        [lang==='bn'?'সকল বিষয়ে উত্তীর্ণ':'All-Subject Passed', passedCount],
        [lang==='bn'?'অকৃতকার্য (১+ বিষয়)':'Failed (1+ Subjects)', failedCount],
        [lang==='bn'?'অনুপস্থিত':'Absent Students', absentCount],
      ];
      document.getElementById('kpi-grid').innerHTML = kpis.map(([l,v]) => '<div class="kpi-card"><div class="kpi-label">'+l+'</div><div class="kpi-val mono">'+fmt(v)+'</div></div>').join('');

      document.getElementById('search-input').placeholder = lang==='bn' ? 'রোল নং বা নাম দিয়ে খুঁজুন...' : 'Search by Roll or Name...';
      const sf = [['all', lang==='bn'?'সকল':'All'], ['passed', lang==='bn'?'উত্তীর্ণ':'All Passed'], ['failed', lang==='bn'?'অকৃতকার্য':'Failed'], ['absent', lang==='bn'?'অনুপস্থিত':'Absent']];
      document.getElementById('status-filters').innerHTML = sf.map(([k,lbl]) => '<button class="seg-btn '+(statusFilter===k?'active':'')+'" onclick="setStatus(\\''+k+'\\')">'+lbl+'</button>').join('');

      document.getElementById('subject-filter').innerHTML = '<option value="all">'+(lang==='bn'?'সকল বিষয়':'All Subjects')+'</option>' + SUBJECTS.map(m => '<option value="'+m.key+'" '+(subjectFilter===m.key?'selected':'')+'>'+m[lang]+'</option>').join('');
      document.getElementById('sort-select').innerHTML = [
        ['roll', lang==='bn'?'রোল নং অনুযায়ী':'By Roll No.'],
        ['merit', lang==='bn'?'মেধা তালিকা (সর্বোচ্চ নম্বর)':'Highest Score (Merit List)'],
        ['fewest_failed', lang==='bn'?'সর্বনিম্ন অকৃতকার্য বিষয়':'Fewest Failed Subjects']
      ].map(([k,l]) => '<option value="'+k+'" '+(sortMode===k?'selected':'')+'>'+l+'</option>').join('');

      const q = normSearch(query.trim());
      let list = evaluated.filter(e => {
        if (statusFilter === 'passed' && e.overall !== 'passed' && e.overall !== 'provisional') return false;
        if (statusFilter === 'failed' && e.overall !== 'failed') return false;
        if (statusFilter === 'absent' && e.overall !== 'absent') return false;
        if (subjectFilter !== 'all') {
          if (e.overall === 'absent') return false;
          const sub = e.subs.find(x => x.m.key === subjectFilter);
          if (!sub || sub.st === 'na') return false;
        }
        if (q) {
          const hay = (e.s.roll + ' ' + e.s.nameBn + ' ' + e.s.nameEn).toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      list.sort((a,b) => {
        if (sortMode === 'merit') {
          if (a.overall === 'absent' && b.overall !== 'absent') return 1;
          if (b.overall === 'absent' && a.overall !== 'absent') return -1;
          return (b.s.total - a.s.total) || (a.s.roll - b.s.roll);
        }
        if (sortMode === 'fewest_failed') {
          if (a.overall === 'absent' && b.overall !== 'absent') return 1;
          if (b.overall === 'absent' && a.overall !== 'absent') return -1;
          return (a.failed.length - b.failed.length) || (b.s.total - a.s.total);
        }
        return a.s.roll - b.s.roll;
      });

      const cols = lang==='bn'
        ? ['মেধাক্রম','রোল','শিক্ষার্থীর নাম','মোট নম্বর','উত্তীর্ণ / অকৃতকার্য','ফলাফল','বিস্তারিত']
        : ['Merit','Roll','Student Name','Total','Pass / Fail','Status','Action'];
      document.getElementById('table-head').innerHTML = cols.map(c => '<th>'+c+'</th>').join('');

      document.getElementById('table-body').innerHTML = list.map(e => {
        const badge = e.overall === 'passed'
          ? '<span class="status-tag st-pass">'+(lang==='bn'?'উত্তীর্ণ':'ALL PASSED')+'</span>'
          : e.overall === 'provisional'
          ? '<span class="status-tag st-warn">'+(lang==='bn'?'আংশিক উত্তীর্ণ':'PROVISIONAL')+'</span>'
          : e.overall === 'failed'
          ? '<span class="status-tag st-fail">'+(lang==='bn'?fmt(e.failed.length)+' বিষয়ে অকৃতকার্য':'Failed in '+e.failed.length)+'</span>'
          : '<span class="status-tag st-abs">'+(lang==='bn'?'অনুপস্থিত':'ABSENT')+'</span>';
        const failList = e.failed.length ? e.failed.map(x => x.m[lang]).join(', ') : (e.overall==='absent' ? '—' : (lang==='bn'?'সব উত্তীর্ণ':'All Passed'));
        return '<tr onclick="openModal('+e.s.roll+')">' +
          '<td class="mono">'+(e.rank ? fmt(e.rank) : '—')+'</td>' +
          '<td class="mono"><strong>'+fmt(e.s.roll)+'</strong></td>' +
          '<td><div><strong>'+(lang==='bn'?e.s.nameBn:e.s.nameEn)+'</strong></div><div style="font-size:0.78rem;color:#64748b">'+(lang==='bn'?e.s.nameEn:e.s.nameBn)+'</div></td>' +
          '<td class="mono"><strong>'+fmt(e.s.total)+'</strong></td>' +
          '<td style="font-size:0.8rem;color:#475569;max-width:240px">'+failList+'</td>' +
          '<td>'+badge+'</td>' +
          '<td><button class="btn" onclick="event.stopPropagation();openModal('+e.s.roll+')">'+(lang==='bn'?'বিস্তারিত দেখুন':'View Marksheet')+'</button></td>' +
        '</tr>';
      }).join('');
    }

    window.setStatus = (k) => { statusFilter = k; render(); };
    window.openModal = (roll) => {
      const e = evaluate().find(x => x.s.roll === roll);
      if (!e) return;
      const rows = e.subs.map(x => {
        const stCls = x.st==='pass'?'st-pass':x.st==='fail'?'st-fail':x.st==='pending'?'st-warn':'st-abs';
        return '<tr><td>'+x.m[lang]+'</td><td class="mono">'+fmt(x.m.full)+'</td><td class="mono">'+(x.mcq!==null?fmt(x.mcq):'—')+'</td><td class="mono">'+(x.cq!==null?fmt(x.cq):'—')+'</td><td class="mono"><strong>'+(x.tot!==null?fmt(x.tot):'—')+'</strong></td><td><span class="status-tag '+stCls+'">'+reasonText(x)+'</span></td></tr>';
      }).join('');
      document.getElementById('modal-content').innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #e2e8f0;padding-bottom:12px;margin-bottom:16px">' +
          '<div><h2 style="margin:0;font-size:1.25rem">'+(lang==='bn'?'আলীরগাঁও কলেজ — একাডেমিক নম্বরপত্র':'Alirgaon College — Academic Marksheet')+'</h2><div style="font-size:0.85rem;color:#475569">'+(lang==='bn'?'প্রাক-নির্বাচনী পরীক্ষা-২০২৬ (মানবিক বিভাগ)':'Pre-Test Exam 2026 (Humanities)')+'</div></div>' +
          '<div class="no-print" style="display:flex;gap:8px"><button class="btn btn-primary" onclick="window.print()">'+(lang==='bn'?'প্রিন্ট করুন':'Print')+'</button><button class="btn" onclick="closeModal()">'+(lang==='bn'?'বন্ধ করুন':'Close')+'</button></div>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;margin-bottom:16px;font-size:0.9rem">' +
          '<div><strong>'+(lang==='bn'?'নাম: ':'Name: ')+'</strong>'+(lang==='bn'?e.s.nameBn:e.s.nameEn)+'</div>' +
          '<div><strong>'+(lang==='bn'?'রোল: ':'Roll: ')+'</strong><span class="mono">'+fmt(e.s.roll)+'</span></div>' +
          '<div><strong>'+(lang==='bn'?'মোট নম্বর: ':'Total: ')+'</strong><span class="mono">'+fmt(e.s.total)+'</span></div>' +
          '<div><strong>'+(lang==='bn'?'মেধাক্রম: ':'Merit Rank: ')+'</strong><span class="mono">'+(e.rank?fmt(e.rank):'—')+'</span></div>' +
        '</div>' +
        '<table><thead><tr><th>'+(lang==='bn'?'বিষয়':'Subject')+'</th><th>'+(lang==='bn'?'পূর্ণমান':'Full')+'</th><th>MCQ</th><th>'+(lang==='bn'?'CQ / লিখিত':'CQ / Written')+'</th><th>'+(lang==='bn'?'মোট':'Total')+'</th><th>'+(lang==='bn'?'অবস্থা':'Status')+'</th></tr></thead><tbody>'+rows+'</tbody></table>';
      document.getElementById('modal-backdrop').classList.add('open');
    };
    window.closeModal = () => document.getElementById('modal-backdrop').classList.remove('open');
    document.getElementById('modal-backdrop').addEventListener('click', (ev) => { if (ev.target.id === 'modal-backdrop') closeModal(); });
    document.getElementById('lang-btn').addEventListener('click', () => { lang = lang==='bn'?'en':'bn'; render(); });
    document.getElementById('search-input').addEventListener('input', (ev) => { query = ev.target.value; render(); });
    document.getElementById('subject-filter').addEventListener('change', (ev) => { subjectFilter = ev.target.value; render(); });
    document.getElementById('sort-select').addEventListener('change', (ev) => { sortMode = ev.target.value; render(); });
    render();
  </script>
</body>
</html>`;
}
