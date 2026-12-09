import React, { useState, useMemo, useEffect } from 'react';
import {
  Volume2,
  Printer,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Lightbulb,
  ArrowRight,
  BookOpen,
  Plus,
  Languages,
  Sparkles,
  Puzzle
} from 'lucide-react';
import {
  PRONOUNS_TABLE,
  WH_QUESTIONS_TABLE,
  WORD_ORDER_TRAPS,
  ARTICLES_AND_EXTRA_RULES,
  SENTENCE_PUZZLES,
  GRADED_READERS
} from '../data/foundationsData';
import { speakEnglish, playChime } from '../utils/analytics';

// ============================================================
// 1. GRAMMAR FOUNDATIONS EXPLORER (Pronouns, Wh, Word Order)
// ============================================================
export function FoundationsExplorer({ onOpenPrintTemplate }) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            មូលដ្ឋានគ្រឹះសំខាន់ៗដែលជនជាតិខ្មែរត្រូវចេះមុនគេ (Core Grammar Foundations)
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            តារាងសព្វនាម (I/me/my/myself), ពាក្យសួរ ១២ ពាក្យ, អន្ទាក់លំដាប់ពាក្យខ្មែរ–អង់គ្លេស, Articles, Passive & If-Clauses
          </p>
        </div>
        <button
          onClick={() => onOpenPrintTemplate('sys-foundations')}
          className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 w-fit cursor-pointer shrink-0"
        >
          <Printer className="w-4 h-4" /> ព្រីនសន្លឹកមូលដ្ឋានគ្រឹះ (A4)
        </button>
      </div>

      {/* 1. Pronouns Table */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
        <div>
          <h3 className="text-sm font-extrabold text-slate-900">
            ១. តារាងសព្វនាមទាំង ៥ ទម្រង់ (Pronouns: I / me / my / mine / myself)
          </h3>
          <p className="text-xs text-slate-500">
            Subject (ប្រធានមុខ V) • Object (កម្មបទក្រោយ V/Prep) • Possessive Adj (មុខនាម៖ my book) • Possessive Pronoun (ឈរតែឯង៖ It is mine)
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
                <th className="py-2.5 px-3 font-semibold">Subject (ប្រធាន)</th>
                <th className="py-2.5 px-3 font-semibold">Object (កម្មបទ)</th>
                <th className="py-2.5 px-3 font-semibold">Possessive Adj (+ នាម)</th>
                <th className="py-2.5 px-3 font-semibold">Possessive Pron</th>
                <th className="py-2.5 px-3 font-semibold">Reflexive (ខ្លួនឯង)</th>
                <th className="py-2.5 px-3 font-semibold">ន័យខ្មែរ</th>
                <th className="py-2.5 px-3 text-center">ស្តាប់</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {PRONOUNS_TABLE.map((row) => (
                <tr key={row.subject} className="hover:bg-slate-50/70">
                  <td className="py-2.5 px-3 font-mono-num font-extrabold text-slate-900">{row.subject}</td>
                  <td className="py-2.5 px-3 font-mono-num font-bold text-blue-700">{row.object}</td>
                  <td className="py-2.5 px-3 font-mono-num font-bold text-emerald-700">{row.possAdj}</td>
                  <td className="py-2.5 px-3 font-mono-num font-bold text-violet-700">{row.possPron}</td>
                  <td className="py-2.5 px-3 font-mono-num text-amber-700 font-semibold">{row.reflexive}</td>
                  <td className="py-2.5 px-3 text-slate-700 font-medium">{row.km}</td>
                  <td className="py-2.5 px-3 text-center">
                    <button
                      onClick={() =>
                        speakEnglish(
                          `${row.subject}, ${row.object}, ${row.possAdj.replace(' (+ N)', '')}, ${
                            row.possPron === '—' ? '' : row.possPron
                          }, ${row.reflexive}`,
                          0.85
                        )
                      }
                      className="p-1.5 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 2. Khmer vs English Word Order Traps */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
        <div>
          <h3 className="text-sm font-extrabold text-slate-900">
            ២. អន្ទាក់លំដាប់ពាក្យ «ខ្មែរ vs អង់គ្លេស» (ត្រូវចងចាំ ៥ ក្បួននេះ!)
          </h3>
          <p className="text-xs text-slate-500">
            ជនជាតិខ្មែរភាគច្រើនសរសេរអង់គ្លេសខុសព្រោះរៀបពាក្យតាមលំដាប់ខ្មែរ — ស្វែងយល់ ៥ ចំណុចនេះភ្លាម!
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {WORD_ORDER_TRAPS.map((t, i) => (
            <div key={i} className="p-4 rounded-xl border border-slate-200 bg-slate-50/40 space-y-2">
              <div className="text-xs font-extrabold text-slate-900">
                {i + 1}. {t.title}
              </div>
              <div className="text-xs text-slate-600">ខ្មែរ៖ «{t.khmer}»</div>
              <div className="flex items-start gap-1.5 text-xs text-rose-700">
                <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span className="line-through font-semibold">{t.wrong}</span>
              </div>
              <div className="flex items-start gap-1.5 text-xs text-emerald-700">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span className="font-bold">{t.right}</span>
              </div>
              <p className="text-[11px] text-slate-500 pt-1 border-t border-slate-200/70">{t.explain}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Wh-Questions 12 Words */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
        <h3 className="text-sm font-extrabold text-slate-900">៣. ពាក្យសួរសំខាន់ៗទាំង ១២ (Wh-Questions & How...)</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {WH_QUESTIONS_TABLE.map((w) => (
            <div
              key={w.word}
              className="p-3.5 rounded-xl border border-slate-200 hover:border-blue-300 transition flex flex-col justify-between gap-2"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-num font-extrabold text-blue-700 text-sm">{w.word}</span>
                  <button
                    onClick={() => speakEnglish(w.example, 0.9)}
                    className="p-1 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="text-xs font-bold text-slate-900 mt-0.5">{w.km}</div>
                <div className="text-[11px] text-slate-500">{w.usage}</div>
              </div>
              <div className="text-[11px] italic text-slate-700 bg-slate-50 p-2 rounded-lg border border-slate-100">
                “{w.example}”
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Articles, Countable, Conditionals, Passive */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
        <h3 className="text-sm font-extrabold text-slate-900">
          ៤. ច្បាប់ស្នូលបន្ថែម៖ Articles (a/an/the), Countable, If-Conditionals & Passive Voice
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {ARTICLES_AND_EXTRA_RULES.map((item, idx) => (
            <div key={idx} className="p-4 rounded-xl border border-slate-200 space-y-2">
              <div className="text-sm font-bold text-slate-900">{item.topic}</div>
              <div className="p-2.5 rounded-lg bg-slate-900 text-emerald-300 font-mono-num text-[11px] font-semibold">
                {item.formula}
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">{item.km}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// 2. KHMER -> ENGLISH SENTENCE BUILDER GAME
// ============================================================
function deterministicShuffle(arr, seedStr) {
  const copy = arr.map((word, idx) => ({ id: `${idx}-${word}`, word }));
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) seed = (seed * 31 + seedStr.charCodeAt(i)) % 9973;
  for (let i = copy.length - 1; i > 0; i--) {
    seed = (seed * 16807) % 2147483647;
    const j = seed % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  // Ensure not identical to original order
  if (copy.every((c, idx) => c.word === arr[idx]) && copy.length > 1) {
    [copy[0], copy[1]] = [copy[1], copy[0]];
  }
  return copy;
}

export function SentenceBuilderGame({ solvedPuzzles, onSolvePuzzle }) {
  const [levelFilter, setLevelFilter] = useState('ALL');
  const [idx, setIdx] = useState(0);
  const [selectedChips, setSelectedChips] = useState([]);
  const [status, setStatus] = useState(null); // null | 'correct' | 'wrong'
  const [showHint, setShowHint] = useState(false);

  const pool = useMemo(() => {
    if (levelFilter === 'ALL') return SENTENCE_PUZZLES;
    return SENTENCE_PUZZLES.filter((p) => p.level === levelFilter);
  }, [levelFilter]);

  const activePuzzle = pool[idx % Math.max(1, pool.length)];

  const scrambledChips = useMemo(() => {
    if (!activePuzzle) return [];
    return deterministicShuffle(activePuzzle.words, activePuzzle.id);
  }, [activePuzzle]);

  useEffect(() => {
    setSelectedChips([]);
    setStatus(null);
    setShowHint(false);
  }, [activePuzzle?.id]);

  const availableChips = scrambledChips.filter(
    (chip) => !selectedChips.some((s) => s.id === chip.id)
  );

  const handleCheck = () => {
    if (!activePuzzle) return;
    const built = selectedChips.map((c) => c.word).join(' ');
    const target = activePuzzle.words.join(' ');
    if (built === target) {
      setStatus('correct');
      onSolvePuzzle(activePuzzle.id);
      playChime('success');
      speakEnglish(target, 0.92);
    } else {
      setStatus('wrong');
    }
  };

  if (!activePuzzle) return null;

  const isSolvedBefore = solvedPuzzles.includes(activePuzzle.id);

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <Puzzle className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">
              លំហាត់តម្រៀបពាក្យជាប្រយោគ (Khmer → English Builder)
            </h2>
            <p className="text-xs text-slate-500">
              ហាត់រៀបលំដាប់ពាក្យអង់គ្លេសឱ្យត្រូវក្បួន — ដោះបាន ១ លំហាត់ = <strong className="text-amber-600">+15 XP</strong>!
            </p>
          </div>
        </div>
        <div className="text-xs font-bold px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 font-mono-num">
          សម្រេចបាន {solvedPuzzles.length} / {SENTENCE_PUZZLES.length}
        </div>
      </div>

      {/* Level Pills */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          {['ALL', 'A1', 'A2', 'B1'].map((lv) => (
            <button
              key={lv}
              onClick={() => {
                setLevelFilter(lv);
                setIdx(0);
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                levelFilter === lv
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {lv === 'ALL' ? `ទាំងអស់ (${SENTENCE_PUZZLES.length})` : `កម្រិត ${lv}`}
            </button>
          ))}
        </div>
        <span className="text-xs font-mono-num text-slate-500">
          លំហាត់ទី {(idx % pool.length) + 1} / {pool.length}
        </span>
      </div>

      {/* Puzzle Workspace Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 border border-blue-200">
            កម្រិត {activePuzzle.level}
          </span>
          {isSolvedBefore && (
            <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> ធ្លាប់ធ្វើត្រូវហើយ
            </span>
          )}
        </div>

        {/* Khmer Target Prompt */}
        <div className="p-4 rounded-xl bg-gradient-to-r from-slate-900 to-indigo-950 text-white">
          <div className="text-[11px] text-blue-300 font-semibold mb-1">
            ចូរតម្រៀបពាក្យអង់គ្លេសខាងក្រោមឱ្យត្រូវន័យ៖
          </div>
          <div className="text-lg font-bold leading-snug">«{activePuzzle.khmer}»</div>
        </div>

        {/* Built Answer Drop Zone */}
        <div>
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span className="font-semibold">ប្រយោគដែលអ្នកតម្រៀប (ចុចលើពាក្យដើម្បីដកចេញវិញ)៖</span>
            {selectedChips.length > 0 && (
              <button
                onClick={() => {
                  setSelectedChips([]);
                  setStatus(null);
                }}
                className="text-rose-600 hover:underline font-semibold flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" /> លុបតម្រៀបថ្មី
              </button>
            )}
          </div>
          <div
            className={`min-h-[68px] p-3.5 rounded-2xl border-2 border-dashed flex flex-wrap gap-2 items-center transition ${
              status === 'correct'
                ? 'border-emerald-400 bg-emerald-50/50'
                : status === 'wrong'
                ? 'border-rose-400 bg-rose-50/50'
                : 'border-slate-300 bg-slate-50/70'
            }`}
          >
            {selectedChips.length === 0 ? (
              <span className="text-xs text-slate-400">ចុចលើប្លុកពាក្យខាងក្រោមតាមលំដាប់...</span>
            ) : (
              selectedChips.map((chip) => (
                <button
                  key={chip.id}
                  onClick={() => {
                    setSelectedChips((prev) => prev.filter((c) => c.id !== chip.id));
                    setStatus(null);
                  }}
                  className="px-3.5 py-2 rounded-xl bg-blue-600 text-white text-sm font-bold shadow-xs hover:bg-blue-700 transition cursor-pointer"
                >
                  {chip.word}
                </button>
              ))
            )}
          </div>
        </div>

        {/* Scrambled Word Bank */}
        <div className="flex flex-wrap gap-2 pt-1">
          {availableChips.map((chip) => (
            <button
              key={chip.id}
              onClick={() => {
                setSelectedChips((prev) => [...prev, chip]);
                setStatus(null);
              }}
              className="px-3.5 py-2 rounded-xl bg-white border-2 border-slate-200 hover:border-blue-500 hover:bg-blue-50 text-slate-800 text-sm font-bold shadow-2xs transition cursor-pointer"
            >
              {chip.word}
            </button>
          ))}
        </div>

        {/* Hint Box */}
        {showHint && (
          <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 flex items-start gap-2">
            <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>
              <strong>គន្លឹះ៖ </strong>
              {activePuzzle.hint}
            </span>
          </div>
        )}

        {/* Result Banner */}
        {status === 'correct' && (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-2">
            <div className="text-emerald-900">
              <div className="text-sm font-extrabold flex items-center gap-1.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" /> ត្រឹមត្រូវ ១០០%! (+15 XP)
              </div>
              <div className="text-xs mt-0.5 font-medium">{activePuzzle.words.join(' ')}</div>
            </div>
            <button
              onClick={() => speakEnglish(activePuzzle.words.join(' '), 0.9)}
              className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" /> ស្តាប់ម្ដងទៀត
            </button>
          </div>
        )}

        {status === 'wrong' && (
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-900 space-y-1">
            <div className="font-bold">✗ លំដាប់ពាក្យមិនទាន់ត្រូវទេ — សាកពិនិត្យម្ដងទៀត ឬចុច «មើលគន្លឹះ»!</div>
            <div className="text-rose-700">គន្លឹះ៖ {activePuzzle.hint}</div>
          </div>
        )}

        {/* Bottom Controls */}
        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
          <div className="flex gap-2">
            <button
              onClick={() => setShowHint((h) => !h)}
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 cursor-pointer"
            >
              <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
              {showHint ? 'លាក់គន្លឹះ' : 'មើលគន្លឹះ'}
            </button>
            <button
              onClick={() => {
                setSelectedChips(
                  activePuzzle.words.map((w, i) => ({ id: `${i}-${w}`, word: w }))
                );
                setStatus(null);
              }}
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
            >
              បង្ហាញចម្លើយ
            </button>
          </div>

          <div className="flex gap-2">
            {status === 'correct' ? (
              <button
                onClick={() => setIdx((i) => (i + 1) % pool.length)}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                លំហាត់បន្ទាប់ <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleCheck}
                disabled={availableChips.length > 0}
                className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white text-xs font-bold cursor-pointer"
              >
                ពិនិត្យប្រយោគ
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// 3. INTERACTIVE GRADED READER (CLICK ANY KEY WORD FOR KHMER)
// ============================================================
export function GradedReaderLab({
  completedReaders,
  onCompleteReader,
  onSaveWordToSrsAndPrint
}) {
  const [selectedId, setSelectedId] = useState(GRADED_READERS[0].id);
  const [inspectedWord, setInspectedWord] = useState(null);
  const [showFullTranslation, setShowFullTranslation] = useState(false);
  const [quizChoice, setQuizChoice] = useState(null);
  const [savedWordsMap, setSavedWordsMap] = useState({});

  const article = GRADED_READERS.find((r) => r.id === selectedId) || GRADED_READERS[0];

  useEffect(() => {
    setInspectedWord(null);
    setShowFullTranslation(false);
    setQuizChoice(null);
  }, [selectedId]);

  const tokens = useMemo(() => {
    return article.text.split(/(\s+)/);
  }, [article.text]);

  const handleSaveInspected = () => {
    if (!inspectedWord) return;
    onSaveWordToSrsAndPrint({
      en: inspectedWord.word,
      pronunciation: inspectedWord.pron,
      km: inspectedWord.km,
      example: inspectedWord.example
    });
    setSavedWordsMap((prev) => ({ ...prev, [inspectedWord.word.toLowerCase()]: true }));
    playChime('success');
  };

  const isDone = completedReaders.includes(article.id);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      {/* Left Article Selector */}
      <div className="lg:col-span-4 space-y-2.5">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-2.5">
          <div>
            <h2 className="text-sm font-extrabold text-slate-900">អត្ថបទអានតាមកម្រិត (Graded Reader)</h2>
            <p className="text-[11px] text-slate-500">
              ចុចលើពាក្យពណ៌ខៀវក្នុងអត្ថបទដើម្បីមើលន័យខ្មែរ សំឡេងអាន និងរក្សាទុកចូល SRS/Print ភ្លាមៗ!
            </p>
          </div>

          {GRADED_READERS.map((r) => {
            const active = r.id === article.id;
            const done = completedReaders.includes(r.id);
            return (
              <button
                key={r.id}
                onClick={() => setSelectedId(r.id)}
                className={`w-full text-left p-3.5 rounded-xl border transition cursor-pointer ${
                  active
                    ? 'bg-blue-50 border-blue-500 ring-1 ring-blue-500'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-slate-900 text-white">
                    {r.level}
                  </span>
                  {done ? (
                    <span className="text-[11px] font-bold text-emerald-700 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> អានចប់
                    </span>
                  ) : (
                    <span className="text-[11px] text-slate-400">{r.readingTime}</span>
                  )}
                </div>
                <div className="text-xs font-bold text-slate-900">{r.title}</div>
                <div className="text-[11px] text-slate-500 mt-0.5">{r.titleKm}</div>
              </button>
            );
          })}
        </div>

        {/* Instant Khmer Word Inspector Popup Card */}
        <div className="bg-white rounded-2xl border border-indigo-200 p-4 shadow-xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 mb-2">
            វចនានុក្រមចុចមើលភ្លាម (Word Inspector)
          </div>
          {inspectedWord ? (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-lg font-extrabold text-slate-900">{inspectedWord.word}</div>
                  <div className="text-xs font-mono-num text-slate-400">{inspectedWord.pron}</div>
                </div>
                <button
                  onClick={() => speakEnglish(inspectedWord.word, 0.9)}
                  className="p-2 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <div className="text-sm font-bold text-blue-800">{inspectedWord.km}</div>
              <div className="text-xs text-slate-600 italic bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                “{inspectedWord.example}”
              </div>
              <button
                onClick={handleSaveInspected}
                disabled={savedWordsMap[inspectedWord.word.toLowerCase()]}
                className={`w-full py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                  savedWordsMap[inspectedWord.word.toLowerCase()]
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
              >
                {savedWordsMap[inspectedWord.word.toLowerCase()] ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" /> បានរក្សាទុកចូល SRS & Print A4!
                  </>
                ) : (
                  <>
                    <Plus className="w-3.5 h-3.5" /> រក្សាទុកចូល SRS & Print A4
                  </>
                )}
              </button>
            </div>
          ) : (
            <div className="text-xs text-slate-500 py-3 leading-relaxed">
              👉 ចុចលើពាក្យណាមួយដែលមានបន្ទាត់ខៀវខាងស្តាំ ដើម្បីមើលន័យភាសាខ្មែរ ស្តាប់ការបញ្ចេញសំឡេង និងរក្សាទុកទន្ទេញ!
            </div>
          )}
        </div>
      </div>

      {/* Right Interactive Reader Passage */}
      <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
              Level {article.level} • {article.readingTime}
            </span>
            <h3 className="text-xl font-extrabold text-slate-900 mt-1.5">{article.title}</h3>
            <p className="text-xs text-slate-500 mt-0.5">{article.titleKm}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => speakEnglish(article.text, 0.92)}
              className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" /> ស្តាប់អត្ថបទ (1.0x)
            </button>
            <button
              onClick={() => speakEnglish(article.text, 0.72)}
              className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
            >
              យឺត (0.75x)
            </button>
            <button
              onClick={() => setShowFullTranslation((s) => !s)}
              className="px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Languages className="w-3.5 h-3.5 text-blue-600" />
              {showFullTranslation ? 'លាក់បកប្រែខ្មែរ' : 'បកប្រែខ្មែរពេញ'}
            </button>
          </div>
        </div>

        {/* Clickable Passage Text */}
        <div className="text-base sm:text-lg leading-[2] text-slate-800">
          {tokens.map((tok, i) => {
            const clean = tok.replace(/[^a-zA-Z]/g, '').toLowerCase();
            const entry = article.glossary[clean];
            if (!entry) return <span key={i}>{tok}</span>;
            const isSelected = inspectedWord?.key === clean;
            return (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setInspectedWord({ key: clean, word: clean, ...entry });
                  speakEnglish(clean, 0.9);
                }}
                className={`inline px-1 py-0.5 rounded-md border-b-2 border-dotted transition cursor-pointer font-semibold ${
                  isSelected
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-blue-50/70 text-blue-800 border-blue-400 hover:bg-blue-100'
                }`}
              >
                {tok}
              </button>
            );
          })}
        </div>

        {showFullTranslation && (
          <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-200 text-sm text-slate-800 leading-relaxed">
            <div className="text-xs font-bold text-blue-700 mb-1">បកប្រែភាសាខ្មែរ៖</div>
            {article.translationKm}
          </div>
        )}

        {/* Comprehension Check Question */}
        <div className="pt-4 border-t border-slate-100 space-y-3">
          <div className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-blue-600" />
            សំណួរបញ្ជាក់ការយល់ (+35 XP)៖ {article.question.prompt}
          </div>
          <div className="space-y-2">
            {article.question.options.map((opt, idx) => {
              const answered = quizChoice !== null;
              let cls = 'bg-white border-slate-200 hover:bg-slate-50 text-slate-800';
              if (answered) {
                if (idx === article.question.answer) {
                  cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold';
                } else if (idx === quizChoice) {
                  cls = 'bg-rose-50 border-rose-500 text-rose-900';
                }
              }
              return (
                <button
                  key={idx}
                  onClick={() => {
                    setQuizChoice(idx);
                    if (idx === article.question.answer) {
                      onCompleteReader(article.id);
                      playChime('success');
                    }
                  }}
                  className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm transition cursor-pointer ${cls}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {quizChoice === article.question.answer && (
            <div className="text-xs font-bold text-emerald-700 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" /> ល្អណាស់! អ្នកបានបញ្ចប់អត្ថបទនេះ (+35 XP){isDone ? ' ✓' : ''}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
