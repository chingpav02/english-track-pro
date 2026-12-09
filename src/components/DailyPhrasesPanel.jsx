import React, { useState, useMemo } from 'react';
import {
  MessageCircle,
  Volume2,
  Mic,
  MicOff,
  CheckCircle2,
  Circle,
  Search,
  Eye,
  EyeOff,
  Printer,
  Plus,
  Sparkles,
  Shuffle,
  MessagesSquare
} from 'lucide-react';
import { PHRASE_CATEGORIES, DAILY_SPOKEN_PHRASES } from '../data/dailyPhrasesData';
import { speakEnglish, playChime } from '../utils/analytics';

export default function DailyPhrasesPanel({
  masteredCards,
  onToggleMastered,
  onAddCustomWord,
  onOpenPrintTemplate
}) {
  const [activeCat, setActiveCat] = useState('ALL');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'todo' | 'done'
  const [hideEnglish, setHideEnglish] = useState(false);
  const [revealedMap, setRevealedMap] = useState({});
  const [dailySeed, setDailySeed] = useState(() => new Date().getDate());
  const [recordingId, setRecordingId] = useState(null);
  const [speechScores, setSpeechScores] = useState({});
  const [speechErr, setSpeechErr] = useState('');
  const [savedToSrsMap, setSavedToSrsMap] = useState({});

  const masteredCount = useMemo(
    () => DAILY_SPOKEN_PHRASES.filter((p) => masteredCards.includes(p.id)).length,
    [masteredCards]
  );
  const masteredPct = Math.round((masteredCount / DAILY_SPOKEN_PHRASES.length) * 100);

  // Pick 5 focused phrases for Today's Daily 5 Challenge
  const daily5 = useMemo(() => {
    const unmastered = DAILY_SPOKEN_PHRASES.filter((p) => !masteredCards.includes(p.id));
    const source = unmastered.length >= 5 ? unmastered : DAILY_SPOKEN_PHRASES;
    const startIdx = (dailySeed * 5) % Math.max(1, source.length);
    const picked = [];
    for (let i = 0; i < Math.min(5, source.length); i++) {
      picked.push(source[(startIdx + i) % source.length]);
    }
    return picked;
  }, [masteredCards, dailySeed]);

  const daily5DoneCount = daily5.filter((p) => masteredCards.includes(p.id)).length;

  const filteredPhrases = useMemo(() => {
    const q = search.trim().toLowerCase();
    return DAILY_SPOKEN_PHRASES.filter((p) => {
      if (activeCat !== 'ALL' && p.category !== activeCat) return false;
      const done = masteredCards.includes(p.id);
      if (statusFilter === 'todo' && done) return false;
      if (statusFilter === 'done' && !done) return false;
      if (!q) return true;
      return (
        p.en.toLowerCase().includes(q) ||
        p.km.toLowerCase().includes(q) ||
        p.tip.toLowerCase().includes(q) ||
        p.reply.toLowerCase().includes(q)
      );
    });
  }, [activeCat, search, statusFilter, masteredCards]);

  const speakDialogue = (phrase) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u1 = new SpeechSynthesisUtterance(phrase.en);
    u1.lang = 'en-US';
    u1.rate = 0.92;
    const u2 = new SpeechSynthesisUtterance(phrase.reply);
    u2.lang = 'en-US';
    u2.rate = 0.92;
    u2.pitch = 1.1;
    window.speechSynthesis.speak(u1);
    window.speechSynthesis.speak(u2);
  };

  const handleMicPractice = (phrase) => {
    setSpeechErr('');
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      setSpeechErr('Browser នេះមិនគាំទ្រការស្គាល់សំឡេងមីក្រូហ្វូនទេ (គាំទ្រល្អលើ Chrome/Edge) — អ្នកអាចស្តាប់ ហើយនិយាយតាមដោយខ្លួនឯងបាន!');
      return;
    }
    try {
      const rec = new SpeechRec();
      rec.lang = 'en-US';
      rec.interimResults = false;
      setRecordingId(phrase.id);

      rec.onresult = (event) => {
        const spoken = event.results[0][0].transcript;
        const clean = (s) =>
          s
            .toLowerCase()
            .replace(/[^a-z0-9'\s]/g, '')
            .split(/\s+/)
            .filter(Boolean);
        const exp = clean(phrase.en);
        const spk = clean(spoken);
        let hits = 0;
        exp.forEach((w) => {
          if (spk.includes(w)) hits++;
        });
        const accuracy = Math.round((hits / Math.max(1, exp.length)) * 100);
        setSpeechScores((prev) => ({ ...prev, [phrase.id]: { spoken, accuracy } }));
        setRecordingId(null);
        if (accuracy >= 70) {
          playChime('success');
          if (!masteredCards.includes(phrase.id)) onToggleMastered(phrase.id);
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

  const handleSaveToSrs = (phrase) => {
    onAddCustomWord(
      {
        id: `dpw-${phrase.id}`,
        en: phrase.en,
        pronunciation: 'ឃ្លានិយាយប្រចាំថ្ងៃ',
        km: phrase.km,
        example: `Reply: ${phrase.reply}`
      },
      true
    );
    setSavedToSrsMap((prev) => ({ ...prev, [phrase.id]: true }));
    playChime('success');
  };

  const getCatMeta = (catId) =>
    PHRASE_CATEGORIES.find((c) => c.id === catId) || PHRASE_CATEGORIES[0];

  return (
    <div className="space-y-5">
      {/* Header + Progress + Print CTA */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <MessageCircle className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">
              ឃ្លានិយាយអង់គ្លេសប្រចាំថ្ងៃ ({DAILY_SPOKEN_PHRASES.length} ឃ្លាពេញនិយម • ៨ ស្ថានភាពពិត)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              រៀនត្រឹម <strong>៥ ឃ្លា/ថ្ងៃ</strong> ដោយអានឮៗតាមសំឡេង — ក្នុង ៣ សប្ដាហ៍អ្នកនឹងនិយាយអង់គ្លេសប្រចាំថ្ងៃបានរលូន!
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5">
            <span className="text-xs font-semibold text-slate-600">ចាំហើយ៖</span>
            <div className="w-20 h-2 rounded-full bg-slate-200 overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${masteredPct}%` }} />
            </div>
            <span className="text-xs font-mono-num font-bold text-emerald-700">
              {masteredCount}/{DAILY_SPOKEN_PHRASES.length}
            </span>
          </div>

          <button
            onClick={() => onOpenPrintTemplate('sys-phrases')}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-4 h-4" /> ព្រីនឃ្លានិយាយប្រចាំថ្ងៃ (A4)
          </button>
        </div>
      </div>

      {/* TODAY'S 5 PHRASES CHALLENGE BANNER */}
      <div className="rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700 p-5 text-white shadow-md space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-300" />
            <div>
              <h3 className="text-sm sm:text-base font-extrabold">
                គោលដៅហាត់និយាយ ៥ ឃ្លាថ្ងៃនេះ (Today’s 5 Spoken Phrases — {daily5DoneCount}/5)
              </h3>
              <p className="text-[11px] text-blue-100">
                ចុចស្តាប់ រួចនិយាយឮៗតាម ៣ ដងក្នុង ១ ឃ្លា — ធីក «✓» ពេលអ្នកនិយាយចាំមាត់ (+5 XP ក្នុង ១ ឃ្លា)!
              </p>
            </div>
          </div>
          <button
            onClick={() => setDailySeed((s) => s + 1)}
            className="px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" /> ដូរ ៥ ឃ្លាផ្សេង
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-2.5">
          {daily5.map((p, idx) => {
            const done = masteredCards.includes(p.id);
            return (
              <div
                key={p.id}
                className={`rounded-xl p-3 border backdrop-blur transition flex flex-col justify-between gap-2 ${
                  done
                    ? 'bg-emerald-500/25 border-emerald-300/60'
                    : 'bg-white/10 border-white/20 hover:bg-white/15'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-mono-num font-bold text-blue-200">#{idx + 1}</span>
                    <button
                      onClick={() => speakEnglish(p.en, 0.9)}
                      className="p-1 rounded-lg bg-white/15 hover:bg-white/25 cursor-pointer"
                      title="ស្តាប់សំឡេង"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="text-xs font-extrabold leading-snug">{p.en}</div>
                  <div className="text-[11px] text-blue-100 mt-1">{p.km}</div>
                </div>
                <button
                  onClick={() => {
                    onToggleMastered(p.id);
                    if (!done) playChime('success');
                  }}
                  className={`w-full py-1 rounded-lg text-[10px] font-bold transition cursor-pointer ${
                    done
                      ? 'bg-emerald-400 text-emerald-950'
                      : 'bg-white text-blue-700 hover:bg-blue-50'
                  }`}
                >
                  {done ? '✓ ចាំមាត់ហើយ!' : 'ធីកថា ចាំហើយ'}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Controls: Search, Oral Recall Toggle, Status Filter */}
      <div className="flex flex-col lg:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ស្វែងរកឃ្លាអង់គ្លេស ឬខ្មែរ (ឧ. កាហ្វេ, សុំទោស, ការងារ, deadline, late)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => {
              setHideEnglish((h) => !h);
              setRevealedMap({});
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border flex items-center gap-1.5 cursor-pointer ${
              hideEnglish
                ? 'bg-amber-500 text-white border-amber-500'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {hideEnglish ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            {hideEnglish ? 'បង្ហាញអង់គ្លេសវិញ' : 'លាក់អង់គ្លេស (តេស្តនិយាយពីខ្មែរ)'}
          </button>

          <div className="flex p-1 bg-white border border-slate-200 rounded-xl">
            {[
              { id: 'all', label: 'ទាំងអស់' },
              { id: 'todo', label: 'មិនទាន់ចាំ' },
              { id: 'done', label: 'ចាំហើយ' }
            ].map((s) => (
              <button
                key={s.id}
                onClick={() => setStatusFilter(s.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                  statusFilter === s.id ? 'bg-slate-900 text-white' : 'text-slate-600'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 8 Category Filter Pills */}
      <div className="flex flex-wrap gap-1.5">
        <button
          onClick={() => setActiveCat('ALL')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
            activeCat === 'ALL'
              ? 'bg-slate-900 text-white border-slate-900'
              : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
          }`}
        >
          គ្រប់ស្ថានភាព ({DAILY_SPOKEN_PHRASES.length})
        </button>
        {PHRASE_CATEGORIES.map((cat) => {
          const count = DAILY_SPOKEN_PHRASES.filter((p) => p.category === cat.id).length;
          const active = activeCat === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCat(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                active
                  ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {cat.label} ({count})
            </button>
          );
        })}
      </div>

      {speechErr && (
        <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
          {speechErr}
        </div>
      )}

      {/* Phrases Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {filteredPhrases.map((phrase) => {
          const catMeta = getCatMeta(phrase.category);
          const done = masteredCards.includes(phrase.id);
          const revealed = !hideEnglish || revealedMap[phrase.id];
          const micRes = speechScores[phrase.id];
          const isRec = recordingId === phrase.id;
          const savedSrs = savedToSrsMap[phrase.id];

          return (
            <div
              key={phrase.id}
              className={`bg-white rounded-2xl border p-4 shadow-xs transition flex flex-col justify-between gap-3 ${
                done ? 'border-emerald-200 bg-emerald-50/20' : 'border-slate-200/90 hover:border-blue-300'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="text-[10px] font-bold px-2.5 py-0.5 rounded-full"
                    style={{ backgroundColor: catMeta.bg, color: catMeta.color }}
                  >
                    {catMeta.label}
                  </span>

                  <button
                    onClick={() => {
                      onToggleMastered(phrase.id);
                      if (!done) playChime('success');
                    }}
                    className={`text-[11px] font-bold flex items-center gap-1 px-2 py-0.5 rounded-lg transition cursor-pointer ${
                      done
                        ? 'text-emerald-700 bg-emerald-100/70'
                        : 'text-slate-400 hover:text-emerald-700 hover:bg-emerald-50'
                    }`}
                  >
                    {done ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
                    {done ? 'ចាំមាត់ហើយ' : 'ធីកចាំ (+5 XP)'}
                  </button>
                </div>

                {/* English Phrase (or Hidden Oral Recall prompt) */}
                {revealed ? (
                  <div className="text-base font-extrabold text-slate-900 leading-snug">
                    {phrase.en}
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setRevealedMap((m) => ({ ...m, [phrase.id]: true }));
                      speakEnglish(phrase.en, 0.92);
                    }}
                    className="w-full py-2.5 px-3 rounded-xl bg-amber-50 hover:bg-amber-100 border border-dashed border-amber-300 text-amber-900 text-xs font-bold text-left cursor-pointer"
                  >
                    🗣️ សាកនិយាយជាអង់គ្លេសសិន — រួចចុចទីនេះដើម្បីមើល & ស្តាប់ចម្លើយ!
                  </button>
                )}

                <div className="text-sm font-bold text-blue-800">{phrase.km}</div>
                <div className="text-[11px] text-slate-500">💡 {phrase.tip}</div>

                {/* Dialogue Reply Box */}
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/70 text-xs flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase text-slate-400">
                      ឆ្លើយតបធម្មជាតិ (Reply):{' '}
                    </span>
                    <span className="text-slate-700 font-medium italic">
                      {revealed ? `“${phrase.reply}”` : '••••••'}
                    </span>
                  </div>
                  {revealed && (
                    <button
                      onClick={() => speakDialogue(phrase)}
                      className="text-[10px] font-bold text-blue-600 hover:underline shrink-0 flex items-center gap-1 cursor-pointer"
                      title="ស្តាប់សន្ទនាទាំង ២ ជួរ"
                    >
                      <MessagesSquare className="w-3 h-3" /> ស្តាប់គូ
                    </button>
                  )}
                </div>

                {micRes && (
                  <div
                    className={`px-3 py-2 rounded-xl text-[11px] border flex items-center justify-between gap-2 ${
                      micRes.accuracy >= 70
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                        : 'bg-amber-50 border-amber-200 text-amber-900'
                    }`}
                  >
                    <span className="truncate">អ្នកនិយាយ៖ “{micRes.spoken}”</span>
                    <span className="font-mono-num font-extrabold shrink-0">ត្រូវ {micRes.accuracy}%</span>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-1.5">
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => speakEnglish(phrase.en, 0.94)}
                    className="px-2.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" /> ស្តាប់
                  </button>
                  <button
                    onClick={() => speakEnglish(phrase.en, 0.72)}
                    className="px-2 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold cursor-pointer"
                  >
                    0.7x
                  </button>
                  <button
                    onClick={() => handleMicPractice(phrase)}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold flex items-center gap-1 border cursor-pointer ${
                      isRec
                        ? 'bg-rose-600 text-white border-rose-600 animate-pulse'
                        : 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                    }`}
                  >
                    {isRec ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                    {isRec ? 'កំពុងស្តាប់...' : 'និយាយ'}
                  </button>
                </div>

                <button
                  onClick={() => handleSaveToSrs(phrase)}
                  disabled={savedSrs}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold flex items-center gap-1 border cursor-pointer ${
                    savedSrs
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {savedSrs ? '✓ ក្នុង SRS/Print' : <><Plus className="w-3 h-3" /> SRS & Print</>}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
