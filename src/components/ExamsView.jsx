import React, { useState, useEffect } from 'react';
import {
  GraduationCap,
  Play,
  Volume2,
  CheckCircle2,
  XCircle,
  Clock,
  BookOpen,
  AlertTriangle,
  Plus,
  Printer,
  RotateCcw,
  Award,
  Sparkles,
  Trash2,
  ArrowLeft
} from 'lucide-react';
import { EXAM_CATALOG } from '../data/examsData';
import { CHINESE_EXAMS } from '../data/chinesePracticeData';
import { SKILL_META, formatDateISO } from '../data/defaultData';
import { getGradeBadge, playChime, speakEnglish, speakChinese } from '../utils/analytics';

export default function ExamsView({
  state,
  activeLang = 'en',
  onCompleteExam,
  onToggleMistakeMastered,
  onDeleteMistake,
  onLogExternalExam,
  onNavigate
}) {
  const catalogForLang = activeLang === 'zh' ? CHINESE_EXAMS : EXAM_CATALOG;
  const [subTab, setSubTab] = useState('catalog'); // 'catalog' | 'mistakes' | 'history'
  const [activeExam, setActiveExam] = useState(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [remainingSec, setRemainingSec] = useState(0);
  const [submittedResult, setSubmittedResult] = useState(null);

  // External exam logger modal
  const [showExtForm, setShowExtForm] = useState(false);
  const [extTitle, setExtTitle] = useState('');
  const [extLevel, setExtLevel] = useState('A2');
  const [extScore, setExtScore] = useState(78);
  const [extSkill, setExtSkill] = useState('grammar');

  // Exam timer
  useEffect(() => {
    if (!activeExam || submittedResult) return;
    const id = setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [activeExam, submittedResult]);

  const startExam = (exam) => {
    setActiveExam(exam);
    setCurrentIdx(0);
    setAnswers({});
    setRemainingSec(exam.durationMin * 60);
    setSubmittedResult(null);
  };

  const submitExam = () => {
    if (!activeExam) return;
    const qs = activeExam.questions;
    let correct = 0;
    const skillTallies = {};
    const newMistakes = [];

    qs.forEach((q) => {
      const chosen = answers[q.id];
      const isCorrect = chosen === q.answer;
      if (isCorrect) correct++;

      if (!skillTallies[q.skill]) skillTallies[q.skill] = { c: 0, t: 0 };
      skillTallies[q.skill].t += 1;
      if (isCorrect) skillTallies[q.skill].c += 1;

      if (!isCorrect) {
        newMistakes.push({
          id: `mk-${Date.now()}-${q.id}`,
          date: formatDateISO(new Date()),
          skill: q.skill,
          prompt: q.prompt,
          yourAnswer: chosen !== undefined ? q.options[chosen] : 'មិនបានឆ្លើយ',
          correctAnswer: q.options[q.answer],
          explanationKm: q.explanationKm,
          example: q.example,
          mastered: false
        });
      }
    });

    const score = Math.round((correct / qs.length) * 100);
    const xpEarned = Math.round(score * 1.6 + correct * 5);
    const skillBreakdown = {};
    for (const [k, v] of Object.entries(skillTallies)) {
      skillBreakdown[k] = Math.round((v.c / v.t) * 100);
    }

    const record = {
      id: `eh-${Date.now()}`,
      examId: activeExam.id,
      title: activeExam.title,
      level: activeExam.level,
      date: formatDateISO(new Date()),
      score,
      correct,
      total: qs.length,
      xpEarned,
      source: 'built-in',
      skillBreakdown
    };

    onCompleteExam(record, newMistakes);
    setSubmittedResult({ record, questions: qs, answers });
    playChime('success');
  };

  const handleAddExternalExam = (e) => {
    e.preventDefault();
    if (!extTitle.trim()) return;
    const scoreNum = Math.min(100, Math.max(0, Number(extScore)));
    const record = {
      id: `eh-ext-${Date.now()}`,
      examId: 'external',
      title: extTitle.trim(),
      level: extLevel,
      date: formatDateISO(new Date()),
      score: scoreNum,
      correct: scoreNum,
      total: 100,
      xpEarned: Math.round(scoreNum * 1.4),
      source: 'external',
      skillBreakdown: { [extSkill]: scoreNum }
    };
    onLogExternalExam(record);
    setExtTitle('');
    setExtScore(78);
    setShowExtForm(false);
    playChime('success');
  };

  // --- ACTIVE EXAM RUNNER VIEW ---
  if (activeExam && !submittedResult) {
    const q = activeExam.questions[currentIdx];
    const totalQ = activeExam.questions.length;
    const answeredCount = Object.keys(answers).length;
    const mm = String(Math.floor(remainingSec / 60)).padStart(2, '0');
    const ss = String(remainingSec % 60).padStart(2, '0');
    const skillMeta = SKILL_META[q.skill] || SKILL_META.grammar;

    return (
      <div className="max-w-3xl mx-auto space-y-5">
        {/* Sticky Top Exam Bar — Always visible for quick Exit & live timer */}
        <div className="sticky-subbar bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200/90 px-3 py-2.5 shadow-sm flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              onClick={() => setActiveExam(null)}
              className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold flex items-center gap-1.5 shrink-0 active:scale-95 transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>ចាកចេញ</span>
            </button>
            <div className="min-w-0">
              <div className="text-[10px] font-bold text-blue-600 truncate">{activeExam.level}</div>
              <h2 className="text-xs sm:text-sm font-extrabold text-slate-900 truncate">{activeExam.title}</h2>
            </div>
          </div>
          <div className="px-3 py-1.5 rounded-xl bg-slate-900 text-white font-mono-num text-xs sm:text-sm font-bold flex items-center gap-1.5 shrink-0">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            {mm}:{ss}
          </div>
        </div>

        {/* Question Navigator Pills */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2.5">
            <span>សំណួរទី {currentIdx + 1} ក្នុងចំណោម {totalQ}</span>
            <span>បានឆ្លើយ {answeredCount}/{totalQ}</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {activeExam.questions.map((item, idx) => {
              const isAnswered = answers[item.id] !== undefined;
              const isCurr = idx === currentIdx;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentIdx(idx)}
                  className={`w-9 h-9 rounded-xl text-xs font-bold font-mono-num border transition cursor-pointer ${
                    isCurr
                      ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                      : isAnswered
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
          <div className="flex items-center justify-between">
            <span
              className="text-xs font-bold px-2.5 py-1 rounded-full"
              style={{ backgroundColor: skillMeta.bg, color: skillMeta.color }}
            >
              {skillMeta.label} ({skillMeta.en})
            </span>
            <span className="text-xs font-mono-num text-slate-400">#{currentIdx + 1}</span>
          </div>

          {/* Reading passage if present */}
          {q.passage && (
            <div className="p-4 rounded-xl bg-slate-50 border-l-4 border-blue-600 text-sm text-slate-800 leading-relaxed">
              <div className="text-[11px] font-bold uppercase tracking-wider text-blue-600 mb-1">
                Reading Passage (អានអត្ថបទខាងក្រោម)
              </div>
              {q.passage}
            </div>
          )}

          {/* Listening Audio Box if present */}
          {q.audioText && (
            <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center">
                  <Volume2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-amber-950">សំណួរស្តាប់សំឡេង (Audio Listening)</div>
                  <div className="text-xs text-amber-800">ចុចប៊ូតុងដើម្បីស្តាប់ប្រយោគអង់គ្លេស (អាចស្តាប់ម្ដងទៀតបាន)</div>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() =>
                    q.audioLang === 'zh'
                      ? speakChinese(q.audioText, 0.92)
                      : speakEnglish(q.audioText, 0.95)
                  }
                  className="px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" /> ស្តាប់ធម្មតា (1.0x)
                </button>
                <button
                  type="button"
                  onClick={() =>
                    q.audioLang === 'zh'
                      ? speakChinese(q.audioText, 0.7)
                      : speakEnglish(q.audioText, 0.72)
                  }
                  className="px-3.5 py-2 rounded-xl bg-white hover:bg-amber-100 text-amber-900 border border-amber-300 text-xs font-bold cursor-pointer"
                >
                  ស្តាប់យឺត (0.75x)
                </button>
              </div>
            </div>
          )}

          <h3 className="text-lg font-bold text-slate-900 leading-snug">{q.prompt}</h3>

          <div className="space-y-2.5">
            {q.options.map((opt, idx) => {
              const selected = answers[q.id] === idx;
              const letter = ['A', 'B', 'C', 'D'][idx];
              return (
                <button
                  key={idx}
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                  className={`w-full text-left p-4 rounded-xl border transition flex items-center gap-3 cursor-pointer ${
                    selected
                      ? 'bg-blue-50 border-blue-600 ring-1 ring-blue-600'
                      : 'bg-white border-slate-200 hover:bg-slate-50 hover:border-slate-300'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
                      selected ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {letter}
                  </span>
                  <span className="text-sm font-medium text-slate-800">{opt}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              disabled={currentIdx === 0}
              className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 disabled:opacity-40 hover:bg-slate-50 cursor-pointer"
            >
              សំណួរមុន
            </button>

            {currentIdx < totalQ - 1 ? (
              <button
                onClick={() => setCurrentIdx((i) => i + 1)}
                className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
              >
                សំណួរបន្ទាប់ →
              </button>
            ) : (
              <button
                onClick={submitExam}
                className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" /> បញ្ជូនវិញ្ញាសា & មើលពិន្ទុ ({answeredCount}/{totalQ})
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // --- RESULT & KHMER EXPLANATION REVIEW SCREEN ---
  if (submittedResult) {
    const { record, questions, answers: ansMap } = submittedResult;
    const grade = getGradeBadge(record.score);

    return (
      <div className="max-w-4xl mx-auto space-y-5">
        {/* Sticky Top Back Bar while reading long exam explanations */}
        <div className="sticky-subbar bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200/90 px-3 py-2.5 shadow-sm flex items-center justify-between gap-2">
          <button
            onClick={() => {
              setActiveExam(null);
              setSubmittedResult(null);
            }}
            className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold flex items-center gap-1.5 active:scale-95 transition shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>ត្រឡប់ក្រោយ</span>
          </button>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs font-extrabold font-mono-num px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
              ពិន្ទុ {record.score}%
            </span>
            <button
              onClick={() => startExam(activeExam)}
              className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> ប្រឡងម្ដងទៀត
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-blue-600 text-white flex flex-col items-center justify-center shrink-0">
              <span className="text-2xl font-extrabold font-mono-num leading-none">{record.score}%</span>
              <span className="text-[10px] uppercase opacity-80 mt-0.5">Score</span>
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${grade.color}`}>
                  និទ្ទេស {grade.grade} — {grade.label}
                </span>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                  +{record.xpEarned} XP
                </span>
              </div>
              <h2 className="text-lg font-bold text-slate-900 mt-1">{record.title}</h2>
              <p className="text-xs text-slate-500">
                ឆ្លើយត្រូវ <strong className="text-emerald-700">{record.correct}</strong> / {record.total} សំណួរ — កំហុសទាំងអស់ត្រូវបានរក្សាទុកក្នុងឃ្លាំងកំហុសដើម្បីព្រីនរំឭក!
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => startExam(activeExam)}
              className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> ប្រឡងម្ដងទៀត
            </button>
            <button
              onClick={() => {
                setActiveExam(null);
                setSubmittedResult(null);
                onNavigate('print');
              }}
              className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" /> ព្រីនកំហុសរំឭក
            </button>
            <button
              onClick={() => {
                setActiveExam(null);
                setSubmittedResult(null);
              }}
              className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 cursor-pointer"
            >
              ត្រឡប់ទៅបន្ទប់ប្រឡង
            </button>
          </div>
        </div>

        {/* Detailed Question-by-Question Review in Khmer */}
        <div className="space-y-3">
          <h3 className="text-base font-bold text-slate-900">ការពន្យល់ចម្លើយលម្អិតជាភាសាខ្មែរ</h3>
          {questions.map((q, idx) => {
            const chosen = ansMap[q.id];
            const isCorrect = chosen === q.answer;
            return (
              <div
                key={q.id}
                className={`bg-white rounded-2xl border p-5 shadow-xs ${
                  isCorrect ? 'border-emerald-200' : 'border-rose-200'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    {isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <div className="text-sm font-bold text-slate-900">
                        {idx + 1}. {q.prompt}
                      </div>
                      {q.audioText && (
                        <div className="text-xs text-slate-500 italic mt-1">
                          Transcript: "{q.audioText}"
                        </div>
                      )}
                    </div>
                  </div>
                  <span
                    className={`text-xs font-bold px-2 py-0.5 rounded-full shrink-0 ${
                      isCorrect ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                    }`}
                  >
                    {isCorrect ? 'ត្រឹមត្រូវ' : 'ខុស'}
                  </span>
                </div>

                <div className="mt-3 pl-7 space-y-2 text-xs">
                  {!isCorrect && (
                    <div className="text-rose-700">
                      ចម្លើយរបស់អ្នក៖{' '}
                      <span className="line-through font-semibold">
                        {chosen !== undefined ? q.options[chosen] : 'មិនបានឆ្លើយ'}
                      </span>
                    </div>
                  )}
                  <div className="text-emerald-700 font-semibold">
                    ចម្លើយត្រឹមត្រូវ៖ {q.options[q.answer]}
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-700 leading-relaxed">
                    <span className="font-bold text-slate-900">ពន្យល់៖ </span>
                    {q.explanationKm}
                    {q.example && (
                      <div className="mt-1.5 text-blue-700 font-medium">
                        ឧទាហរណ៍៖ “{q.example}”
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // --- MAIN EXAMS HUB VIEW ---
  const unmasteredCount = state.mistakeBank.filter((m) => !m.mastered).length;

  return (
    <div className="space-y-6">
      {/* Header + Sub-tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 p-1 bg-white border border-slate-200 rounded-xl shadow-xs w-fit">
          {[
            {
              id: 'catalog',
              label:
                activeLang === 'zh'
                  ? `វិញ្ញាសាប្រឡងចិន HSK (${catalogForLang.length})`
                  : `វិញ្ញាសាប្រឡងអង់គ្លេស (${catalogForLang.length})`
            },
            { id: 'mistakes', label: `ឃ្លាំងកំហុស (${unmasteredCount})` },
            { id: 'history', label: `ប្រវត្តិពិន្ទុ (${state.examHistory.length})` }
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setSubTab(t.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                subTab === t.id
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <button
          onClick={() => setShowExtForm((s) => !s)}
          className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 w-fit cursor-pointer"
        >
          <Plus className="w-4 h-4" /> បញ្ចូលពិន្ទុប្រឡងខាងក្រៅ (សាលា/Online)
        </button>
      </div>

      {/* External Exam Score Logger Form */}
      {showExtForm && (
        <form
          onSubmit={handleAddExternalExam}
          className="bg-white rounded-2xl border border-blue-200 p-5 shadow-xs space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900">
              កត់ត្រាពិន្ទុប្រឡងខាងក្រៅ (ដូចជា Quiz នៅសាលា, IELTS Mock, Duolingo Test)
            </h3>
            <button
              type="button"
              onClick={() => setShowExtForm(false)}
              className="text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              បិទ
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">ឈ្មោះវិញ្ញាសាប្រឡង</label>
              <input
                type="text"
                required
                value={extTitle}
                onChange={(e) => setExtTitle(e.target.value)}
                placeholder="ឧ. Mid-term English Quiz"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">កម្រិត (Level)</label>
              <select
                value={extLevel}
                onChange={(e) => setExtLevel(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-blue-500"
              >
                <option value="A1">A1</option>
                <option value="A2">A2</option>
                <option value="B1">B1</option>
                <option value="B2">B2</option>
                <option value="IELTS">IELTS / TOEIC</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">ជំនាញសំខាន់</label>
              <select
                value={extSkill}
                onChange={(e) => setExtSkill(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-blue-500"
              >
                {Object.entries(SKILL_META).map(([k, m]) => (
                  <option key={k} value={k}>
                    {m.label} ({m.en})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">ពិន្ទុជាភាគរយ (0–100%)</label>
              <input
                type="number"
                min={0}
                max={100}
                required
                value={extScore}
                onChange={(e) => setExtScore(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono-num focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold cursor-pointer"
            >
              រក្សាទុកពិន្ទុ & គណនា XP
            </button>
          </div>
        </form>
      )}

      {/* Sub-tab 1: Exam Catalog */}
      {subTab === 'catalog' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {catalogForLang.map((exam) => {
            const pastRuns = state.examHistory.filter((h) => h.examId === exam.id);
            const bestScore = pastRuns.length ? Math.max(...pastRuns.map((p) => p.score)) : null;

            return (
              <div
                key={exam.id}
                className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-md hover:border-blue-300 transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 border border-blue-200">
                      កម្រិត {exam.level}
                    </span>
                    {bestScore !== null ? (
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full font-mono-num">
                        ពិន្ទុខ្ពស់បំផុត {bestScore}%
                      </span>
                    ) : (
                      <span className="text-[11px] font-medium text-slate-400">មិនទាន់ប្រឡង</span>
                    )}
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{exam.title}</h3>
                  <p className="text-[11px] font-semibold text-slate-400 mt-0.5">{exam.englishTitle}</p>
                  <p className="text-xs text-slate-600 mt-2.5 leading-relaxed">{exam.description}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-3 text-xs text-slate-500 font-mono-num">
                    <span className="flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5" /> {exam.questions.length} សំណួរ
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {exam.durationMin} នាទី
                    </span>
                  </div>
                  <button
                    onClick={() => startExam(exam)}
                    className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" /> ចាប់ផ្ដើមប្រឡង
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Sub-tab 2: Automatic Mistake Bank */}
      {subTab === 'mistakes' && (
        <div className="space-y-4">
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-amber-950">
                  ឃ្លាំងកំហុសប្រឡងស្វ័យប្រវត្តិ (Mistake Review Bank)
                </h3>
                <p className="text-xs text-amber-800">
                  រាល់សំណួរដែលអ្នកឆ្លើយខុសនឹងត្រូវរក្សាទុកនៅទីនេះ — អ្នកអាចព្រីនជាក្រដាស A4 យកទៅអានរំឭកខាងក្រៅដើម្បីកុំឱ្យខុសម្ដងទៀត!
                </p>
              </div>
            </div>
            <button
              onClick={() => onNavigate('print')}
              className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" /> ព្រីនបញ្ជីកំហុសនេះ
            </button>
          </div>

          {state.mistakeBank.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-500 text-sm">
              <Sparkles className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
              មិនមានកំហុសនៅសេសសល់ទេ! ល្អណាស់!
            </div>
          ) : (
            <div className="space-y-3">
              {state.mistakeBank.map((m) => {
                const skillMeta = SKILL_META[m.skill] || SKILL_META.grammar;
                return (
                  <div
                    key={m.id}
                    className={`bg-white rounded-2xl border p-5 shadow-xs transition ${
                      m.mastered ? 'border-emerald-200 opacity-70' : 'border-slate-200'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span
                            className="text-[11px] font-bold px-2 py-0.5 rounded-full"
                            style={{ backgroundColor: skillMeta.bg, color: skillMeta.color }}
                          >
                            {skillMeta.label}
                          </span>
                          <span className="text-[11px] text-slate-400 font-mono-num">{m.date}</span>
                        </div>
                        <h4 className="text-sm font-bold text-slate-900">{m.prompt}</h4>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onToggleMistakeMastered(m.id)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                            m.mastered
                              ? 'bg-emerald-600 text-white border-emerald-600'
                              : 'bg-white text-slate-700 border-slate-200 hover:bg-emerald-50 hover:text-emerald-700'
                          }`}
                        >
                          {m.mastered ? '✓ ចាំច្បាស់ហើយ' : 'ចាំហើយ'}
                        </button>
                        <button
                          onClick={() => onDeleteMistake(m.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                          title="លុបចេញ"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      <div className="p-2.5 rounded-xl bg-rose-50 text-rose-800 border border-rose-100">
                        ធ្លាប់ឆ្លើយខុស៖ <strong className="line-through">{m.yourAnswer}</strong>
                      </div>
                      <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-100">
                        ចម្លើយត្រូវ៖ <strong>{m.correctAnswer}</strong>
                      </div>
                    </div>

                    <div className="mt-2.5 p-3 rounded-xl bg-slate-50 text-xs text-slate-700 leading-relaxed">
                      <strong>ពន្យល់៖ </strong>
                      {m.explanationKm}
                      {m.example && (
                        <div className="mt-1 text-blue-700 font-medium">ឧទាហរណ៍៖ “{m.example}”</div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Sub-tab 3: Exam History */}
      {subTab === 'history' && (
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs overflow-x-auto">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-slate-900">ប្រវត្តិលទ្ធផលប្រឡងទាំងអស់</h3>
            <span className="text-xs text-slate-500">សរុប {state.examHistory.length} ដង</span>
          </div>
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500 bg-slate-50">
                <th className="py-2.5 px-3 font-semibold rounded-tl-xl">កាលបរិច្ឆេទ</th>
                <th className="py-2.5 px-3 font-semibold">វិញ្ញាសាប្រឡង</th>
                <th className="py-2.5 px-3 font-semibold">កម្រិត</th>
                <th className="py-2.5 px-3 font-semibold">ប្រភព</th>
                <th className="py-2.5 px-3 font-semibold">ពិន្ទុ</th>
                <th className="py-2.5 px-3 font-semibold rounded-tr-xl">XP ទទួលបាន</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[...state.examHistory].reverse().map((h) => {
                const badge = getGradeBadge(h.score);
                return (
                  <tr key={h.id} className="hover:bg-slate-50/70">
                    <td className="py-3 px-3 text-xs font-mono-num text-slate-500 whitespace-nowrap">{h.date}</td>
                    <td className="py-3 px-3 font-semibold text-slate-800">{h.title}</td>
                    <td className="py-3 px-3">
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                        {h.level}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-xs text-slate-500">
                      {h.source === 'external' ? 'ប្រឡងខាងក្រៅ' : 'ក្នុងប្រព័ន្ធ'}
                    </td>
                    <td className="py-3 px-3">
                      <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border font-mono-num ${badge.color}`}>
                        {h.score}% ({badge.grade})
                      </span>
                    </td>
                    <td className="py-3 px-3 font-mono-num text-xs font-bold text-amber-600">
                      +{h.xpEarned} XP
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
