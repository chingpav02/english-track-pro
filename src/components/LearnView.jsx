import React, { useState, useMemo } from 'react';
import {
  BookOpen,
  Volume2,
  CheckCircle2,
  XCircle,
  Sparkles,
  Layers,
  Mic,
  MicOff,
  PenTool,
  Printer,
  ArrowLeft,
  ArrowRight,
  RotateCw,
  Eye,
  EyeOff,
  Clock,
  GraduationCap,
  Play,
  Plus,
  Trash2,
  ListChecks,
  Table2,
  Puzzle,
  BookMarked,
  Compass,
  CalendarClock,
  MessageCircle
} from 'lucide-react';
import {
  LESSONS_DATA,
  SHADOWING_PACKS,
  DAILY_WRITING_PROMPTS
} from '../data/lessonsData';
import { SKILL_META, formatDateISO, getOffsetDateISO } from '../data/defaultData';
import { speakEnglish, playChime } from '../utils/analytics';
import { TensesExplorer, VerbsTrainer } from './TensesAndVerbsPanel';
import {
  FoundationsExplorer,
  SentenceBuilderGame,
  GradedReaderLab
} from './LearningLabsPanel';
import DailyPhrasesPanel from './DailyPhrasesPanel';

function checkBasicEnglishFeedback(text, targetWords = []) {
  const tips = [];
  const trimmed = text.trim();
  if (!trimmed) return { score: 0, tips: ['សូមសរសេរយ៉ាងតិច ១ ប្រយោគ។'] };

  let score = 60;
  if (/^[A-Z]/.test(trimmed)) {
    score += 10;
  } else {
    tips.push('គួរចាប់ផ្ដើមប្រយោគដោយអក្សរធំ (Capital letter)។');
  }

  if (/[.!?]$/.test(trimmed)) {
    score += 10;
  } else {
    tips.push('កុំភ្លេចដាក់សញ្ញាខណ្ឌ (.) ឬ (?) នៅចុងប្រយោគ។');
  }

  const lower = trimmed.toLowerCase();
  // Detect common Khmer-learner grammar traps
  if (/\bi am agree\b/.test(lower)) {
    score -= 15;
    tips.push('⚠️ កំហុសញឹកញាប់៖ ប្រើ "I agree" ផ្ទាល់ (មិនប្រើ "I am agree" ទេ)។');
  }
  if (/\bdidn'?t\s+(went|studied|finished|ate|saw|wrote)\b/.test(lower)) {
    score -= 15;
    tips.push('⚠️ ក្រោយ didn’t ត្រូវប្រើកិរិយាស័ព្ទ V1 វិញ (ឧ. didn’t go / didn’t study)។');
  }
  if (/\b(must|should|can)\s+to\b/.test(lower)) {
    score -= 15;
    tips.push('⚠️ ក្រោយ must / should / can មិនដាក់ "to" ឡើយ (ឧ. must study)។');
  }
  if (/\balthough\b.*\bbut\b/.test(lower)) {
    score -= 15;
    tips.push('⚠️ ហាមប្រើ Although និង but ក្នុងប្រយោគតែមួយ។');
  }

  const matchedTargets = targetWords.filter((w) => lower.includes(w.toLowerCase()));
  if (matchedTargets.length > 0) {
    score += Math.min(20, matchedTargets.length * 10);
  } else if (targetWords.length > 0) {
    tips.push(`សាកបញ្ចូលពាក្យគន្លឹះណាមួយដូចជា៖ ${targetWords.join(', ')}។`);
  }

  if (tips.length === 0) {
    tips.push('ល្អណាស់! រចនាសម្ព័ន្ធប្រយោគស្អាត និងប្រើពាក្យគន្លឹះបានត្រឹមត្រូវ។');
  }

  return { score: Math.max(20, Math.min(100, score)), tips, matchedTargets };
}

export default function LearnView({
  state,
  resumeTarget,
  onTrackLastStudy,
  onCompleteLesson,
  onToggleFlashcardMastered,
  onRateSrsCard,
  onAddCustomWord,
  onSolvePuzzle,
  onCompleteReader,
  onSaveWritingEntry,
  onDeleteWritingEntry,
  onExportVocabToPrint,
  onOpenPrintTemplate,
  onNavigate
}) {
  const [subTab, setSubTab] = useState('lessons');
  const [levelFilter, setLevelFilter] = useState('ALL');
  const [activeLessonId, setActiveLessonId] = useState(null);
  const [miniAnswers, setMiniAnswers] = useState({});
  const [sentToPrintMap, setSentToPrintMap] = useState({});

  // Jump directly to resumed English lesson/subTab when user clicks "Continue Learning"
  React.useEffect(() => {
    if (!resumeTarget || resumeTarget.lang !== 'en') return;
    if (resumeTarget.subTab) setSubTab(resumeTarget.subTab);
    if (resumeTarget.lessonId) {
      setActiveLessonId(resumeTarget.lessonId);
      setMiniAnswers({});
    }
  }, [resumeTarget]);

  // Remember where the user left off in English Studio
  React.useEffect(() => {
    if (!onTrackLastStudy) return;
    const lessonObj = LESSONS_DATA.find((l) => l.id === activeLessonId);
    const tabLabels = {
      lessons: 'មេរៀនអង់គ្លេស A1–B1',
      foundations: 'មូលដ្ឋានគ្រឹះអង់គ្លេស (Pronouns & Rules)',
      tenses: 'ទាំង ១២ កាលអង់គ្លេស',
      verbs: 'កិរិយាស័ព្ទ V1–V2–V3',
      phrases: 'ឃ្លានិយាយអង់គ្លេសប្រចាំថ្ងៃ (108)',
      shadowing: 'ហាត់ស្តាប់ & និយាយតាមអង់គ្លេស',
      builder: 'តម្រៀបប្រយោគអង់គ្លេស',
      reader: 'អានអត្ថបទអង់គ្លេស (Graded Reader)',
      writing: 'ហាត់សរសេរប្រយោគអង់គ្លេស',
      flashcards: 'Flashcards SRS អង់គ្លេស'
    };
    onTrackLastStudy({
      lang: 'en',
      tab: 'learn',
      subTab,
      lessonId: activeLessonId,
      title: lessonObj ? `${lessonObj.title} (${lessonObj.level})` : tabLabels[subTab] || 'បន្ទប់រៀនអង់គ្លេស'
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subTab, activeLessonId]);

  // Flashcards SRS state
  const [cardIdx, setCardIdx] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);
  const [fcFilter, setFcFilter] = useState('due'); // 'due' | 'all' | 'strong'
  const [showAddWordForm, setShowAddWordForm] = useState(false);
  const [newWordEn, setNewWordEn] = useState('');
  const [newWordKm, setNewWordKm] = useState('');
  const [newWordEx, setNewWordEx] = useState('');
  const [newWordAlsoPrint, setNewWordAlsoPrint] = useState(true);

  // Shadowing state
  const [activePackId, setActivePackId] = useState(SHADOWING_PACKS[0].id);
  const [hideTextMode, setHideTextMode] = useState(false);
  const [listeningLineIdx, setListeningLineIdx] = useState(null);
  const [speechResults, setSpeechResults] = useState({});
  const [speechError, setSpeechError] = useState('');

  // Writing Journal state
  const [selectedPromptIdx, setSelectedPromptIdx] = useState(0);
  const [writingText, setWritingText] = useState('');
  const [showModel, setShowModel] = useState(false);
  const [lastFeedback, setLastFeedback] = useState(null);

  const completedLessons = state.completedLessons || [];
  const masteredCards = state.masteredCards || [];
  const writingJournal = state.writingJournal || [];
  const srsProgress = state.srsProgress || {};
  const customWords = state.customWords || [];
  const solvedPuzzles = state.solvedPuzzles || [];
  const completedReaders = state.completedReaders || [];
  const todayIso = formatDateISO(new Date());

  const activeLesson = LESSONS_DATA.find((l) => l.id === activeLessonId);

  // Build unified SRS Flashcards deck from custom words + lessons + printable vocab
  const allFlashcards = useMemo(() => {
    const map = new Map();
    customWords.forEach((cw) => {
      map.set(cw.en.toLowerCase(), {
        id: cw.id,
        level: 'ផ្ទាល់ខ្លួន',
        en: cw.en,
        pron: cw.pronunciation || '',
        km: cw.km,
        example: cw.example || ''
      });
    });
    LESSONS_DATA.forEach((lesson) => {
      lesson.vocab.forEach((v, idx) => {
        const id = `${lesson.id}-v-${idx}`;
        if (!map.has(v.en.toLowerCase())) {
          map.set(v.en.toLowerCase(), {
            id,
            level: lesson.level,
            en: v.en,
            pron: v.pron,
            km: v.km,
            example: v.example
          });
        }
      });
    });
    (state.printableDocs || []).forEach((doc) => {
      (doc.items || []).forEach((item) => {
        if (!map.has(item.en.toLowerCase())) {
          map.set(item.en.toLowerCase(), {
            id: `doc-${item.id}`,
            level: 'Print',
            en: item.en,
            pron: item.pronunciation || '',
            km: item.km,
            example: item.example || ''
          });
        }
      });
    });
    return Array.from(map.values());
  }, [customWords, state.printableDocs]);

  const dueCards = useMemo(() => {
    return allFlashcards.filter((c) => {
      const p = srsProgress[c.id];
      if (!p) return true; // Never reviewed = due today!
      return p.nextReviewDate <= todayIso;
    });
  }, [allFlashcards, srsProgress, todayIso]);

  const strongCardsCount = useMemo(() => {
    return allFlashcards.filter((c) => (srsProgress[c.id]?.level || 0) >= 3).length;
  }, [allFlashcards, srsProgress]);

  const filteredCards = useMemo(() => {
    if (fcFilter === 'due') return dueCards;
    if (fcFilter === 'strong') {
      return allFlashcards.filter((c) => (srsProgress[c.id]?.level || 0) >= 3);
    }
    return allFlashcards;
  }, [allFlashcards, dueCards, fcFilter, srsProgress]);

  const currentCard = filteredCards[cardIdx % Math.max(1, filteredCards.length)];

  const handleQuickAddWord = (e) => {
    e.preventDefault();
    if (!newWordEn.trim() || !newWordKm.trim()) return;
    const item = {
      id: `cw-${Date.now()}`,
      en: newWordEn.trim(),
      pronunciation: '',
      km: newWordKm.trim(),
      example: newWordEx.trim()
    };
    onAddCustomWord(item, newWordAlsoPrint);
    setNewWordEn('');
    setNewWordKm('');
    setNewWordEx('');
    setShowAddWordForm(false);
    setFcFilter('due');
    setCardIdx(0);
    setCardFlipped(false);
    playChime('success');
  };

  const handleRateCard = (rating) => {
    if (!currentCard) return;
    // SRS intervals: 1 day (again/hard), 3 days (good), 7 or 21 days (easy)
    const prevLevel = srsProgress[currentCard.id]?.level || 0;
    let nextLevel = 1;
    let intervalDays = 1;
    if (rating === 'hard') {
      nextLevel = 1;
      intervalDays = 1;
    } else if (rating === 'good') {
      nextLevel = Math.min(3, prevLevel + 1);
      intervalDays = prevLevel === 0 ? 3 : 7;
    } else if (rating === 'easy') {
      nextLevel = Math.min(4, Math.max(2, prevLevel + 2));
      intervalDays = prevLevel >= 2 ? 21 : 7;
    }

    onRateSrsCard(currentCard.id, {
      level: nextLevel,
      intervalDays,
      nextReviewDate: getOffsetDateISO(intervalDays),
      reviews: (srsProgress[currentCard.id]?.reviews || 0) + 1
    }, rating);

    playChime('success');
    setCardFlipped(false);
    setCardIdx((i) => (fcFilter === 'due' ? 0 : i + 1));
  };

  const handleSendToPrint = (vocabItem) => {
    onExportVocabToPrint({
      en: vocabItem.en,
      pronunciation: vocabItem.pron || '',
      km: vocabItem.km,
      example: vocabItem.example || ''
    });
    setSentToPrintMap((prev) => ({ ...prev, [vocabItem.en]: true }));
    playChime('success');
  };

  // Microphone Shadowing Speech Check
  const startSpeechCheck = (lineIdx, expectedText) => {
    setSpeechError('');
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      setSpeechError('Browser នេះមិនគាំទ្រការស្គាល់សំឡេងមីក្រូហ្វូនទេ (គាំទ្រល្អលើ Google Chrome / Edge) — អ្នកនៅតែអាចចុចស្តាប់ និងនិយាយតាមដោយខ្លួនឯងបាន!');
      return;
    }
    try {
      const recognition = new SpeechRec();
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      setListeningLineIdx(lineIdx);

      recognition.onresult = (event) => {
        const spoken = event.results[0][0].transcript;
        const clean = (s) =>
          s
            .toLowerCase()
            .replace(/[^a-z0-9'\s]/g, '')
            .split(/\s+/)
            .filter(Boolean);
        const expWords = clean(expectedText);
        const spkWords = clean(spoken);
        let hits = 0;
        expWords.forEach((w) => {
          if (spkWords.includes(w)) hits++;
        });
        const accuracy = Math.round((hits / Math.max(1, expWords.length)) * 100);
        setSpeechResults((prev) => ({
          ...prev,
          [lineIdx]: { spoken, accuracy }
        }));
        setListeningLineIdx(null);
        if (accuracy >= 70) playChime('success');
      };

      recognition.onerror = () => {
        setListeningLineIdx(null);
        setSpeechError('មិនអាចចាប់សំឡេងមីក្រូហ្វូនបានទេ — សូមពិនិត្យការអនុញ្ញាត Microphone ក្នុង Browser។');
      };

      recognition.onend = () => {
        setListeningLineIdx(null);
      };

      recognition.start();
    } catch {
      setListeningLineIdx(null);
      setSpeechError('មិនអាចចាប់ផ្ដើមមីក្រូហ្វូនបានទេ។');
    }
  };

  // Writing Journal Submit
  const activePrompt = DAILY_WRITING_PROMPTS[selectedPromptIdx];
  const handleWritingSubmit = (e) => {
    e.preventDefault();
    if (!writingText.trim()) return;
    const fb = checkBasicEnglishFeedback(writingText, activePrompt.targetWords);
    setLastFeedback(fb);
    onSaveWritingEntry({
      id: `wj-${Date.now()}`,
      date: formatDateISO(new Date()),
      promptTitle: activePrompt.title,
      text: writingText.trim(),
      score: fb.score,
      tips: fb.tips
    });
    setWritingText('');
    playChime('success');
  };

  // ==================== ACTIVE LESSON READER VIEW ====================
  if (activeLesson) {
    const isCompleted = completedLessons.includes(activeLesson.id);
    const lessonIdx = LESSONS_DATA.findIndex((l) => l.id === activeLesson.id);
    const nextLesson = LESSONS_DATA[lessonIdx + 1] || null;
    const skillMeta = SKILL_META[activeLesson.skill] || SKILL_META.grammar;

    return (
      <div className="max-w-4xl mx-auto space-y-5">
        {/* Sticky Top Back Bar — Always visible while scrolling long lessons */}
        <div className="sticky-subbar bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200/90 px-3 py-2.5 shadow-sm flex items-center justify-between gap-2">
          <button
            onClick={() => {
              setActiveLessonId(null);
              setMiniAnswers({});
            }}
            className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold flex items-center gap-1.5 shadow-xs active:scale-95 transition shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>ត្រឡប់ក្រោយ</span>
          </button>

          <div className="min-w-0 flex-1 hidden sm:block px-1">
            <div className="text-xs font-extrabold text-slate-800 truncate">{activeLesson.title}</div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
              {activeLesson.level}
            </span>
            <span
              className="hidden sm:inline-block text-[11px] font-bold px-2.5 py-1 rounded-full"
              style={{ backgroundColor: skillMeta.bg, color: skillMeta.color }}
            >
              {skillMeta.label}
            </span>
            {isCompleted && (
              <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> ចប់
              </span>
            )}
          </div>
        </div>

        {/* Lesson Hero + Formula */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div>
            <div className="text-xs font-bold text-blue-600 uppercase tracking-wider">
              {activeLesson.englishTitle} • ប្រហែល {activeLesson.durationMin} នាទី
            </div>
            <h2 className="text-xl font-extrabold text-slate-900 mt-1">{activeLesson.title}</h2>
            <p className="text-sm text-slate-600 mt-1">{activeLesson.summary}</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 text-white">
            <div className="text-[10px] uppercase tracking-widest text-blue-300 font-bold mb-1">
              រូបមន្តគន្លឹះ (Key Formula)
            </div>
            <div className="font-mono-num text-sm sm:text-base font-bold text-emerald-300">
              {activeLesson.formula}
            </div>
          </div>

          {/* Step-by-step Khmer Explanation */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-slate-900">១. ការពន្យល់ងាយយល់ជាភាសាខ្មែរ</h3>
            <ul className="space-y-2">
              {activeLesson.explanationKm.map((line, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100"
                >
                  <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Common Mistakes Comparison */}
          <div className="space-y-2 pt-2">
            <h3 className="text-sm font-bold text-slate-900">២. កំហុសញឹកញាប់ដែលត្រូវជៀសវាង</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {activeLesson.commonMistakes.map((cm, idx) => (
                <div key={idx} className="rounded-xl border border-slate-200 p-3.5 space-y-1.5 bg-white">
                  <div className="flex items-start gap-2 text-xs text-rose-700">
                    <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span className="line-through font-semibold">{cm.wrong}</span>
                  </div>
                  <div className="flex items-start gap-2 text-xs text-emerald-700">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <span className="font-bold">{cm.right}</span>
                  </div>
                  <p className="text-[11px] text-slate-500 pl-6">{cm.reason}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Audio Sentences */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                ៣. ប្រយោគគំរូ & ស្តាប់សំឡេងនិយាយតាម (Shadowing)
              </h3>
              <p className="text-xs text-slate-500">
                ចុចស្តាប់ រួចអានតាមឮៗ ២–៣ ដងដើម្បីឱ្យមាត់ស៊ាំនឹងចង្វាក់អង់គ្លេស
              </p>
            </div>
          </div>

          <div className="space-y-2.5">
            {activeLesson.sentences.map((s, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border border-slate-200 hover:border-blue-300 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition"
              >
                <div className="space-y-1">
                  <div className="text-sm font-bold text-slate-900">{s.en}</div>
                  <div className="text-xs text-blue-800 font-medium">{s.km}</div>
                  <span className="inline-block text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-200/70 text-slate-600">
                    {s.note}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => speakEnglish(s.en, 0.95)}
                    className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" /> ស្តាប់
                  </button>
                  <button
                    onClick={() => speakEnglish(s.en, 0.7)}
                    className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-semibold cursor-pointer"
                  >
                    យឺត 0.7x
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Key Vocabulary + 1-Click Send to Print */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-slate-900">៤. វាក្យសព្ទគន្លឹះក្នុងមេរៀននេះ</h3>
              <p className="text-xs text-slate-500">
                អាចចុច «ផ្ញើទៅ Print A4» ដើម្បីបន្ថែមពាក្យចូលក្រដាសរៀនខាងក្រៅភ្លាមៗ
              </p>
            </div>
            <button
              onClick={() => onNavigate('print')}
              className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" /> បើកក្រដាស Print A4
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {activeLesson.vocab.map((v, idx) => {
              const sent = sentToPrintMap[v.en];
              return (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-slate-200 flex flex-col justify-between gap-2.5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-slate-900 text-base">{v.en}</span>
                        <span className="text-xs font-mono-num text-slate-400">{v.pron}</span>
                      </div>
                      <button
                        onClick={() => speakEnglish(v.en, 0.9)}
                        className="p-1.5 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 cursor-pointer"
                        title="ស្តាប់ការបញ្ចេញសំឡេង"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="text-xs font-bold text-blue-800 mt-1">{v.km}</div>
                    <div className="text-xs text-slate-600 italic mt-1">“{v.example}”</div>
                  </div>
                  <button
                    onClick={() => handleSendToPrint(v)}
                    disabled={sent}
                    className={`w-full py-1.5 px-3 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1.5 border transition cursor-pointer ${
                      sent
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    {sent ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" /> បានបញ្ជូនទៅក្រដាស Print A4!
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" /> បន្ថែមចូលក្រដាស Print A4
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mini Practice Check + Complete Lesson Button */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <h3 className="text-base font-bold text-slate-900">៥. លំហាត់ខ្លីបញ្ជាក់ការយល់</h3>
          <div className="space-y-3">
            {activeLesson.miniQuiz.map((mq, idx) => {
              const chosen = miniAnswers[idx];
              const answered = chosen !== undefined;
              const correct = chosen === mq.answer;
              return (
                <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                  <div className="text-sm font-bold text-slate-900">
                    {idx + 1}. {mq.q}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {mq.options.map((opt, optIdx) => {
                      let cls = 'bg-white border-slate-200 text-slate-700 hover:border-blue-400';
                      if (answered) {
                        if (optIdx === mq.answer) {
                          cls = 'bg-emerald-600 border-emerald-600 text-white';
                        } else if (optIdx === chosen) {
                          cls = 'bg-rose-600 border-rose-600 text-white';
                        }
                      }
                      return (
                        <button
                          key={optIdx}
                          onClick={() => {
                            setMiniAnswers((prev) => ({ ...prev, [idx]: optIdx }));
                            if (optIdx === mq.answer) playChime('success');
                          }}
                          className={`px-3.5 py-2 rounded-xl border text-xs font-bold transition cursor-pointer ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <div
                      className={`text-xs font-medium p-2.5 rounded-lg ${
                        correct
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-rose-50 text-rose-800 border border-rose-200'
                      }`}
                    >
                      {correct ? '✓ ត្រឹមត្រូវ! ' : '✗ មិនទាន់ត្រូវទេ — '}
                      {mq.tip}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => {
                onCompleteLesson(activeLesson);
                playChime('success');
              }}
              className={`px-6 py-3 rounded-xl text-sm font-bold flex items-center gap-2 transition cursor-pointer ${
                isCompleted
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isCompleted
                ? `បានរៀនចប់មេរៀននេះហើយ (ចុចដើម្បីបូក +${activeLesson.durationMin}m រំឭកបន្ថែម)`
                : `បញ្ចប់មេរៀន (+60 XP & កត់ +${activeLesson.durationMin} នាទីរៀន)`}
            </button>

            <div className="flex gap-2">
              {nextLesson ? (
                <button
                  onClick={() => {
                    setActiveLessonId(nextLesson.id);
                    setMiniAnswers({});
                  }}
                  className="px-4 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  មេរៀនបន្ទាប់ <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={() => onNavigate('exams')}
                  className="px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <GraduationCap className="w-4 h-4" /> ទៅប្រឡងវាស់សមត្ថភាព
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==================== MAIN LEARNING STUDIO HUB ====================
  const visibleLessons =
    levelFilter === 'ALL'
      ? LESSONS_DATA
      : LESSONS_DATA.filter((l) => l.level === levelFilter);
  const completionPct = Math.round((completedLessons.length / LESSONS_DATA.length) * 100);
  const activeShadowPack = SHADOWING_PACKS.find((p) => p.id === activePackId) || SHADOWING_PACKS[0];

  const ENGLISH_GROUPS = [
    {
      id: 'study',
      label: 'មេរៀន & វេយ្យាករណ៍',
      icon: BookOpen,
      defaultTab: 'lessons',
      tabs: [
        { id: 'lessons', label: `មេរៀន A1–B1 (${completedLessons.length}/${LESSONS_DATA.length})`, icon: BookOpen },
        { id: 'foundations', label: 'មូលដ្ឋានគ្រឹះ', icon: Compass },
        { id: 'tenses', label: 'ទាំង ១២ កាល', icon: ListChecks },
        { id: 'verbs', label: 'កិរិយាស័ព្ទ V1–V2–V3', icon: Table2 }
      ]
    },
    {
      id: 'speak',
      label: 'និយាយ & ស្តាប់',
      icon: MessageCircle,
      defaultTab: 'phrases',
      tabs: [
        { id: 'phrases', label: 'ឃ្លានិយាយប្រចាំថ្ងៃ (108)', icon: MessageCircle },
        { id: 'shadowing', label: 'ហាត់ស្តាប់ & និយាយតាម', icon: Mic }
      ]
    },
    {
      id: 'practice',
      label: 'ហាត់អនុវត្ត',
      icon: Puzzle,
      defaultTab: 'builder',
      tabs: [
        { id: 'builder', label: 'តម្រៀបប្រយោគ (16)', icon: Puzzle },
        { id: 'reader', label: 'អានអត្ថបទ (Reader)', icon: BookMarked },
        { id: 'writing', label: 'ហាត់សរសេរប្រចាំថ្ងៃ', icon: PenTool }
      ]
    },
    {
      id: 'srs',
      label: `Flashcards (${dueCards.length})`,
      icon: Layers,
      defaultTab: 'flashcards',
      tabs: []
    }
  ];

  const activeGroup =
    ENGLISH_GROUPS.find((g) => g.defaultTab === subTab || g.tabs.some((t) => t.id === subTab)) ||
    ENGLISH_GROUPS[0];

  return (
    <div className="space-y-5">
      {/* Clean 4-Group Primary Navigation + Progress */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-3.5 shadow-xs space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 flex-1">
            {ENGLISH_GROUPS.map((grp) => {
              const Icon = grp.icon;
              const isActive = activeGroup.id === grp.id;
              return (
                <button
                  key={grp.id}
                  onClick={() => setSubTab(grp.defaultTab)}
                  className={`px-3 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-slate-50 text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{grp.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between lg:justify-end gap-2.5 px-3 py-2 rounded-xl bg-slate-50 border border-slate-100 shrink-0">
            <span className="text-[11px] font-semibold text-slate-500">មេរៀន A1–B1៖</span>
            <div className="w-20 h-2 rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                style={{ width: `${completionPct}%` }}
              />
            </div>
            <span className="text-xs font-extrabold font-mono-num text-emerald-700">{completionPct}%</span>
          </div>
        </div>

        {/* Clean Secondary Sub-Pills (only shown for active group) */}
        {activeGroup.tabs.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-2.5 border-t border-slate-100">
            {activeGroup.tabs.map((tab) => {
              const Icon = tab.icon;
              const isCurrent = subTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setSubTab(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                    isCurrent
                      ? 'bg-blue-50 text-blue-700 border border-blue-200'
                      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50 border border-transparent'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* SUB-TAB 1: STRUCTURED LESSONS A1 -> B1 */}
      {subTab === 'lessons' && (
        <div className="space-y-4">
          {/* Level Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'ALL', label: 'គ្រប់កម្រិតទាំងអស់' },
                { id: 'A1', label: 'កម្រិត A1 — មូលដ្ឋានគ្រឹះ' },
                { id: 'A2', label: 'កម្រិត A2 — ប្រចាំថ្ងៃ & ការងារ' },
                { id: 'B1', label: 'កម្រិត B1 — តាមឱ្យទាន់ក្រុម' }
              ].map((lv) => (
                <button
                  key={lv.id}
                  onClick={() => setLevelFilter(lv.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                    levelFilter === lv.id
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {lv.label}
                </button>
              ))}
            </div>
            <span className="text-xs text-slate-500">
              រៀនចប់ ១ មេរៀន = <strong className="text-amber-600">+60 XP</strong> & កត់ម៉ោងរៀនស្វ័យប្រវត្តិ
            </span>
          </div>

          {/* Lessons Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {visibleLessons.map((lesson) => {
              const done = completedLessons.includes(lesson.id);
              const skillMeta = SKILL_META[lesson.skill] || SKILL_META.grammar;
              return (
                <div
                  key={lesson.id}
                  className={`bg-white rounded-2xl border p-5 shadow-xs hover:shadow-md transition flex flex-col justify-between ${
                    done ? 'border-emerald-200 bg-emerald-50/15' : 'border-slate-200/90 hover:border-blue-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-xs font-extrabold px-2.5 py-0.5 rounded-lg border ${
                            lesson.level === 'A1'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : lesson.level === 'A2'
                              ? 'bg-blue-50 text-blue-700 border-blue-200'
                              : 'bg-violet-50 text-violet-700 border-violet-200'
                          }`}
                        >
                          {lesson.level}
                        </span>
                        <span
                          className="text-[11px] font-bold px-2 py-0.5 rounded-full"
                          style={{ backgroundColor: skillMeta.bg, color: skillMeta.color }}
                        >
                          {skillMeta.label}
                        </span>
                      </div>
                      {done ? (
                        <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                          <CheckCircle2 className="w-4 h-4" /> រៀនចប់ហើយ
                        </span>
                      ) : (
                        <span className="text-xs text-slate-400 flex items-center gap-1 font-mono-num">
                          <Clock className="w-3.5 h-3.5" /> {lesson.durationMin}m
                        </span>
                      )}
                    </div>

                    <h3 className="text-base font-bold text-slate-900">{lesson.title}</h3>
                    <p className="text-[11px] font-semibold text-slate-400 mt-0.5">{lesson.englishTitle}</p>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">{lesson.summary}</p>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between">
                    <div className="text-[11px] text-slate-500">
                      {lesson.sentences.length} ប្រយោគសំឡេង • {lesson.vocab.length} ពាក្យគន្លឹះ
                    </div>
                    <button
                      onClick={() => {
                        setActiveLessonId(lesson.id);
                        setMiniAnswers({});
                      }}
                      className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                        done
                          ? 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                          : 'bg-blue-600 hover:bg-blue-700 text-white'
                      }`}
                    >
                      <Play className="w-3.5 h-3.5" /> {done ? 'អានរំឭកឡើងវិញ' : 'ចូលរៀនឥឡូវ'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SUB-TAB 1P: EVERYDAY SPOKEN PHRASES (108) */}
      {subTab === 'phrases' && (
        <DailyPhrasesPanel
          masteredCards={masteredCards}
          onToggleMastered={onToggleFlashcardMastered}
          onAddCustomWord={onAddCustomWord}
          onOpenPrintTemplate={onOpenPrintTemplate}
        />
      )}

      {/* SUB-TAB 1A: CORE GRAMMAR FOUNDATIONS */}
      {subTab === 'foundations' && (
        <FoundationsExplorer onOpenPrintTemplate={onOpenPrintTemplate} />
      )}

      {/* SUB-TAB 1B: ALL 12 ENGLISH TENSES */}
      {subTab === 'tenses' && (
        <TensesExplorer onOpenPrintTemplate={onOpenPrintTemplate} />
      )}

      {/* SUB-TAB 1C: IRREGULAR VERBS V1-V2-V3 */}
      {subTab === 'verbs' && (
        <VerbsTrainer
          masteredCards={masteredCards}
          onToggleMastered={onToggleFlashcardMastered}
          onOpenPrintTemplate={onOpenPrintTemplate}
        />
      )}

      {/* SUB-TAB 1D: KHMER -> ENGLISH SENTENCE BUILDER */}
      {subTab === 'builder' && (
        <SentenceBuilderGame
          solvedPuzzles={solvedPuzzles}
          onSolvePuzzle={onSolvePuzzle}
        />
      )}

      {/* SUB-TAB 1E: INTERACTIVE GRADED READER */}
      {subTab === 'reader' && (
        <GradedReaderLab
          completedReaders={completedReaders}
          onCompleteReader={onCompleteReader}
          onSaveWordToSrsAndPrint={(item) =>
            onAddCustomWord({ id: `rdw-${Date.now()}`, ...item }, true)
          }
        />
      )}

      {/* SUB-TAB 2: SPACED REPETITION SRS FLASHCARDS + QUICK WORD CAPTURE */}
      {subTab === 'flashcards' && (
        <div className="max-w-2xl mx-auto space-y-5">
          {/* SRS Header + Quick Add Button */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-1.5">
                <CalendarClock className="w-4 h-4 text-blue-600" />
                Flashcards Spaced Repetition (ថ្ងៃទី ១ → ៣ → ៧ → ២១)
              </h2>
              <p className="text-xs text-slate-500">
                ប្រព័ន្ធរៀបថ្ងៃរំឭកស្វ័យប្រវត្តិមុនពេលខួរក្បាលភ្លេច • ត្រូវរំឭកថ្ងៃនេះ៖{' '}
                <strong className="text-rose-600 font-mono-num">{dueCards.length}</strong> • ចាំរឹងមាំ៖{' '}
                <strong className="text-emerald-700 font-mono-num">{strongCardsCount}/{allFlashcards.length}</strong>
              </p>
            </div>
            <button
              onClick={() => setShowAddWordForm((s) => !s)}
              className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> កត់ពាក្យថ្មីពីខាងក្រៅ
            </button>
          </div>

          {/* Quick Add Personal Word Form */}
          {showAddWordForm && (
            <form
              onSubmit={handleQuickAddWord}
              className="bg-white rounded-2xl border border-blue-200 p-4 shadow-xs space-y-3"
            >
              <div className="text-xs font-bold text-slate-900">
                កត់ពាក្យថ្មីដែលអ្នកជួបតាម YouTube / Facebook / ការងារ ចូលកាលវិភាគរំឭក SRS ភ្លាមៗ
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input
                  type="text"
                  required
                  value={newWordEn}
                  onChange={(e) => setNewWordEn(e.target.value)}
                  placeholder="ពាក្យ ឬឃ្លាអង់គ្លេស (ឧ. keep track of)"
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-blue-500"
                />
                <input
                  type="text"
                  required
                  value={newWordKm}
                  onChange={(e) => setNewWordKm(e.target.value)}
                  placeholder="បកប្រែភាសាខ្មែរ (ឧ. តាមដានឱ្យជាប់)"
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-blue-500"
                />
              </div>
              <input
                type="text"
                value={newWordEx}
                onChange={(e) => setNewWordEx(e.target.value)}
                placeholder="ប្រយោគឧទាហរណ៍ (Optional)"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newWordAlsoPrint}
                    onChange={(e) => setNewWordAlsoPrint(e.target.checked)}
                    className="accent-blue-600"
                  />
                  បញ្ជូនចូលក្រដាស Print A4 ដោយស្វ័យប្រវត្តិផង
                </label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddWordForm(false)}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 text-xs font-semibold text-slate-600 cursor-pointer"
                  >
                    បោះបង់
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-bold cursor-pointer"
                  >
                    រក្សាទុកពាក្យ
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* SRS Queue Filter */}
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => {
                setFcFilter('due');
                setCardIdx(0);
                setCardFlipped(false);
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                fcFilter === 'due'
                  ? 'bg-rose-600 text-white border-rose-600'
                  : 'bg-white text-slate-600 border-slate-200'
              }`}
            >
              ត្រូវរំឭកថ្ងៃនេះ ({dueCards.length})
            </button>
            <button
              onClick={() => {
                setFcFilter('all');
                setCardIdx(0);
                setCardFlipped(false);
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                fcFilter === 'all'
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-600 border-slate-200'
              }`}
            >
              ពាក្យទាំងអស់ ({allFlashcards.length})
            </button>
            <button
              onClick={() => {
                setFcFilter('strong');
                setCardIdx(0);
                setCardFlipped(false);
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                fcFilter === 'strong'
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-white text-slate-600 border-slate-200'
              }`}
            >
              ចាំរឹងមាំ 7–21 ថ្ងៃ ({strongCardsCount})
            </button>
          </div>

          {!currentCard ? (
            <div className="bg-white rounded-2xl border border-emerald-200 p-10 text-center space-y-2.5">
              <Sparkles className="w-10 h-10 text-emerald-500 mx-auto" />
              <h3 className="font-bold text-slate-900">
                អបអរសាទរ! អ្នកបានរំឭកគ្រប់ពាក្យដែលដល់កាលវិភាគថ្ងៃនេះអស់ហើយ!
              </h3>
              <p className="text-xs text-slate-500">
                ពាក្យទាំងនោះនឹងលោតមករំឭកឡើងវិញដោយស្វ័យប្រវត្តិនៅថ្ងៃទី ៣, ទី ៧, និងទី ២១!
              </p>
              <button
                onClick={() => setFcFilter('all')}
                className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold cursor-pointer"
              >
                មើលពាក្យទាំងអស់ឡើងវិញ
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Flip Card */}
              <div
                onClick={() => setCardFlipped((f) => !f)}
                className="bg-white rounded-3xl border-2 border-slate-200 hover:border-blue-400 shadow-sm p-8 min-h-[270px] flex flex-col items-center justify-center text-center cursor-pointer transition select-none relative"
              >
                <div className="absolute top-4 left-5 flex items-center gap-2">
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700">
                    {currentCard.level}
                  </span>
                  <span className="text-[11px] font-mono-num text-slate-400">
                    SRS Lv.{srsProgress[currentCard.id]?.level || 0} • {(cardIdx % filteredCards.length) + 1}/{filteredCards.length}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakEnglish(currentCard.en, 0.9);
                  }}
                  className="absolute top-4 right-5 p-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-600 cursor-pointer"
                  title="ស្តាប់សំឡេង"
                >
                  <Volume2 className="w-5 h-5" />
                </button>

                {!cardFlipped ? (
                  <div className="space-y-2">
                    <div className="text-3xl font-extrabold text-slate-900">{currentCard.en}</div>
                    {currentCard.pron && (
                      <div className="text-sm font-mono-num text-slate-400">{currentCard.pron}</div>
                    )}
                    <div className="pt-5 text-xs text-slate-400 flex items-center justify-center gap-1.5">
                      <RotateCw className="w-3.5 h-3.5" /> ចុចលើបណ្ណដើម្បីបើកមើលន័យខ្មែរ រួចវាយតម្លៃកម្រិតចាំ
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                      {currentCard.en}
                    </div>
                    <div className="text-2xl font-extrabold text-blue-800">{currentCard.km}</div>
                    {currentCard.example && (
                      <div className="text-sm text-slate-600 italic max-w-md mx-auto pt-1">
                        “{currentCard.example}”
                      </div>
                    )}
                    <div className="flex items-center justify-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakEnglish(currentCard.example || currentCard.en, 0.9);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" /> ស្តាប់ឧទាហរណ៍
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSendToPrint(currentCard);
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-xs font-semibold text-blue-700 cursor-pointer"
                      >
                        <Printer className="w-3.5 h-3.5" /> ផ្ញើទៅ Print A4
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* 3 Spaced Repetition Rating Buttons */}
              <div className="grid grid-cols-3 gap-2.5">
                <button
                  onClick={() => handleRateCard('hard')}
                  className="py-3 px-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 text-xs font-bold cursor-pointer"
                >
                  <div>ភ្លេច / ពិបាក</div>
                  <div className="text-[10px] font-normal opacity-80 mt-0.5">រំឭកថ្ងៃស្អែក (1 ថ្ងៃ)</div>
                </button>
                <button
                  onClick={() => handleRateCard('good')}
                  className="py-3 px-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-bold cursor-pointer"
                >
                  <div>ចាំមធ្យម (+5 XP)</div>
                  <div className="text-[10px] font-normal opacity-80 mt-0.5">រំឭក 3–7 ថ្ងៃទៀត</div>
                </button>
                <button
                  onClick={() => handleRateCard('easy')}
                  className="py-3 px-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs cursor-pointer"
                >
                  <div>✓ ចាំច្បាស់! (+10 XP)</div>
                  <div className="text-[10px] font-normal opacity-90 mt-0.5">រំឭក 7–21 ថ្ងៃទៀត</div>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* SUB-TAB 3: SHADOWING & SPEAKING LAB */}
      {subTab === 'shadowing' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                បន្ទប់ហាត់ស្តាប់ & និយាយតាម (Shadowing & Speaking Lab)
              </h2>
              <p className="text-xs text-slate-500">
                ចុចស្តាប់ប្រយោគ → និយាយតាមសំឡេងដើម → សាកចុចមីក្រូហ្វូនដើម្បីវាស់ភាពត្រឹមត្រូវនៃការបញ្ចេញសំឡេង!
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {SHADOWING_PACKS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    setActivePackId(p.id);
                    setSpeechResults({});
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                    activePackId === p.id
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  {p.title}
                </button>
              ))}
              <button
                onClick={() => setHideTextMode((v) => !v)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 cursor-pointer ${
                  hideTextMode
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200'
                }`}
              >
                {hideTextMode ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                {hideTextMode ? 'បង្ហាញអក្សរអង់គ្លេស' : 'លាក់អក្សរ (ហាត់ស្តាប់សុទ្ធ)'}
              </button>
            </div>
          </div>

          {speechError && (
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
              {speechError}
            </div>
          )}

          <div className="space-y-3">
            {activeShadowPack.lines.map((line, idx) => {
              const res = speechResults[idx];
              const isRecording = listeningLineIdx === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="text-[11px] font-mono-num font-bold text-slate-400">
                        ប្រយោគទី #{idx + 1} • {activeShadowPack.level}
                      </div>
                      <div className="text-base font-bold text-slate-900">
                        {hideTextMode ? (
                          <span className="px-3 py-1 rounded-lg bg-slate-200 text-slate-500 text-xs">
                            [ កំពុងលាក់អក្សរ — ចុចស្តាប់ដើម្បីហាត់ត្រចៀក ]
                          </span>
                        ) : (
                          line.en
                        )}
                      </div>
                      <div className="text-xs text-blue-800 font-medium">{line.km}</div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        onClick={() => speakEnglish(line.en, 0.95)}
                        className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" /> ស្តាប់ 1.0x
                      </button>
                      <button
                        onClick={() => speakEnglish(line.en, 0.72)}
                        className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
                      >
                        យឺត 0.7x
                      </button>
                      <button
                        onClick={() => startSpeechCheck(idx, line.en)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition cursor-pointer ${
                          isRecording
                            ? 'bg-rose-600 text-white border-rose-600 animate-pulse'
                            : 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                        }`}
                      >
                        {isRecording ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                        {isRecording ? 'កំពុងស្តាប់អ្នកនិយាយ...' : 'និយាយសាកល្បង'}
                      </button>
                    </div>
                  </div>

                  {res && (
                    <div
                      className={`p-3 rounded-xl text-xs border flex flex-wrap items-center justify-between gap-2 ${
                        res.accuracy >= 70
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                          : 'bg-amber-50 border-amber-200 text-amber-900'
                      }`}
                    >
                      <div>
                        អ្នកនិយាយថា៖ <strong className="italic">“{res.spoken}”</strong>
                      </div>
                      <span className="font-mono-num font-extrabold px-2.5 py-0.5 rounded-full bg-white/80">
                        ត្រូវ {res.accuracy}%
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SUB-TAB 4: DAILY SENTENCE WRITING PRACTICE */}
      {subTab === 'writing' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-bold text-slate-900">ហាត់សរសេរប្រយោគខ្លីៗប្រចាំថ្ងៃ (+20 XP)</h2>
                <p className="text-xs text-slate-500">
                  ការសរសេរខ្លីៗរាល់ថ្ងៃជួយឱ្យខួរក្បាលចេះរៀបប្រយោគអង់គ្លេសដោយស្វ័យប្រវត្តិ
                </p>
              </div>
            </div>

            {/* Prompt Selector */}
            <div className="flex flex-wrap gap-1.5">
              {DAILY_WRITING_PROMPTS.map((p, idx) => (
                <button
                  key={p.id}
                  onClick={() => {
                    setSelectedPromptIdx(idx);
                    setShowModel(false);
                    setLastFeedback(null);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                    selectedPromptIdx === idx
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  ប្រធានបទ #{idx + 1}
                </button>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200/80 space-y-2">
              <div className="text-sm font-bold text-slate-900">{activePrompt.title}</div>
              <p className="text-xs text-slate-700">{activePrompt.instructionKm}</p>
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-[11px] font-semibold text-slate-500">ពាក្យណែនាំ៖</span>
                {activePrompt.targetWords.map((w) => (
                  <span
                    key={w}
                    className="text-[11px] font-mono-num font-bold px-2 py-0.5 rounded bg-white border border-blue-200 text-blue-700"
                  >
                    {w}
                  </span>
                ))}
              </div>
            </div>

            <form onSubmit={handleWritingSubmit} className="space-y-3">
              <textarea
                rows={4}
                required
                value={writingText}
                onChange={(e) => setWritingText(e.target.value)}
                placeholder="សរសេរប្រយោគភាសាអង់គ្លេសរបស់អ្នកនៅទីនេះ..."
                className="w-full p-3.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-500"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setShowModel((m) => !m)}
                  className="text-xs font-bold text-slate-600 hover:text-blue-600 cursor-pointer"
                >
                  {showModel ? 'លាក់ប្រយោគគំរូ' : 'មើលប្រយោគគំរូ (Model Answer)'}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold cursor-pointer"
                >
                  ពិនិត្យ & រក្សាទុក (+20 XP)
                </button>
              </div>
            </form>

            {showModel && (
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                <div className="font-bold text-slate-500">ប្រយោគគំរូ៖</div>
                <div className="text-sm font-bold text-slate-900">{activePrompt.model}</div>
                <button
                  onClick={() => speakEnglish(activePrompt.model, 0.9)}
                  className="text-blue-600 font-bold flex items-center gap-1 pt-1 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" /> ស្តាប់ប្រយោគគំរូ
                </button>
              </div>
            )}

            {lastFeedback && (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1.5 text-xs">
                <div className="flex items-center justify-between font-bold text-emerald-900">
                  <span>លទ្ធផលពិនិត្យបឋម</span>
                  <span className="font-mono-num text-sm">{lastFeedback.score} / 100</span>
                </div>
                {lastFeedback.tips.map((t, i) => (
                  <div key={i} className="text-emerald-800">
                    • {t}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Saved Writing Journal */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
            <h3 className="text-base font-bold text-slate-900">
              សៀវភៅកំណត់ត្រាសរសេររបស់អ្នក ({writingJournal.length})
            </h3>
            {writingJournal.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-xl">
                មិនទាន់មានប្រយោគដែលបានសរសេរទេ — សាកសរសេរប្រយោគដំបូងរបស់អ្នកខាងឆ្វេង!
              </div>
            ) : (
              <div className="space-y-2.5 max-h-[460px] overflow-y-auto pr-1">
                {writingJournal.map((entry) => (
                  <div
                    key={entry.id}
                    className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span className="font-mono-num">{entry.date}</span>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-emerald-700 font-mono-num">{entry.score}/100</span>
                        <button
                          onClick={() => onDeleteWritingEntry(entry.id)}
                          className="text-slate-400 hover:text-rose-600 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <div className="text-sm font-semibold text-slate-900">{entry.text}</div>
                    <div className="text-[11px] text-slate-500">{entry.promptTitle}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
