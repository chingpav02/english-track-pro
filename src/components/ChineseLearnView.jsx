import React, { useState, useMemo, useEffect } from 'react';
import {
  BookOpen,
  Volume2,
  CheckCircle2,
  XCircle,
  Circle,
  Sparkles,
  Layers,
  Mic,
  MicOff,
  Printer,
  ArrowLeft,
  ArrowRight,
  RotateCw,
  RotateCcw,
  Eye,
  EyeOff,
  Clock,
  Play,
  Plus,
  Search,
  Shuffle,
  MessageCircle,
  MessagesSquare,
  Puzzle,
  Lightbulb,
  Languages,
  CalendarClock,
  GraduationCap
} from 'lucide-react';
import {
  CHINESE_TONES,
  PINYIN_INITIALS,
  PINYIN_FINALS,
  STROKE_ORDER_RULES,
  COMMON_RADICALS,
  CHINESE_LESSONS
} from '../data/chineseCoreData';
import {
  ZH_PHRASE_CATEGORIES,
  ZH_DAILY_PHRASES,
  ZH_SENTENCE_PUZZLES
} from '../data/chinesePracticeData';
import { formatDateISO, getOffsetDateISO } from '../data/defaultData';
import { speakChinese, speakChineseDialogue, playChime } from '../utils/analytics';

function deterministicShuffle(arr, seedStr) {
  const copy = arr.map((word, idx) => ({ id: `${idx}-${word}`, word }));
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) seed = (seed * 31 + seedStr.charCodeAt(i)) % 9973;
  for (let i = copy.length - 1; i > 0; i--) {
    seed = (seed * 16807) % 2147483647;
    const j = seed % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  if (copy.every((c, idx) => c.word === arr[idx]) && copy.length > 1) {
    [copy[0], copy[1]] = [copy[1], copy[0]];
  }
  return copy;
}

export default function ChineseLearnView({
  state,
  resumeTarget,
  onTrackLastStudy,
  onCompleteLesson,
  onToggleFlashcardMastered,
  onRateSrsCard,
  onAddCustomWord,
  onSolvePuzzle,
  onExportVocabToPrint,
  onOpenPrintTemplate,
  onNavigate
}) {
  // Clean 4-group architecture matching English studio
  const [subTab, setSubTab] = useState('lessons'); // 'lessons' | 'tones' | 'initials' | 'finals' | 'strokes' | 'phrases' | 'srs' | 'builder'
  const [showPinyin, setShowPinyin] = useState(true);

  // Lessons state
  const [levelFilter, setLevelFilter] = useState('ALL');
  const [activeLessonId, setActiveLessonId] = useState(null);
  const [miniAnswers, setMiniAnswers] = useState({});
  const [sentPrintMap, setSentPrintMap] = useState({});

  useEffect(() => {
    if (!resumeTarget || resumeTarget.lang !== 'zh') return;
    if (resumeTarget.subTab) setSubTab(resumeTarget.subTab);
    if (resumeTarget.lessonId) {
      setActiveLessonId(resumeTarget.lessonId);
      setMiniAnswers({});
    }
  }, [resumeTarget]);

  useEffect(() => {
    if (!onTrackLastStudy) return;
    const lessonObj = CHINESE_LESSONS.find((l) => l.id === activeLessonId);
    const tabLabels = {
      lessons: 'មេរៀនភាសាចិន HSK 1–6',
      tones: 'សូរសំឡេងចិនទាំង ៤ (Tones)',
      initials: 'ព្យញ្ជនៈចិន ២៣ តួ (声母)',
      finals: 'ស្រៈចិន ២៤ តួ (韵母)',
      strokes: 'ក្បួនគូសអក្សរចិន & Radicals',
      phrases: 'ឃ្លានិយាយចិនប្រចាំថ្ងៃ (60)',
      srs: 'Flashcards SRS ភាសាចិន',
      builder: 'តម្រៀបប្រយោគភាសាចិន'
    };
    onTrackLastStudy({
      lang: 'zh',
      tab: 'learn',
      subTab,
      lessonId: activeLessonId,
      title: lessonObj ? `${lessonObj.title} (${lessonObj.level})` : tabLabels[subTab] || 'បន្ទប់រៀនភាសាចិន'
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subTab, activeLessonId]);

  // Daily Phrases state
  const [phraseCat, setPhraseCat] = useState('ALL');
  const [phraseSearch, setPhraseSearch] = useState('');
  const [hideZhMode, setHideZhMode] = useState(false);
  const [revealedPhrases, setRevealedPhrases] = useState({});
  const [dailySeed, setDailySeed] = useState(() => new Date().getDate());
  const [recordingId, setRecordingId] = useState(null);
  const [speechRes, setSpeechRes] = useState({});
  const [speechErr, setSpeechErr] = useState('');

  // Chinese SRS Flashcards state
  const [cardIdx, setCardIdx] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);
  const [fcFilter, setFcFilter] = useState('due');
  const [showAddZhWord, setShowAddZhWord] = useState(false);
  const [newHanzi, setNewHanzi] = useState('');
  const [newPinyin, setNewPinyin] = useState('');
  const [newKm, setNewKm] = useState('');

  // Chinese Sentence Builder state
  const [pzLevel, setPzLevel] = useState('ALL');
  const [pzIdx, setPzIdx] = useState(0);
  const [selectedChips, setSelectedChips] = useState([]);
  const [pzStatus, setPzStatus] = useState(null);
  const [showPzHint, setShowPzHint] = useState(false);

  const completedLessons = state.completedLessons || [];
  const masteredCards = state.masteredCards || [];
  const srsProgress = state.srsProgress || {};
  const solvedPuzzles = state.solvedPuzzles || [];
  const customZhWords = (state.customWords || []).filter((w) => w.lang === 'zh');
  const todayIso = formatDateISO(new Date());

  const completedZhLessonsCount = CHINESE_LESSONS.filter((l) =>
    completedLessons.includes(l.id)
  ).length;
  const zhCompletionPct = Math.round((completedZhLessonsCount / CHINESE_LESSONS.length) * 100);

  // Unified Chinese SRS Deck
  const allZhCards = useMemo(() => {
    const map = new Map();
    customZhWords.forEach((w) => {
      map.set(w.en, {
        id: w.id,
        level: 'ផ្ទាល់ខ្លួន',
        hanzi: w.en,
        pinyin: w.pronunciation || '',
        km: w.km,
        example: w.example || ''
      });
    });
    CHINESE_LESSONS.forEach((lesson) => {
      lesson.vocab.forEach((v, i) => {
        if (!map.has(v.hanzi)) {
          map.set(v.hanzi, {
            id: `${lesson.id}-v-${i}`,
            level: lesson.level,
            hanzi: v.hanzi,
            pinyin: v.pinyin,
            km: v.km,
            example: v.example
          });
        }
      });
    });
    ZH_DAILY_PHRASES.slice(0, 24).forEach((p) => {
      if (!map.has(p.hanzi)) {
        map.set(p.hanzi, {
          id: `srs-${p.id}`,
          level: 'ប្រចាំថ្ងៃ',
          hanzi: p.hanzi,
          pinyin: p.pinyin,
          km: p.km,
          example: p.replyHanzi
        });
      }
    });
    return Array.from(map.values());
  }, [customZhWords]);

  const dueZhCards = useMemo(
    () =>
      allZhCards.filter((c) => {
        const p = srsProgress[c.id];
        return !p || p.nextReviewDate <= todayIso;
      }),
    [allZhCards, srsProgress, todayIso]
  );

  const filteredZhCards = useMemo(() => {
    if (fcFilter === 'due') return dueZhCards;
    if (fcFilter === 'strong') {
      return allZhCards.filter((c) => (srsProgress[c.id]?.level || 0) >= 3);
    }
    return allZhCards;
  }, [allZhCards, dueZhCards, fcFilter, srsProgress]);

  const currentCard = filteredZhCards[cardIdx % Math.max(1, filteredZhCards.length)];

  // Sentence Builder Puzzle Pool
  const pzPool = useMemo(() => {
    if (pzLevel === 'ALL') return ZH_SENTENCE_PUZZLES;
    return ZH_SENTENCE_PUZZLES.filter((p) => p.level === pzLevel);
  }, [pzLevel]);
  const activePuzzle = pzPool[pzIdx % Math.max(1, pzPool.length)];
  const scrambledChips = useMemo(
    () => (activePuzzle ? deterministicShuffle(activePuzzle.words, activePuzzle.id) : []),
    [activePuzzle]
  );

  useEffect(() => {
    setSelectedChips([]);
    setPzStatus(null);
    setShowPzHint(false);
  }, [activePuzzle?.id]);

  // Daily 5 Chinese Phrases
  const daily5Zh = useMemo(() => {
    const todo = ZH_DAILY_PHRASES.filter((p) => !masteredCards.includes(p.id));
    const src = todo.length >= 5 ? todo : ZH_DAILY_PHRASES;
    const start = (dailySeed * 5) % Math.max(1, src.length);
    const out = [];
    for (let i = 0; i < Math.min(5, src.length); i++) {
      out.push(src[(start + i) % src.length]);
    }
    return out;
  }, [masteredCards, dailySeed]);

  const filteredPhrases = useMemo(() => {
    const q = phraseSearch.trim().toLowerCase();
    return ZH_DAILY_PHRASES.filter((p) => {
      if (phraseCat !== 'ALL' && p.category !== phraseCat) return false;
      if (!q) return true;
      return (
        p.hanzi.includes(q) ||
        p.pinyin.toLowerCase().includes(q) ||
        p.km.toLowerCase().includes(q) ||
        p.tip.toLowerCase().includes(q)
      );
    });
  }, [phraseCat, phraseSearch]);

  const initialsByGroup = useMemo(() => {
    const map = {};
    PINYIN_INITIALS.forEach((item) => {
      if (!map[item.group]) map[item.group] = [];
      map[item.group].push(item);
    });
    return Object.entries(map);
  }, []);

  const finalsByGroup = useMemo(() => {
    const map = {};
    PINYIN_FINALS.forEach((item) => {
      if (!map[item.group]) map[item.group] = [];
      map[item.group].push(item);
    });
    return Object.entries(map);
  }, []);

  const handleMicZh = (phrase) => {
    setSpeechErr('');
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      setSpeechErr('Browser នេះមិនគាំទ្រការស្គាល់សំឡេងមីក្រូហ្វូនទេ — អ្នកអាចចុចស្តាប់ និងនិយាយតាមដោយខ្លួនឯងបាន!');
      return;
    }
    try {
      const rec = new SpeechRec();
      rec.lang = 'zh-CN';
      rec.interimResults = false;
      setRecordingId(phrase.id);
      rec.onresult = (event) => {
        const spoken = event.results[0][0].transcript;
        const cleanChars = (s) => s.replace(/[^\u4e00-\u9fa5]/g, '').split('');
        const exp = cleanChars(phrase.hanzi);
        const spk = cleanChars(spoken);
        let hits = 0;
        exp.forEach((ch) => {
          if (spk.includes(ch)) hits++;
        });
        const accuracy = Math.round((hits / Math.max(1, exp.length)) * 100);
        setSpeechRes((prev) => ({ ...prev, [phrase.id]: { spoken, accuracy } }));
        setRecordingId(null);
        if (accuracy >= 65) {
          playChime('success');
          if (!masteredCards.includes(phrase.id)) onToggleFlashcardMastered(phrase.id);
        }
      };
      rec.onerror = () => {
        setRecordingId(null);
        setSpeechErr('មិនអាចចាប់សំឡេងមីក្រូហ្វូនបាន — សូមពិនិត្យការអនុញ្ញាត Microphone ក្នុង Browser។');
      };
      rec.onend = () => setRecordingId(null);
      rec.start();
    } catch {
      setRecordingId(null);
    }
  };

  const handleRateZhCard = (rating) => {
    if (!currentCard) return;
    const prevLevel = srsProgress[currentCard.id]?.level || 0;
    let nextLevel = 1;
    let intervalDays = 1;
    if (rating === 'good') {
      nextLevel = Math.min(3, prevLevel + 1);
      intervalDays = prevLevel === 0 ? 3 : 7;
    } else if (rating === 'easy') {
      nextLevel = Math.min(4, Math.max(2, prevLevel + 2));
      intervalDays = prevLevel >= 2 ? 21 : 7;
    }
    onRateSrsCard(
      currentCard.id,
      {
        level: nextLevel,
        intervalDays,
        nextReviewDate: getOffsetDateISO(intervalDays),
        reviews: (srsProgress[currentCard.id]?.reviews || 0) + 1
      },
      rating
    );
    playChime('success');
    setCardFlipped(false);
    setCardIdx((i) => (fcFilter === 'due' ? 0 : i + 1));
  };

  const handleAddZhWord = (e) => {
    e.preventDefault();
    if (!newHanzi.trim() || !newKm.trim()) return;
    onAddCustomWord(
      {
        id: `zhcw-${Date.now()}`,
        lang: 'zh',
        en: newHanzi.trim(),
        pronunciation: newPinyin.trim(),
        km: newKm.trim(),
        example: ''
      },
      true
    );
    setNewHanzi('');
    setNewPinyin('');
    setNewKm('');
    setShowAddZhWord(false);
    playChime('success');
  };

  // ==================== ACTIVE CHINESE LESSON VIEW ====================
  const activeLesson = CHINESE_LESSONS.find((l) => l.id === activeLessonId);
  if (activeLesson) {
    const isDone = completedLessons.includes(activeLesson.id);
    const lIdx = CHINESE_LESSONS.findIndex((l) => l.id === activeLesson.id);
    const nextLesson = CHINESE_LESSONS[lIdx + 1] || null;

    return (
      <div className="max-w-4xl mx-auto space-y-5">
        {/* Sticky Top Back & Pinyin Bar — Always visible while scrolling long HSK lessons */}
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

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={() => setShowPinyin((v) => !v)}
              className={`px-2.5 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold border flex items-center gap-1 cursor-pointer ${
                showPinyin
                  ? 'bg-red-50 text-red-700 border-red-200'
                  : 'bg-slate-900 text-white border-slate-900'
              }`}
            >
              {showPinyin ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              <span>{showPinyin ? 'Pinyin' : 'អក្សរសុទ្ធ'}</span>
            </button>
            <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-red-600 text-white">
              {activeLesson.level}
            </span>
          </div>
        </div>

        {/* Hero & Formula */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div>
            <div className="text-xs font-bold text-red-600">
              {activeLesson.zhTitle} • ប្រហែល {activeLesson.durationMin} នាទី
            </div>
            <h2 className="text-xl font-extrabold text-slate-900 mt-1">{activeLesson.title}</h2>
            <p className="text-sm text-slate-600 mt-1">{activeLesson.summary}</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 text-white">
            <div className="text-[10px] uppercase tracking-widest text-rose-300 font-bold mb-1">
              រូបមន្តគន្លឹះភាសាចិន (Sentence Pattern)
            </div>
            <div className="font-mono-num text-sm sm:text-base font-bold text-amber-300">
              {activeLesson.formula}
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-bold text-slate-900">១. ការពន្យល់ងាយយល់ជាភាសាខ្មែរ</h3>
            <ul className="space-y-2">
              {activeLesson.explanationKm.map((line, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100"
                >
                  <span className="w-5 h-5 rounded-full bg-red-100 text-red-700 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2 pt-2">
            <h3 className="text-sm font-bold text-slate-900">២. កំហុសញឹកញាប់ដែលត្រូវជៀសវាង</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {activeLesson.commonMistakes.map((cm, i) => (
                <div key={i} className="rounded-xl border border-slate-200 p-3.5 space-y-1.5 bg-white">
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

        {/* Example Sentences with Mandarin Audio */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
          <h3 className="text-base font-bold text-slate-900">
            ៣. ប្រយោគគំរូ (汉字 + Pinyin + សំឡេងចិនផ្ទាល់)
          </h3>
          <div className="space-y-2.5">
            {activeLesson.sentences.map((s, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border border-slate-200 hover:border-red-300 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition"
              >
                <div className="space-y-1">
                  <div className="text-lg font-extrabold text-slate-900">{s.hanzi}</div>
                  {showPinyin && (
                    <div className="text-xs font-mono-num font-bold text-red-600">{s.pinyin}</div>
                  )}
                  <div className="text-xs font-semibold text-slate-700">{s.km}</div>
                  <span className="inline-block text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-200/70 text-slate-600">
                    {s.note}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => speakChinese(s.hanzi, 0.92)}
                    className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" /> ស្តាប់
                  </button>
                  <button
                    onClick={() => speakChinese(s.hanzi, 0.7)}
                    className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-semibold cursor-pointer"
                  >
                    យឺត 0.7x
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Key Vocab */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
          <h3 className="text-base font-bold text-slate-900">៤. វាក្យសព្ទគន្លឹះក្នុងមេរៀន</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {activeLesson.vocab.map((v, i) => {
              const sent = sentPrintMap[v.hanzi];
              return (
                <div key={i} className="p-4 rounded-xl border border-slate-200 flex flex-col justify-between gap-2.5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <span className="text-xl font-extrabold text-slate-900">{v.hanzi}</span>
                        {showPinyin && (
                          <span className="ml-2 text-xs font-mono-num font-bold text-red-600">
                            {v.pinyin}
                          </span>
                        )}
                      </div>
                      <button
                        onClick={() => speakChinese(v.hanzi, 0.9)}
                        className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="text-xs font-bold text-slate-800 mt-1">{v.km}</div>
                    <div className="text-xs text-slate-500 mt-1">{v.example}</div>
                  </div>
                  <button
                    onClick={() => {
                      onExportVocabToPrint({
                        en: v.hanzi,
                        pronunciation: v.pinyin,
                        km: v.km,
                        example: v.example
                      });
                      setSentPrintMap((m) => ({ ...m, [v.hanzi]: true }));
                      playChime('success');
                    }}
                    disabled={sent}
                    className={`w-full py-1.5 rounded-lg text-[11px] font-bold border flex items-center justify-center gap-1 cursor-pointer ${
                      sent
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {sent ? '✓ បានផ្ញើទៅក្រដាស Print A4' : <><Plus className="w-3.5 h-3.5" /> បន្ថែមចូល Print A4</>}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mini Quiz + Complete */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <h3 className="text-base font-bold text-slate-900">៥. លំហាត់ខ្លីបញ្ជាក់ការយល់</h3>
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
                  {mq.options.map((opt, oIdx) => {
                    let cls = 'bg-white border-slate-200 text-slate-700 hover:border-red-400';
                    if (answered) {
                      if (oIdx === mq.answer) cls = 'bg-emerald-600 border-emerald-600 text-white';
                      else if (oIdx === chosen) cls = 'bg-rose-600 border-rose-600 text-white';
                    }
                    return (
                      <button
                        key={oIdx}
                        onClick={() => {
                          setMiniAnswers((p) => ({ ...p, [idx]: oIdx }));
                          if (oIdx === mq.answer) playChime('success');
                        }}
                        className={`px-3.5 py-2 rounded-xl border text-xs font-bold cursor-pointer ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {answered && (
                  <div
                    className={`text-xs p-2.5 rounded-lg ${
                      correct ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-800'
                    }`}
                  >
                    {correct ? '✓ ត្រឹមត្រូវ! ' : '✗ មិនទាន់ត្រូវទេ — '}
                    {mq.tip}
                  </div>
                )}
              </div>
            );
          })}

          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => {
                onCompleteLesson(activeLesson);
                playChime('success');
              }}
              className={`px-6 py-3 rounded-xl text-sm font-bold flex items-center gap-2 cursor-pointer ${
                isDone
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isDone
                ? `បានរៀនចប់ហើយ (+${activeLesson.durationMin}m រំឭកបន្ថែម)`
                : `បញ្ចប់មេរៀន (+60 XP & កត់ +${activeLesson.durationMin} នាទី)`}
            </button>

            {nextLesson ? (
              <button
                onClick={() => {
                  setActiveLessonId(nextLesson.id);
                  setMiniAnswers({});
                }}
                className="px-4 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                មេរៀនបន្ទាប់ <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() => onNavigate('exams')}
                className="px-4 py-3 rounded-xl bg-slate-900 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <GraduationCap className="w-4 h-4" /> ទៅប្រឡង HSK
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ==================== CLEAN 4-GROUP CHINESE STUDIO ====================
  const CHINESE_GROUPS = [
    {
      id: 'lessons',
      label: `មេរៀន HSK (${completedZhLessonsCount}/${CHINESE_LESSONS.length})`,
      icon: BookOpen,
      defaultTab: 'lessons',
      tabs: []
    },
    {
      id: 'pinyin',
      label: 'ភីនអ៊ីន & សំឡេង',
      icon: Languages,
      defaultTab: 'tones',
      tabs: [
        { id: 'tones', label: '៤ សំឡេង (Tones)' },
        { id: 'initials', label: '២៣ ព្យញ្ជនៈ (声母)' },
        { id: 'finals', label: '២៤ ស្រៈ (韵母)' },
        { id: 'strokes', label: 'ក្បួនគូស & Radicals' }
      ]
    },
    {
      id: 'phrases',
      label: 'ឃ្លានិយាយចិន (60)',
      icon: MessageCircle,
      defaultTab: 'phrases',
      tabs: []
    },
    {
      id: 'practice',
      label: `ហាត់ & SRS (${dueZhCards.length})`,
      icon: Puzzle,
      defaultTab: 'srs',
      tabs: [
        { id: 'srs', label: `Flashcards SRS ចិន (${dueZhCards.length})` },
        { id: 'builder', label: `តម្រៀបប្រយោគចិន (${ZH_SENTENCE_PUZZLES.length})` }
      ]
    }
  ];

  const activeGroup =
    CHINESE_GROUPS.find((g) => g.defaultTab === subTab || g.tabs.some((t) => t.id === subTab)) ||
    CHINESE_GROUPS[0];

  const visibleLessons =
    levelFilter === 'ALL'
      ? CHINESE_LESSONS
      : CHINESE_LESSONS.filter((l) => l.level === levelFilter);

  const availablePzChips = scrambledChips.filter(
    (c) => !selectedChips.some((s) => s.id === c.id)
  );

  return (
    <div className="space-y-5">
      {/* Clean 4-Group Primary Navigation */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-3.5 shadow-xs space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 flex-1">
            {CHINESE_GROUPS.map((grp) => {
              const Icon = grp.icon;
              const isActive = activeGroup.id === grp.id;
              return (
                <button
                  key={grp.id}
                  onClick={() => setSubTab(grp.defaultTab)}
                  className={`px-3 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                    isActive
                      ? 'bg-red-600 text-white shadow-xs'
                      : 'bg-slate-50 text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{grp.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between lg:justify-end gap-2.5 px-3 py-2 rounded-xl bg-red-50/60 border border-red-100 shrink-0">
            <span className="text-[11px] font-semibold text-red-800">HSK 1–6៖</span>
            <div className="w-20 h-2 rounded-full bg-red-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-red-600 transition-all duration-500"
                style={{ width: `${zhCompletionPct}%` }}
              />
            </div>
            <span className="text-xs font-extrabold font-mono-num text-red-700">{zhCompletionPct}%</span>
          </div>
        </div>

        {/* Clean Secondary Pills */}
        {activeGroup.tabs.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-slate-100">
            <div className="flex flex-wrap gap-1.5">
              {activeGroup.tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSubTab(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                    subTab === tab.id
                      ? 'bg-red-50 text-red-700 border border-red-200'
                      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50 border border-transparent'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            {activeGroup.id === 'pinyin' && (
              <button
                onClick={() => onOpenPrintTemplate('zh-pinyin')}
                className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" /> ព្រីនតារាងភីនអ៊ីន A4
              </button>
            )}
          </div>
        )}
      </div>

      {/* ===== 1A. FOUR TONES ===== */}
      {subTab === 'tones' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                សូរសំឡេងទាំង ៤ + សំឡេងស្រាលក្នុងភាសាចិន (Four Tones / 声调)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                ភាសាចិនសំខាន់បំផុតគឺ «សំឡេង» — ពាក្យដូចគ្នា (ma) ប្ដូរសំឡេង ប្ដូរន័យទាំងស្រុង! ចុចស្ដាប់ម្ដងមួយៗ៖
              </p>
            </div>
            <button
              onClick={() => speakChinese('妈，麻，马，骂', 0.72)}
              className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" /> ស្តាប់ប្រៀបធៀបទាំង ៤ (mā má mǎ mà)
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {CHINESE_TONES.map((t) => (
              <div
                key={t.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span
                      className="text-xs font-extrabold px-2.5 py-0.5 rounded-full"
                      style={{ backgroundColor: t.bg, color: t.color }}
                    >
                      {t.num}
                    </span>
                    <span className="text-[11px] font-bold text-slate-500">{t.contour}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900 text-amber-300 font-mono-num text-center font-bold text-sm">
                    {t.mark}
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">{t.kmDesc}</p>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-extrabold text-slate-900">{t.sampleHanzi}</span>
                      <span className="text-sm font-mono-num font-bold text-red-600">{t.samplePinyin}</span>
                    </div>
                    <div className="text-xs font-semibold text-slate-600">{t.sampleKm}</div>
                  </div>
                  <button
                    onClick={() => speakChinese(t.sampleHanzi, 0.85)}
                    className="p-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white cursor-pointer"
                    title="ស្តាប់សំឡេង"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ===== 1B. 23 PINYIN INITIALS (声母) ===== */}
      {subTab === 'initials' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
            <h2 className="text-base font-bold text-slate-900">
              ព្យញ្ជនៈដើមទាំង ២៣ តួ (23 Pinyin Initials / 声母)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              ចុចលើប្រអប់ព្យញ្ជនៈណាមួយដើម្បីស្តាប់សំឡេងចិនផ្ទាល់ — ផ្ដោតពិសេសលើក្រុមមានខ្យល់ (`p, t, k, q, ch, c`) និងមូរអណ្តាត (`zh, ch, sh, r`)!
            </p>
          </div>

          {initialsByGroup.map(([groupName, items]) => (
            <div key={groupName} className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-red-700">
                {groupName}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {items.map((item) => (
                  <button
                    key={item.sym}
                    onClick={() => speakChinese(item.hanzi, 0.85)}
                    className="text-left p-3.5 rounded-xl border border-slate-200 hover:border-red-400 hover:bg-red-50/40 transition cursor-pointer group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-extrabold font-mono-num text-red-600">{item.sym}</span>
                      <Volume2 className="w-4 h-4 text-slate-400 group-hover:text-red-600" />
                    </div>
                    <div className="text-xs font-bold text-slate-800 mt-1">{item.kmSound}</div>
                    <div className="mt-2 pt-1.5 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-900">
                        {item.hanzi} <span className="font-mono-num text-slate-500">({item.pinyin})</span>
                      </span>
                      <span className="text-[11px] text-slate-500">{item.km}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ===== 1C. 24 PINYIN FINALS (韵母) ===== */}
      {subTab === 'finals' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
            <h2 className="text-base font-bold text-slate-900">
              ស្រៈទាំង ២៤ តួ (24 Pinyin Finals / 韵母)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              ចុចលើស្រៈនីមួយៗដើម្បីស្តាប់សំឡេងចិនពិត និងគន្លឹះអានជាភាសាខ្មែរ
            </p>
          </div>

          {finalsByGroup.map(([groupName, items]) => (
            <div key={groupName} className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-red-700">{groupName}</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                {items.map((item) => (
                  <button
                    key={item.sym}
                    onClick={() => speakChinese(item.hanzi, 0.85)}
                    className="text-left p-3.5 rounded-xl border border-slate-200 hover:border-red-400 hover:bg-red-50/40 transition cursor-pointer group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-extrabold font-mono-num text-red-600">{item.sym}</span>
                      <Volume2 className="w-4 h-4 text-slate-400 group-hover:text-red-600" />
                    </div>
                    <div className="text-[11px] font-bold text-slate-800 mt-1">{item.kmSound}</div>
                    <div className="mt-2 pt-1.5 border-t border-slate-100 text-xs">
                      <span className="font-bold text-slate-900">{item.hanzi}</span>{' '}
                      <span className="font-mono-num text-slate-500">({item.pinyin})</span>
                      <div className="text-[11px] text-slate-500">{item.km}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ===== 1D. STROKE ORDER & RADICALS ===== */}
      {subTab === 'strokes' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
            <h3 className="text-base font-bold text-slate-900">ក្បួនគូសអក្សរចិនទាំង ៧ (Stroke Order Rules)</h3>
            <div className="space-y-2">
              {STROKE_ORDER_RULES.map((r) => (
                <div key={r.num} className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs space-y-1">
                  <div className="font-bold text-slate-900">
                    {r.num}. {r.rule}
                  </div>
                  <div className="text-slate-600">{r.example}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
            <div>
              <h3 className="text-base font-bold text-slate-900">ឫសអក្សរចិនសំខាន់ៗ ១២ (Common Radicals / 部首)</h3>
              <p className="text-xs text-slate-500">ស្គាល់ឫសអក្សរជួយឱ្យអ្នកទាយន័យ និងចាំអក្សរចិនថ្មីលឿនជាងមុន ៣ ដង!</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {COMMON_RADICALS.map((rad) => (
                <div key={rad.radical} className="p-3 rounded-xl border border-slate-200 bg-white space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-extrabold text-red-600">{rad.radical}</span>
                    <span className="text-xs font-bold text-slate-800">{rad.name}</span>
                  </div>
                  <div className="text-[11px] text-slate-500">{rad.ex}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ===== 2. HSK 1-6 STRUCTURED LESSONS ===== */}
      {subTab === 'lessons' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 max-w-full">
              {[
                { id: 'ALL', label: `គ្រប់កម្រិត (${CHINESE_LESSONS.length})` },
                { id: 'HSK 1', label: 'HSK 1' },
                { id: 'HSK 2', label: 'HSK 2' },
                { id: 'HSK 3', label: 'HSK 3' },
                { id: 'HSK 4', label: 'HSK 4' },
                { id: 'HSK 5', label: 'HSK 5' },
                { id: 'HSK 6', label: 'HSK 6' }
              ].map((lv) => (
                <button
                  key={lv.id}
                  onClick={() => setLevelFilter(lv.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border whitespace-nowrap shrink-0 cursor-pointer ${
                    levelFilter === lv.id
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {lv.label}
                </button>
              ))}
            </div>
            <button
              onClick={() => onOpenPrintTemplate('zh-hsk-vocab')}
              className="px-3.5 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-bold flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" /> ព្រីនពាក្យ HSK 1–6 (A4)
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {visibleLessons.map((lesson) => {
              const done = completedLessons.includes(lesson.id);
              return (
                <div
                  key={lesson.id}
                  className={`bg-white rounded-2xl border p-5 shadow-xs hover:shadow-md transition flex flex-col justify-between ${
                    done ? 'border-emerald-200 bg-emerald-50/15' : 'border-slate-200/90 hover:border-red-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-lg bg-red-50 text-red-700 border border-red-200">
                        {lesson.level}
                      </span>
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
                    <div className="text-xs font-bold text-red-600 mt-0.5">{lesson.zhTitle}</div>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">{lesson.summary}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] text-slate-500">
                      {lesson.sentences.length} ប្រយោគសំឡេង • {lesson.vocab.length} ពាក្យគន្លឹះ
                    </span>
                    <button
                      onClick={() => {
                        setActiveLessonId(lesson.id);
                        setMiniAnswers({});
                      }}
                      className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                        done
                          ? 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                          : 'bg-red-600 hover:bg-red-700 text-white'
                      }`}
                    >
                      <Play className="w-3.5 h-3.5" /> {done ? 'រំឭកឡើងវិញ' : 'ចូលរៀនឥឡូវ'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ===== 3. EVERYDAY SPOKEN CHINESE PHRASES (60) ===== */}
      {subTab === 'phrases' && (
        <div className="space-y-5">
          {/* Today's 5 Chinese Phrases Challenge */}
          <div className="rounded-2xl bg-gradient-to-br from-red-600 via-rose-600 to-orange-600 p-5 text-white shadow-md space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-200" />
                <div>
                  <h3 className="text-sm sm:text-base font-extrabold">
                    គោលដៅហាត់និយាយ ៥ ឃ្លាចិនថ្ងៃនេះ (Today’s 5 Mandarin Phrases)
                  </h3>
                  <p className="text-[11px] text-rose-100">
                    ចុចស្តាប់ រួចនិយាយតាមឮៗ ៣ ដងក្នុង ១ ឃ្លា — ធីក «✓» ពេលចាំមាត់ (+5 XP)!
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setDailySeed((s) => s + 1)}
                  className="px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Shuffle className="w-3.5 h-3.5" /> ដូរ ៥ ឃ្លា
                </button>
                <button
                  onClick={() => onOpenPrintTemplate('zh-phrases')}
                  className="px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-900 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" /> Print A4
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-2.5">
              {daily5Zh.map((p, idx) => {
                const done = masteredCards.includes(p.id);
                return (
                  <div
                    key={p.id}
                    className={`rounded-xl p-3 border backdrop-blur flex flex-col justify-between gap-2 ${
                      done ? 'bg-emerald-500/30 border-emerald-200' : 'bg-white/10 border-white/20'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-mono-num font-bold text-rose-200">#{idx + 1}</span>
                        <button
                          onClick={() => speakChinese(p.hanzi, 0.9)}
                          className="p-1 rounded-lg bg-white/15 hover:bg-white/25 cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="text-sm font-extrabold leading-snug">{p.hanzi}</div>
                      <div className="text-[10px] font-mono-num text-amber-200 mt-0.5">{p.pinyin}</div>
                      <div className="text-[11px] text-rose-50 mt-1">{p.km}</div>
                    </div>
                    <button
                      onClick={() => {
                        onToggleFlashcardMastered(p.id);
                        if (!done) playChime('success');
                      }}
                      className={`w-full py-1 rounded-lg text-[10px] font-bold cursor-pointer ${
                        done ? 'bg-emerald-300 text-emerald-950' : 'bg-white text-red-700 hover:bg-rose-50'
                      }`}
                    >
                      {done ? '✓ ចាំមាត់ហើយ' : 'ចាំហើយ'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Search + Controls */}
          <div className="flex flex-col md:flex-row gap-2.5">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={phraseSearch}
                onChange={(e) => setPhraseSearch(e.target.value)}
                placeholder="ស្វែងរកឃ្លាចិន Pinyin ឬខ្មែរ (ឧ. កាហ្វេ, សុំទោស, 加油, duōshao)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs focus:outline-none focus:border-red-500"
              />
            </div>
            <button
              onClick={() => {
                setHideZhMode((h) => !h);
                setRevealedPhrases({});
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border flex items-center gap-1.5 cursor-pointer ${
                hideZhMode
                  ? 'bg-amber-500 text-white border-amber-500'
                  : 'bg-white text-slate-700 border-slate-200'
              }`}
            >
              {hideZhMode ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              {hideZhMode ? 'បង្ហាញអក្សរចិនវិញ' : 'លាក់អក្សរចិន (តេស្តនិយាយពីខ្មែរ)'}
            </button>
            <button
              onClick={() => setShowPinyin((v) => !v)}
              className="px-3.5 py-2 rounded-xl text-xs font-bold border bg-white text-slate-700 border-slate-200 cursor-pointer"
            >
              {showPinyin ? 'លាក់ Pinyin' : 'បង្ហាញ Pinyin'}
            </button>
          </div>

          {/* 6 Category Pills */}
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setPhraseCat('ALL')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                phraseCat === 'ALL' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200'
              }`}
            >
              គ្រប់ស្ថានភាព ({ZH_DAILY_PHRASES.length})
            </button>
            {ZH_PHRASE_CATEGORIES.map((c) => (
              <button
                key={c.id}
                onClick={() => setPhraseCat(c.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                  phraseCat === c.id
                    ? 'bg-red-600 text-white border-red-600'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          {speechErr && (
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
              {speechErr}
            </div>
          )}

          {/* Phrase Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredPhrases.map((p) => {
              const cat = ZH_PHRASE_CATEGORIES.find((c) => c.id === p.category) || ZH_PHRASE_CATEGORIES[0];
              const done = masteredCards.includes(p.id);
              const revealed = !hideZhMode || revealedPhrases[p.id];
              const micRes = speechRes[p.id];
              const isRec = recordingId === p.id;
              return (
                <div
                  key={p.id}
                  className={`bg-white rounded-2xl border p-4 shadow-xs flex flex-col justify-between gap-3 ${
                    done ? 'border-emerald-200 bg-emerald-50/20' : 'border-slate-200 hover:border-red-300'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span
                        className="text-[10px] font-bold px-2.5 py-0.5 rounded-full"
                        style={{ backgroundColor: cat.bg, color: cat.color }}
                      >
                        {cat.label}
                      </span>
                      <button
                        onClick={() => {
                          onToggleFlashcardMastered(p.id);
                          if (!done) playChime('success');
                        }}
                        className={`text-[11px] font-bold flex items-center gap-1 px-2 py-0.5 rounded-lg cursor-pointer ${
                          done ? 'text-emerald-700 bg-emerald-100/70' : 'text-slate-400 hover:text-emerald-700'
                        }`}
                      >
                        {done ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
                        {done ? '✓ ចាំហើយ' : 'ចាំហើយ (+5 XP)'}
                      </button>
                    </div>

                    {revealed ? (
                      <div>
                        <div className="text-lg font-extrabold text-slate-900 leading-snug">{p.hanzi}</div>
                        {showPinyin && (
                          <div className="text-xs font-mono-num font-bold text-red-600 mt-0.5">{p.pinyin}</div>
                        )}
                      </div>
                    ) : (
                      <button
                        onClick={() => {
                          setRevealedPhrases((m) => ({ ...m, [p.id]: true }));
                          speakChinese(p.hanzi, 0.9);
                        }}
                        className="w-full py-2.5 px-3 rounded-xl bg-amber-50 hover:bg-amber-100 border border-dashed border-amber-300 text-amber-900 text-xs font-bold text-left cursor-pointer"
                      >
                        🗣️ សាកនិយាយជាភាសាចិនសិន — រួចចុចមើល & ស្តាប់ចម្លើយ!
                      </button>
                    )}

                    <div className="text-sm font-bold text-slate-800">{p.km}</div>
                    <div className="text-[11px] text-slate-500">💡 {p.tip}</div>

                    <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/70 text-xs flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-bold text-slate-400">ឆ្លើយតប៖ </span>
                        {revealed ? (
                          <>
                            <span className="font-bold text-slate-800">{p.replyHanzi}</span>
                            {showPinyin && (
                              <span className="ml-1.5 font-mono-num text-[11px] text-red-600">
                                ({p.replyPinyin})
                              </span>
                            )}
                          </>
                        ) : (
                          '••••••'
                        )}
                      </div>
                      {revealed && (
                        <button
                          onClick={() => speakChineseDialogue(p.hanzi, p.replyHanzi, 0.9)}
                          className="text-[10px] font-bold text-red-600 hover:underline shrink-0 flex items-center gap-1 cursor-pointer"
                        >
                          <MessagesSquare className="w-3 h-3" /> ស្តាប់គូ
                        </button>
                      )}
                    </div>

                    {micRes && (
                      <div className="px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-900 flex justify-between">
                        <span>អ្នកនិយាយ៖ “{micRes.spoken}”</span>
                        <span className="font-mono-num font-bold">ត្រូវ {micRes.accuracy}%</span>
                      </div>
                    )}
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-1.5">
                    <div className="flex gap-1.5">
                      <button
                        onClick={() => speakChinese(p.hanzi, 0.92)}
                        className="px-2.5 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" /> ស្តាប់
                      </button>
                      <button
                        onClick={() => speakChinese(p.hanzi, 0.7)}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold cursor-pointer"
                      >
                        0.7x
                      </button>
                      <button
                        onClick={() => handleMicZh(p)}
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold flex items-center gap-1 border cursor-pointer ${
                          isRec
                            ? 'bg-rose-600 text-white border-rose-600 animate-pulse'
                            : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        }`}
                      >
                        {isRec ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                        {isRec ? 'កំពុងស្តាប់...' : 'និយាយ'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ===== 4A. CHINESE SRS FLASHCARDS ===== */}
      {subTab === 'srs' && (
        <div className="max-w-2xl mx-auto space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-1.5">
                <CalendarClock className="w-4 h-4 text-red-600" />
                Flashcards SRS ភាសាចិន (ថ្ងៃទី ១ → ៣ → ៧ → ២១)
              </h2>
              <p className="text-xs text-slate-500">
                ត្រូវរំឭកថ្ងៃនេះ៖ <strong className="text-red-600 font-mono-num">{dueZhCards.length}</strong> / {allZhCards.length} ពាក្យ
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setShowPinyin((v) => !v)}
                className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 cursor-pointer"
              >
                {showPinyin ? 'លាក់ Pinyin មុខបណ្ណ' : 'បង្ហាញ Pinyin'}
              </button>
              <button
                onClick={() => setShowAddZhWord((s) => !s)}
                className="px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> កត់ពាក្យចិនថ្មី
              </button>
            </div>
          </div>

          {showAddZhWord && (
            <form onSubmit={handleAddZhWord} className="bg-white rounded-2xl border border-red-200 p-4 shadow-xs space-y-2.5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input
                  type="text"
                  required
                  value={newHanzi}
                  onChange={(e) => setNewHanzi(e.target.value)}
                  placeholder="អក្សរចិន (ឧ. 坚持)"
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs"
                />
                <input
                  type="text"
                  required
                  value={newPinyin}
                  onChange={(e) => setNewPinyin(e.target.value)}
                  placeholder="Pinyin (ឧ. jiānchí)"
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs"
                />
                <input
                  type="text"
                  required
                  value={newKm}
                  onChange={(e) => setNewKm(e.target.value)}
                  placeholder="ន័យខ្មែរ (ឧ. តស៊ូជាប់លាប់)"
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddZhWord(false)}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 text-xs font-semibold cursor-pointer"
                >
                  បោះបង់
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold cursor-pointer"
                >
                  រក្សាទុកចូល SRS
                </button>
              </div>
            </form>
          )}

          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'due', label: `ត្រូវរំឭកថ្ងៃនេះ (${dueZhCards.length})` },
              { id: 'all', label: `ទាំងអស់ (${allZhCards.length})` },
              { id: 'strong', label: 'ចាំរឹងមាំ 7–21 ថ្ងៃ' }
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => {
                  setFcFilter(f.id);
                  setCardIdx(0);
                  setCardFlipped(false);
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                  fcFilter === f.id ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {!currentCard ? (
            <div className="bg-white rounded-2xl border border-emerald-200 p-10 text-center space-y-2">
              <Sparkles className="w-9 h-9 text-emerald-500 mx-auto" />
              <div className="font-bold text-slate-900">រំឭកពាក្យចិនថ្ងៃនេះរួចរាល់អស់ហើយ!</div>
              <button
                onClick={() => setFcFilter('all')}
                className="px-4 py-2 rounded-xl bg-red-600 text-white text-xs font-bold cursor-pointer"
              >
                មើលពាក្យទាំងអស់ឡើងវិញ
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div
                onClick={() => setCardFlipped((f) => !f)}
                className="bg-white rounded-3xl border-2 border-slate-200 hover:border-red-400 shadow-sm p-8 min-h-[260px] flex flex-col items-center justify-center text-center cursor-pointer transition select-none relative"
              >
                <span className="absolute top-4 left-5 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-red-50 text-red-700">
                  {currentCard.level}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakChinese(currentCard.hanzi, 0.88);
                  }}
                  className="absolute top-4 right-5 p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 cursor-pointer"
                >
                  <Volume2 className="w-5 h-5" />
                </button>

                {!cardFlipped ? (
                  <div className="space-y-2">
                    <div className="text-4xl font-extrabold text-slate-900">{currentCard.hanzi}</div>
                    {showPinyin && (
                      <div className="text-base font-mono-num font-bold text-red-600">{currentCard.pinyin}</div>
                    )}
                    <div className="pt-5 text-xs text-slate-400 flex items-center justify-center gap-1.5">
                      <RotateCw className="w-3.5 h-3.5" /> ចុចលើបណ្ណដើម្បីបើកមើល Pinyin & ន័យខ្មែរ
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    <div className="text-2xl font-extrabold text-slate-900">{currentCard.hanzi}</div>
                    <div className="text-base font-mono-num font-bold text-red-600">{currentCard.pinyin}</div>
                    <div className="text-xl font-extrabold text-blue-800">{currentCard.km}</div>
                    {currentCard.example && (
                      <div className="text-xs text-slate-600 pt-1">{currentCard.example}</div>
                    )}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <button
                  onClick={() => handleRateZhCard('hard')}
                  className="py-3 px-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 text-xs font-bold cursor-pointer"
                >
                  <div>ភ្លេច / ពិបាក</div>
                  <div className="text-[10px] font-normal mt-0.5">1 ថ្ងៃទៀត</div>
                </button>
                <button
                  onClick={() => handleRateZhCard('good')}
                  className="py-3 px-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-bold cursor-pointer"
                >
                  <div>ចាំមធ្យម (+5 XP)</div>
                  <div className="text-[10px] font-normal mt-0.5">3–7 ថ្ងៃទៀត</div>
                </button>
                <button
                  onClick={() => handleRateZhCard('easy')}
                  className="py-3 px-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                >
                  <div>✓ ចាំច្បាស់! (+10 XP)</div>
                  <div className="text-[10px] font-normal mt-0.5">7–21 ថ្ងៃទៀត</div>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ===== 4B. CHINESE SENTENCE BUILDER (HSK 1-6) ===== */}
      {subTab === 'builder' && activePuzzle && (
        <div className="max-w-3xl mx-auto space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1 max-w-full">
              {['ALL', 'HSK 1', 'HSK 2', 'HSK 3', 'HSK 4', 'HSK 5', 'HSK 6'].map((lv) => (
                <button
                  key={lv}
                  onClick={() => {
                    setPzLevel(lv);
                    setPzIdx(0);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border whitespace-nowrap shrink-0 cursor-pointer ${
                    pzLevel === lv ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200'
                  }`}
                >
                  {lv === 'ALL' ? `ទាំងអស់ (${ZH_SENTENCE_PUZZLES.length})` : lv}
                </button>
              ))}
            </div>
            <span className="text-xs font-mono-num text-slate-500">
              លំហាត់ទី {(pzIdx % pzPool.length) + 1}/{pzPool.length}
            </span>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
            <div className="p-4 rounded-xl bg-gradient-to-r from-red-700 to-rose-700 text-white">
              <div className="text-[11px] text-rose-200 font-semibold mb-1">
                ចូរតម្រៀបពាក្យចិនខាងក្រោមឱ្យត្រូវលំដាប់ ({activePuzzle.level})៖
              </div>
              <div className="text-lg font-bold">«{activePuzzle.khmer}»</div>
            </div>

            <div className="min-h-[68px] p-3.5 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 flex flex-wrap gap-2 items-center">
              {selectedChips.length === 0 ? (
                <span className="text-xs text-slate-400">ចុចលើប្លុកអក្សរចិនខាងក្រោមតាមលំដាប់...</span>
              ) : (
                selectedChips.map((chip) => (
                  <button
                    key={chip.id}
                    onClick={() => {
                      setSelectedChips((prev) => prev.filter((c) => c.id !== chip.id));
                      setPzStatus(null);
                    }}
                    className="px-3.5 py-2 rounded-xl bg-red-600 text-white text-base font-bold cursor-pointer"
                  >
                    {chip.word}
                  </button>
                ))
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {availablePzChips.map((chip) => (
                <button
                  key={chip.id}
                  onClick={() => {
                    setSelectedChips((prev) => [...prev, chip]);
                    setPzStatus(null);
                  }}
                  className="px-3.5 py-2 rounded-xl bg-white border-2 border-slate-200 hover:border-red-500 text-slate-900 text-base font-bold cursor-pointer"
                >
                  {chip.word}
                </button>
              ))}
            </div>

            {showPzHint && (
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 flex items-start gap-2">
                <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>{activePuzzle.hint}</span>
              </div>
            )}

            {pzStatus === 'correct' && (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-sm font-extrabold text-emerald-900">✓ ត្រឹមត្រូវ ១០០%! (+15 XP)</div>
                  <div className="text-base font-bold text-slate-900 mt-0.5">{activePuzzle.words.join('')}</div>
                  <div className="text-xs font-mono-num text-red-600">{activePuzzle.pinyin}</div>
                </div>
                <button
                  onClick={() => speakChinese(activePuzzle.words.join(''), 0.9)}
                  className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" /> ស្តាប់សំឡេង
                </button>
              </div>
            )}

            {pzStatus === 'wrong' && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-900">
                ✗ លំដាប់ពាក្យមិនទាន់ត្រូវទេ — គន្លឹះ៖ {activePuzzle.hint}
              </div>
            )}

            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
              <div className="flex gap-2">
                <button
                  onClick={() => setShowPzHint((h) => !h)}
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 cursor-pointer"
                >
                  {showPzHint ? 'លាក់គន្លឹះ' : 'មើលគន្លឹះ'}
                </button>
                <button
                  onClick={() => {
                    setSelectedChips([]);
                    setPzStatus(null);
                  }}
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> សាថ្មី
                </button>
              </div>

              {pzStatus === 'correct' ? (
                <button
                  onClick={() => setPzIdx((i) => (i + 1) % pzPool.length)}
                  className="px-5 py-2.5 rounded-xl bg-red-600 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  លំហាត់បន្ទាប់ <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={() => {
                    const built = selectedChips.map((c) => c.word).join('');
                    const target = activePuzzle.words.join('');
                    if (built === target) {
                      setPzStatus('correct');
                      onSolvePuzzle(activePuzzle.id);
                      playChime('success');
                      speakChinese(target, 0.9);
                    } else {
                      setPzStatus('wrong');
                    }
                  }}
                  disabled={availablePzChips.length > 0}
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white text-xs font-bold cursor-pointer"
                >
                  ពិនិត្យប្រយោគ
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
