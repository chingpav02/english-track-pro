import React, { useState, useMemo } from 'react';
import {
  Volume2,
  Printer,
  Search,
  Eye,
  EyeOff,
  CheckCircle2,
  Circle,
  Sparkles,
  Keyboard,
  Table as TableIcon,
  ArrowRight,
  RotateCcw,
  Lightbulb
} from 'lucide-react';
import {
  ALL_12_TENSES,
  VERBS_V1_V2_V3,
  VERB_PATTERNS,
  REGULAR_ED_RULES
} from '../data/tensesVerbsData';
import { speakEnglish, playChime } from '../utils/analytics';

export function TensesExplorer({ onOpenPrintTemplate }) {
  const [filter, setFilter] = useState('all'); // 'all' | 'core' | 'present' | 'past' | 'future'

  const filtered = useMemo(() => {
    if (filter === 'core') return ALL_12_TENSES.filter((t) => t.core);
    if (filter === 'present' || filter === 'past' || filter === 'future') {
      return ALL_12_TENSES.filter((t) => t.group === filter);
    }
    return ALL_12_TENSES;
  }, [filter]);

  const groupStyle = (group) => {
    if (group === 'present') return 'bg-blue-50 text-blue-700 border-blue-200';
    if (group === 'past') return 'bg-amber-50 text-amber-800 border-amber-200';
    return 'bg-violet-50 text-violet-700 border-violet-200';
  };

  return (
    <div className="space-y-5">
      {/* Header & Filters */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            ទាំង ១២ កាលក្នុងភាសាអង់គ្លេស (Complete 12 English Tenses)
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            បើអ្នកទើបចាប់ផ្ដើម សូមផ្ដោតលើ <strong>«៦ កាលសំខាន់ប្រើរាល់ថ្ងៃ»</strong> ជាមុនសិន (ប្រើជិត 90% ក្នុងជីវិតពិត!)
          </p>
        </div>
        <button
          onClick={() => onOpenPrintTemplate('sys-grammar')}
          className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 w-fit cursor-pointer shrink-0"
        >
          <Printer className="w-4 h-4" /> ព្រីនតារាង ១២ កាល (A4)
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { id: 'all', label: 'ទាំង ១២ កាល (12)' },
          { id: 'core', label: '⭐ ៦ កាលសំខាន់ប្រើរាល់ថ្ងៃ (Core 6)' },
          { id: 'present', label: 'បច្ចុប្បន្ន (Present 4)' },
          { id: 'past', label: 'អតីត (Past 4)' },
          { id: 'future', label: 'អនាគត (Future 4)' }
        ].map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
              filter === f.id
                ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Tense Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map((t) => (
          <div
            key={t.id}
            className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-md transition flex flex-col justify-between space-y-3.5"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${groupStyle(t.group)}`}>
                  {t.groupKm}
                </span>
                <span
                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                    t.core ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {t.importance}
                </span>
              </div>

              <div>
                <h3 className="text-base font-extrabold text-slate-900">{t.name}</h3>
                <div className="text-xs font-semibold text-blue-700">{t.khmer}</div>
              </div>

              {/* +, -, ? Formulas */}
              <div className="rounded-xl bg-slate-900 text-white p-3.5 space-y-1.5 font-mono-num text-xs">
                <div className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded bg-emerald-500/20 text-emerald-300 font-bold flex items-center justify-center shrink-0">
                    +
                  </span>
                  <span className="text-emerald-200 font-bold">{t.positive}</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded bg-rose-500/20 text-rose-300 font-bold flex items-center justify-center shrink-0">
                    -
                  </span>
                  <span className="text-rose-200">{t.negative}</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded bg-sky-500/20 text-sky-300 font-bold flex items-center justify-center shrink-0">
                    ?
                  </span>
                  <span className="text-sky-200">{t.question}</span>
                </div>
              </div>

              {/* Usage & Signals */}
              <div className="space-y-1.5 text-xs">
                <div className="text-slate-700 leading-relaxed">
                  <strong className="text-slate-900">ការប្រើប្រាស់៖ </strong>
                  {t.usageKm}
                </div>
                <div className="text-slate-600">
                  <strong className="text-slate-800">ពាក្យសម្គាល់៖ </strong>
                  <span className="font-mono-num text-blue-700">{t.signals}</span>
                </div>
              </div>

              {/* Audio Examples */}
              <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3 space-y-1.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-slate-900">+ {t.examples.pos}</span>
                  <button
                    onClick={() => speakEnglish(t.examples.pos, 0.92)}
                    className="p-1.5 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 shrink-0 cursor-pointer"
                    title="ស្តាប់ប្រយោគ"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="text-blue-800 font-medium">{t.examples.km}</div>
                <div className="text-slate-600 pt-1 border-t border-slate-200/70 space-y-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <span>- {t.examples.neg}</span>
                    <button
                      onClick={() => speakEnglish(t.examples.neg, 0.92)}
                      className="text-slate-400 hover:text-blue-600 cursor-pointer"
                    >
                      <Volume2 className="w-3 h-3" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span>? {t.examples.q}</span>
                    <button
                      onClick={() => speakEnglish(t.examples.q, 0.92)}
                      className="text-slate-400 hover:text-blue-600 cursor-pointer"
                    >
                      <Volume2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200/70 text-[11px] text-amber-950 flex items-start gap-2">
              <Lightbulb className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
              <span>{t.tipKm}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function VerbsTrainer({ masteredCards, onToggleMastered, onOpenPrintTemplate }) {
  const [mode, setMode] = useState('table'); // 'table' | 'drill'
  const [patternFilter, setPatternFilter] = useState('ALL');
  const [search, setSearch] = useState('');
  const [hideAnswers, setHideAnswers] = useState(false);
  const [revealedIds, setRevealedIds] = useState({});

  // Rapid Typing Drill State
  const [drillIdx, setDrillIdx] = useState(0);
  const [inputV2, setInputV2] = useState('');
  const [inputV3, setInputV3] = useState('');
  const [drillResult, setDrillResult] = useState(null); // null | 'correct' | 'wrong'
  const [drillStreak, setDrillStreak] = useState(0);

  const filteredVerbs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return VERBS_V1_V2_V3.filter((v) => {
      if (patternFilter !== 'ALL' && v.pattern !== patternFilter) return false;
      if (!q) return true;
      return (
        v.v1.toLowerCase().includes(q) ||
        v.v2.toLowerCase().includes(q) ||
        v.v3.toLowerCase().includes(q) ||
        v.km.toLowerCase().includes(q)
      );
    });
  }, [patternFilter, search]);

  const masteredVerbCount = VERBS_V1_V2_V3.filter((v) => masteredCards.includes(v.id)).length;
  const masteredPct = Math.round((masteredVerbCount / VERBS_V1_V2_V3.length) * 100);

  // Drill active verb (skip "be (am/is/are)" or normalize cleanly)
  const drillPool = useMemo(() => VERBS_V1_V2_V3.filter((v) => v.id !== 'v-be'), []);
  const activeDrillVerb = drillPool[drillIdx % drillPool.length];

  const handleCheckDrill = (e) => {
    e.preventDefault();
    const okV2 = inputV2.trim().toLowerCase() === activeDrillVerb.v2.toLowerCase();
    const okV3 = inputV3.trim().toLowerCase() === activeDrillVerb.v3.toLowerCase();
    if (okV2 && okV3) {
      setDrillResult('correct');
      setDrillStreak((s) => s + 1);
      if (!masteredCards.includes(activeDrillVerb.id)) {
        onToggleMastered(activeDrillVerb.id);
      }
      playChime('success');
      speakEnglish(`${activeDrillVerb.v1}, ${activeDrillVerb.v2}, ${activeDrillVerb.v3}`, 0.9);
    } else {
      setDrillResult('wrong');
      setDrillStreak(0);
    }
  };

  const nextDrillVerb = () => {
    setDrillIdx((i) => (i + 1) % drillPool.length);
    setInputV2('');
    setInputV3('');
    setDrillResult(null);
  };

  const randomDrillVerb = () => {
    const next = Math.floor(Math.random() * drillPool.length);
    setDrillIdx(next);
    setInputV2('');
    setInputV3('');
    setDrillResult(null);
  };

  return (
    <div className="space-y-5">
      {/* Header & Progress Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-base font-bold text-slate-900">
            កិរិយាស័ព្ទមិនទៀងទាត់ V1 – V2 – V3 – V-ing ({VERBS_V1_V2_V3.length} ពាក្យស្នូល)
          </h2>
          <p className="text-xs text-slate-500">
            បែងចែកតាមក្រុមលំនាំ (A-A-A, A-B-B, A-B-C, A-B-A) ដើម្បីទន្ទេញឆាប់ចាំជាងតារាងតាមអក្ខរក្រម ៣ ដង!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5">
            <span className="text-xs font-semibold text-slate-600">ចាំហើយ៖</span>
            <div className="w-20 h-2 rounded-full bg-slate-200 overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${masteredPct}%` }} />
            </div>
            <span className="text-xs font-mono-num font-bold text-emerald-700">
              {masteredVerbCount}/{VERBS_V1_V2_V3.length}
            </span>
          </div>

          <button
            onClick={() => onOpenPrintTemplate('sys-verbs')}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-4 h-4" /> ព្រីនតារាង V1–V2–V3 (A4)
          </button>
        </div>
      </div>

      {/* Mode Switcher: Study Table vs Typing Drill */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 p-1 bg-white border border-slate-200 rounded-xl shadow-xs">
          <button
            onClick={() => setMode('table')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
              mode === 'table' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <TableIcon className="w-3.5 h-3.5" /> តារាងរៀន & ស្តាប់សំឡេង
          </button>
          <button
            onClick={() => setMode('drill')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
              mode === 'drill' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Keyboard className="w-3.5 h-3.5" /> ហាត់វាយចម្លើយ V1 → V2 / V3 (+5 XP)
          </button>
        </div>

        {mode === 'table' && (
          <button
            onClick={() => {
              setHideAnswers((h) => !h);
              setRevealedIds({});
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border flex items-center gap-1.5 cursor-pointer ${
              hideAnswers
                ? 'bg-amber-500 text-white border-amber-500'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {hideAnswers ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            {hideAnswers ? 'បង្ហាញ V2 & V3 ទាំងអស់វិញ' : 'លាក់ V2 & V3 ដើម្បីតេស្តខ្លួនឯង'}
          </button>
        )}
      </div>

      {/* MODE A: INTERACTIVE STUDY TABLE */}
      {mode === 'table' && (
        <div className="space-y-4">
          {/* Search + Pattern Filters */}
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="ស្វែងរកពាក្យអង់គ្លេស ឬខ្មែរ (ឧ. write, ទៅ, ញ៉ាំ, catch)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setPatternFilter('ALL')}
                className={`px-3 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                  patternFilter === 'ALL'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-600 border-slate-200'
                }`}
              >
                ទាំងអស់ ({VERBS_V1_V2_V3.length})
              </button>
              {Object.entries(VERB_PATTERNS).map(([key, meta]) => (
                <button
                  key={key}
                  onClick={() => setPatternFilter(key)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                    patternFilter === key
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {meta.short}
                </button>
              ))}
            </div>
          </div>

          {/* Verbs Table */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
                    <th className="py-3 px-3 font-semibold w-10 text-center">ចាំ</th>
                    <th className="py-3 px-3 font-semibold">ក្រុម</th>
                    <th className="py-3 px-3 font-semibold">V1 (ដើម)</th>
                    <th className="py-3 px-3 font-semibold">V2 (Past Simple)</th>
                    <th className="py-3 px-3 font-semibold">V3 (Past Participle)</th>
                    <th className="py-3 px-3 font-semibold">V-ing</th>
                    <th className="py-3 px-3 font-semibold">ន័យភាសាខ្មែរ</th>
                    <th className="py-3 px-3 font-semibold text-center">ស្តាប់</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredVerbs.map((v) => {
                    const isMastered = masteredCards.includes(v.id);
                    const pMeta = VERB_PATTERNS[v.pattern];
                    const isRevealed = !hideAnswers || revealedIds[v.id];

                    return (
                      <tr
                        key={v.id}
                        className={`transition ${isMastered ? 'bg-emerald-50/35' : 'hover:bg-slate-50/80'}`}
                      >
                        <td className="py-2.5 px-3 text-center">
                          <button
                            onClick={() => {
                              onToggleMastered(v.id);
                              if (!isMastered) playChime('success');
                            }}
                            className="cursor-pointer"
                            title={isMastered ? 'ចាំហើយ (+5 XP)' : 'ធីកថា ចាំពាក្យនេះហើយ'}
                          >
                            {isMastered ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 mx-auto" />
                            ) : (
                              <Circle className="w-4 h-4 text-slate-300 hover:text-emerald-500 mx-auto" />
                            )}
                          </button>
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap">
                          <span
                            className="text-[10px] font-extrabold px-2 py-0.5 rounded-full"
                            style={{ backgroundColor: pMeta.bg, color: pMeta.color }}
                          >
                            {pMeta.short}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 font-extrabold text-slate-900 font-mono-num">{v.v1}</td>
                        <td className="py-2.5 px-3 font-mono-num">
                          {isRevealed ? (
                            <span className="font-bold text-blue-700">{v.v2}</span>
                          ) : (
                            <button
                              onClick={() => setRevealedIds((r) => ({ ...r, [v.id]: true }))}
                              className="px-2.5 py-0.5 rounded-md bg-slate-200 hover:bg-blue-100 text-slate-600 text-[11px] font-sans font-semibold cursor-pointer"
                            >
                              ចុចមើល
                            </button>
                          )}
                        </td>
                        <td className="py-2.5 px-3 font-mono-num">
                          {isRevealed ? (
                            <span className="font-bold text-violet-700">{v.v3}</span>
                          ) : (
                            <button
                              onClick={() => setRevealedIds((r) => ({ ...r, [v.id]: true }))}
                              className="px-2.5 py-0.5 rounded-md bg-slate-200 hover:bg-violet-100 text-slate-600 text-[11px] font-sans font-semibold cursor-pointer"
                            >
                              ចុចមើល
                            </button>
                          )}
                        </td>
                        <td className="py-2.5 px-3 font-mono-num text-xs text-slate-500">{v.ving}</td>
                        <td className="py-2.5 px-3">
                          <div className="text-xs font-semibold text-slate-800">{v.km}</div>
                          <div className="text-[11px] text-slate-400 italic">{v.example}</div>
                        </td>
                        <td className="py-2.5 px-3 text-center">
                          <button
                            onClick={() => speakEnglish(`${v.v1}, ${v.v2}, ${v.v3}`, 0.85)}
                            className="p-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600 cursor-pointer"
                            title={`ស្តាប់៖ ${v.v1} - ${v.v2} - ${v.v3}`}
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Regular Verbs (-ed) Rules Box */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
            <h3 className="text-sm font-bold text-slate-900">
              ចំណាំបន្ថែម៖ ច្បាប់បន្ថែម -ed សម្រាប់កិរិយាស័ព្ទទៀងទាត់ (Regular Verbs: V2 = V3 = V1 + ed)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {REGULAR_ED_RULES.map((r, i) => (
                <div key={i} className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs space-y-1">
                  <div className="font-bold text-slate-800">
                    {i + 1}. {r.rule}
                  </div>
                  <div className="font-mono-num text-blue-700">{r.example}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODE B: RAPID V1 -> V2 & V3 TYPING DRILL */}
      {mode === 'drill' && activeDrillVerb && (
        <div className="max-w-xl mx-auto bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
              ក្រុម {activeDrillVerb.pattern} • ពាក្យទី {(drillIdx % drillPool.length) + 1}/{drillPool.length}
            </span>
            <span className="text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
              🔥 ត្រូវជាប់គ្នា៖ {drillStreak} ពាក្យ
            </span>
          </div>

          <div className="text-center py-4 rounded-2xl bg-slate-900 text-white space-y-1.5">
            <div className="text-[11px] uppercase tracking-widest text-slate-400">វាយបញ្ចូល V2 និង V3 នៃពាក្យ</div>
            <div className="text-4xl font-extrabold font-mono-num text-emerald-300">{activeDrillVerb.v1}</div>
            <div className="text-sm text-blue-200 font-semibold">{activeDrillVerb.km}</div>
          </div>

          <form onSubmit={handleCheckDrill} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">V2 (Past Simple)</label>
                <input
                  type="text"
                  required
                  autoComplete="off"
                  value={inputV2}
                  onChange={(e) => setInputV2(e.target.value)}
                  placeholder="ឧ. went / wrote"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono-num focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">V3 (Past Participle)</label>
                <input
                  type="text"
                  required
                  autoComplete="off"
                  value={inputV3}
                  onChange={(e) => setInputV3(e.target.value)}
                  placeholder="ឧ. gone / written"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono-num focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {drillResult && (
              <div
                className={`p-3.5 rounded-xl border text-xs space-y-1 ${
                  drillResult === 'correct'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-rose-50 border-rose-200 text-rose-900'
                }`}
              >
                <div className="font-bold text-sm">
                  {drillResult === 'correct' ? '✓ ត្រឹមត្រូវ ១០០%! (+5 XP)' : '✗ មិនទាន់ត្រូវទេ — មើលចម្លើយត្រឹមត្រូវ៖'}
                </div>
                <div className="font-mono-num font-bold text-sm">
                  {activeDrillVerb.v1} → {activeDrillVerb.v2} → {activeDrillVerb.v3}
                </div>
                <div className="italic opacity-90">ឧទាហរណ៍៖ “{activeDrillVerb.example}”</div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={randomDrillVerb}
                className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> ចាប់ពាក្យចៃដន្យ
              </button>

              <div className="flex gap-2">
                {drillResult ? (
                  <button
                    type="button"
                    onClick={nextDrillVerb}
                    className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    ពាក្យបន្ទាប់ <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                  >
                    ពិនិត្យចម្លើយ
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
