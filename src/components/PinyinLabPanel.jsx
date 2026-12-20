import React, { useState, useMemo } from 'react';
import {
  Volume2,
  CheckCircle2,
  XCircle,
  RotateCw,
  Sparkles,
  BookOpen,
  Ear,
  Layers,
  AlertCircle
} from 'lucide-react';
import { CHINESE_TONES } from '../data/chineseCoreData';
import {
  PINYIN_ALL_FINALS,
  WHOLE_SYLLABLES,
  PINYIN_MINIMAL_PAIRS,
  TONE_SANDHI_RULES,
  TONE_PAIR_MATRIX,
  PINYIN_SPELLING_RULES,
  BLENDER_INITIALS,
  BLENDER_FINALS,
  BLENDER_EXAMPLES,
  TONE_QUIZ_POOL
} from '../data/pinyinMasterData';
import { speakChinese, playChime } from '../utils/analytics';

// Clean visual SVG Pitch Contour for Mandarin Tones (1–4 + neutral)
function ToneCurveSVG({ toneId, color = '#DC2626' }) {
  const paths = {
    'tone-1': 'M 14 22 L 106 22',
    'tone-2': 'M 14 50 L 106 18',
    'tone-3': 'M 14 52 Q 52 72 106 30',
    'tone-4': 'M 14 18 L 106 66',
    'tone-0': 'M 38 44 L 62 44'
  };
  const d = paths[toneId] || paths['tone-1'];

  return (
    <svg viewBox="0 0 120 78" className="w-full h-16 select-none" aria-hidden="true">
      {[20, 35, 50, 65].map((y) => (
        <line
          key={y}
          x1="10"
          y1={y}
          x2="110"
          y2={y}
          stroke="#E2E8F0"
          strokeDasharray="3 3"
          strokeWidth="1"
        />
      ))}
      <text x="2" y="23" className="fill-slate-400 text-[8px] font-mono-num">5</text>
      <text x="2" y="53" className="fill-slate-400 text-[8px] font-mono-num">3</text>
      <text x="2" y="68" className="fill-slate-400 text-[8px] font-mono-num">1</text>
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={toneId === 'tone-0' ? '4.5' : '4'}
        strokeLinecap="round"
        strokeDasharray={toneId === 'tone-0' ? '2 6' : undefined}
      />
    </svg>
  );
}

// 1. Enhanced Four Tones + Visual Pitch Curves + Tone Sandhi + 16 Tone Pairs
export function TonesMasterPanel() {
  return (
    <div className="space-y-5">
      {/* Intro Hero */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-extrabold text-slate-900">
            សូរសំឡេងទាំង ៤ + សំឡេងស្រាល + ក្រាហ្វកម្ពស់សំឡេង (声调)
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            មើលខ្សែក្រាហ្វពី ១ (ទាប) ដល់ ៥ (ខ្ពស់) ដើម្បីបញ្ចេញសំឡេងចិនបានច្បាស់ដូចជនជាតិដើម!
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => speakChinese('妈，麻，马，骂', 0.68)}
            className="px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Volume2 className="w-4 h-4" /> ស្តាប់យឺត (mā má mǎ mà)
          </button>
          <button
            onClick={() => speakChinese('妈，麻，马，骂', 0.96)}
            className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Volume2 className="w-4 h-4" /> ល្បឿនធម្មតា
          </button>
        </div>
      </div>

      {/* 5 Tone Cards with Visual Pitch Curves */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {CHINESE_TONES.map((t) => (
          <div
            key={t.id}
            className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs flex flex-col justify-between space-y-3"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span
                  className="text-xs font-extrabold px-2.5 py-0.5 rounded-full"
                  style={{ backgroundColor: t.bg, color: t.color }}
                >
                  {t.num}
                </span>
                <span className="text-[11px] font-bold text-slate-500">{t.contour}</span>
              </div>

              <div className="rounded-xl border border-slate-100 bg-slate-50/70 px-3 pt-2 pb-1">
                <ToneCurveSVG toneId={t.id} color={t.color} />
              </div>

              <div className="p-2.5 rounded-xl bg-slate-900 text-amber-300 font-mono-num text-center font-bold text-sm">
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
              <div className="flex gap-1.5">
                <button
                  onClick={() => speakChinese(t.sampleHanzi, 0.65)}
                  className="px-2.5 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 text-[11px] font-bold hover:bg-slate-100 cursor-pointer"
                  title="ស្តាប់យឺត"
                >
                  0.65x
                </button>
                <button
                  onClick={() => speakChinese(t.sampleHanzi, 0.9)}
                  className="p-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white cursor-pointer"
                  title="ស្តាប់សំឡេង"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tone Sandhi Rules (Crucial for real speaking!) */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex items-start gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <AlertCircle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-slate-900">
              ច្បាប់ប្ដូរសំឡេងពេលនិយាយជាប់គ្នា (Tone Sandhi / 变调)
            </h3>
            <p className="text-xs text-slate-500">
              ហេតុអ្វីគេសរសេរ nǐ hǎo តែអាន ní hǎo? ច្បាប់ ៤ នេះជួយឱ្យអ្នកអានច្បាស់ដូចជនជាតិចិនពិត!
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {TONE_SANDHI_RULES.map((rule) => (
            <div key={rule.id} className="rounded-2xl border border-slate-200 p-4 space-y-3">
              <div>
                <span
                  className="text-[10px] font-extrabold px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: rule.bg, color: rule.color }}
                >
                  {rule.badge}
                </span>
                <h4 className="text-sm font-extrabold text-slate-900 mt-1.5">{rule.title}</h4>
                <p className="text-xs text-slate-600 mt-0.5">{rule.rule}</p>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {rule.examples.map((ex, i) => (
                  <button
                    key={i}
                    onClick={() => speakChinese(ex.hanzi, 0.8)}
                    className="text-left p-2.5 rounded-xl bg-slate-50 hover:bg-red-50 border border-slate-200/80 hover:border-red-300 transition cursor-pointer group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-base font-extrabold text-slate-900">{ex.hanzi}</span>
                      <Volume2 className="w-3.5 h-3.5 text-slate-400 group-hover:text-red-600" />
                    </div>
                    <div className="text-[11px] font-mono-num text-slate-400 line-through">{ex.written}</div>
                    <div className="text-[11px] font-mono-num font-extrabold text-red-600">→ {ex.spoken}</div>
                    <div className="text-[10px] text-slate-600 mt-0.5">{ex.km}</div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 16 Tone-Pair Practice Matrix */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-3">
        <div>
          <h3 className="text-base font-extrabold text-slate-900">
            តារាងហាត់គូសំឡេងទាំង ១៦ (All 4×4 Tone Pairs)
          </h3>
          <p className="text-xs text-slate-500">
            ចុចលើពាក្យនីមួយៗដើម្បីស្តាប់ចង្វាក់សំឡេង ២ ព្យាង្គជាប់គ្នា (ឧ. 1+2, 2+3, 3+3, 4+4)
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {TONE_PAIR_MATRIX.map((item) => (
            <button
              key={item.pair}
              onClick={() => speakChinese(item.hanzi, 0.8)}
              className="text-left p-3 rounded-xl bg-slate-50 hover:bg-red-50 border border-slate-200/80 hover:border-red-300 transition cursor-pointer group"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold font-mono-num px-2 py-0.5 rounded-full bg-white border border-slate-200 text-red-700">
                  {item.pair}
                </span>
                <Volume2 className="w-3.5 h-3.5 text-slate-400 group-hover:text-red-600" />
              </div>
              <div className="text-lg font-extrabold text-slate-900 mt-1.5">{item.hanzi}</div>
              <div className="text-xs font-mono-num font-bold text-red-600">{item.pinyin}</div>
              <div className="text-[11px] text-slate-600">{item.km}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// 2. All 36 Complete Finals + Minimal Pairs
export function AllFinalsPanel() {
  const finalsByGroup = useMemo(() => {
    const map = {};
    PINYIN_ALL_FINALS.forEach((f) => {
      if (!map[f.group]) map[f.group] = [];
      map[f.group].push(f);
    });
    return Object.entries(map);
  }, []);

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs">
        <h2 className="text-base font-extrabold text-slate-900">
          ស្រៈភីនអ៊ីនពេញលេញទាំង {PINYIN_ALL_FINALS.length} តួ (Complete Finals / 韵母)
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          រួមមានស្រៈទោល ៦, ស្រៈផ្សំ ១៤, ស្រៈច្រមុះមុខ (-n) ៨ និងស្រៈច្រមុះក្រោយ (-ng) ៨ — ចុចស្តាប់សំឡេង & មើលរបៀបដាក់មាត់!
        </p>
      </div>

      {finalsByGroup.map(([groupName, items]) => (
        <div key={groupName} className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-red-700">{groupName}</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {items.map((item) => (
              <button
                key={item.sym}
                onClick={() => speakChinese(item.hanzi, 0.8)}
                className="text-left p-3.5 rounded-xl border border-slate-200 hover:border-red-400 hover:bg-red-50/40 transition cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-extrabold font-mono-num text-red-600">{item.sym}</span>
                    <Volume2 className="w-4 h-4 text-slate-400 group-hover:text-red-600" />
                  </div>
                  <div className="text-xs font-bold text-slate-800 mt-1">{item.kmSound}</div>
                  <div className="text-[10px] text-slate-500 mt-1 leading-snug">{item.mouthTip}</div>
                </div>
                <div className="mt-2 pt-1.5 border-t border-slate-100 text-xs">
                  <span className="font-bold text-slate-900">{item.hanzi}</span>{' '}
                  <span className="font-mono-num font-bold text-red-600">({item.pinyin})</span>
                  <div className="text-[10px] text-slate-500">{item.km}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// 3. Whole-Syllable Readings (16) + Spelling & Tone-Mark Rules + Minimal Pair Comparisons
export function WholeSyllablesAndRulesPanel() {
  const wholeGroups = useMemo(() => {
    const map = {};
    WHOLE_SYLLABLES.forEach((w) => {
      if (!map[w.group]) map[w.group] = [];
      map[w.group].push(w);
    });
    return Object.entries(map);
  }, []);

  return (
    <div className="space-y-5">
      {/* 16 Whole-Syllable Readings */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4">
        <div>
          <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
            <Layers className="w-5 h-5 text-red-600" />
            ព្យាង្គអានរួមទាំង ១៦ (整体认读音节)
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            ព្យាង្គទាំង ១៦ នេះ <strong>កុំបំបែកផ្សំ</strong> — ត្រូវទន្ទេញអានផ្ទាល់ជាសំឡេងតែមួយ! ចុចលើប្រអប់នីមួយៗដើម្បីស្តាប់សំឡេង។
          </p>
        </div>

        <div className="space-y-4">
          {wholeGroups.map(([grp, list]) => (
            <div key={grp} className="space-y-2">
              <h3 className="text-xs font-extrabold text-red-700">{grp}</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {list.map((w) => (
                  <button
                    key={w.syl}
                    onClick={() => speakChinese(w.hanzi, 0.78)}
                    className="text-left p-3 rounded-xl bg-slate-50 hover:bg-red-50 border border-slate-200 hover:border-red-300 transition cursor-pointer group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-extrabold font-mono-num text-red-600">{w.syl}</span>
                      <Volume2 className="w-3.5 h-3.5 text-slate-400 group-hover:text-red-600" />
                    </div>
                    <div className="mt-1 flex items-baseline gap-1.5">
                      <span className="text-base font-extrabold text-slate-900">{w.hanzi}</span>
                      <span className="text-xs font-mono-num font-bold text-slate-600">{w.pinyin}</span>
                      <span className="text-[10px] text-slate-500">({w.km})</span>
                    </div>
                    <div className="text-[10px] text-slate-500 mt-1">{w.tip}</div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4 Crucial Spelling & Tone-Mark Rules */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-3">
        <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-blue-600" />
          ក្បួនសរសេរ & ដាក់សញ្ញាសំឡេង Pinyin ទាំង ៤ (ត្រូវចាំ!)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {PINYIN_SPELLING_RULES.map((sr) => (
            <div key={sr.id} className="rounded-2xl border border-slate-200 p-4 space-y-2.5">
              <h4 className="text-sm font-extrabold text-slate-900">{sr.title}</h4>
              <div className="p-2.5 rounded-xl bg-slate-900 text-amber-300 font-mono-num text-xs font-bold">
                {sr.formula}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{sr.descKm}</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {sr.examples.map((ex, i) => (
                  <span
                    key={i}
                    className="text-[11px] font-mono-num font-bold px-2.5 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200"
                  >
                    {ex}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Minimal Pairs Side-by-Side Ear Comparison */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4">
        <div>
          <h3 className="text-base font-extrabold text-slate-900">
            ប្រៀបធៀបសំឡេងងាយច្រឡំ (Minimal Pairs Listen & Compare)
          </h3>
          <p className="text-xs text-slate-500">
            ចុចស្តាប់ពាក្យ A និង B បន្តគ្នា ដើម្បីឱ្យត្រចៀកចាប់បានភាពខុសគ្នាច្បាស់!
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {PINYIN_MINIMAL_PAIRS.map((grp) => (
            <div key={grp.id} className="rounded-2xl border border-slate-200 p-4 space-y-2.5">
              <div>
                <h4 className="text-sm font-extrabold text-slate-900">{grp.title}</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">{grp.tip}</p>
              </div>
              <div className="space-y-2">
                {grp.pairs.map((pair, idx) => (
                  <div key={idx} className="grid grid-cols-2 gap-2">
                    {[pair.a, pair.b].map((side, sIdx) => (
                      <button
                        key={sIdx}
                        onClick={() => speakChinese(side.hanzi, 0.78)}
                        className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-red-50 border border-slate-200 hover:border-red-300 transition cursor-pointer group"
                      >
                        <div className="text-left">
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-base font-extrabold text-slate-900">{side.hanzi}</span>
                            <span className="text-xs font-mono-num font-bold text-red-600">{side.pinyin}</span>
                          </div>
                          <div className="text-[10px] text-slate-500">{side.km}</div>
                        </div>
                        <Volume2 className="w-3.5 h-3.5 text-slate-400 group-hover:text-red-600 shrink-0" />
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// 4. Interactive Syllable Blender + Ear-Training 4-Tone Quiz
export function PinyinBlenderAndQuizPanel() {
  // Interactive Blender
  const [init, setInit] = useState('b');
  const [fin, setFin] = useState('a');

  const isJqx = ['j', 'q', 'x'].includes(init);
  const key = `${init}${fin === 'ü' && isJqx ? 'u' : fin}`;
  const combo = BLENDER_EXAMPLES[key] || null;

  // Compatible finals for the selected initial (hide plain 'u' for j/q/x to teach the ü rule!)
  const compatibleFinals = useMemo(() => {
    const jqx = ['j', 'q', 'x'].includes(init);
    return BLENDER_FINALS.filter((f) => {
      if (jqx && f === 'u') return false;
      const k = `${init}${f === 'ü' && jqx ? 'u' : f}`;
      return Boolean(BLENDER_EXAMPLES[k]);
    });
  }, [init]);

  const handleSelectInit = (i) => {
    const jqx = ['j', 'q', 'x'].includes(i);
    let targetFin = jqx && fin === 'u' ? 'ü' : fin;
    const nextKey = `${i}${targetFin === 'ü' && jqx ? 'u' : targetFin}`;
    if (!BLENDER_EXAMPLES[nextKey]) {
      const firstValid = BLENDER_FINALS.find((f) => {
        if (jqx && f === 'u') return false;
        const k = `${i}${f === 'ü' && jqx ? 'u' : f}`;
        return Boolean(BLENDER_EXAMPLES[k]);
      });
      if (firstValid) targetFin = firstValid;
    }
    setInit(i);
    setFin(targetFin);
  };

  // Ear Training Tone Quiz
  const [qIdx, setQIdx] = useState(() => Math.floor(Math.random() * TONE_QUIZ_POOL.length));
  const [pickedTone, setPickedTone] = useState(null);
  const [quizScore, setQuizScore] = useState({ right: 0, total: 0, streak: 0 });
  const currentQ = TONE_QUIZ_POOL[qIdx];

  const handleGuessTone = (tone) => {
    if (pickedTone !== null) return;
    setPickedTone(tone);
    const isRight = tone === currentQ.tone;
    setQuizScore((prev) => ({
      right: prev.right + (isRight ? 1 : 0),
      total: prev.total + 1,
      streak: isRight ? prev.streak + 1 : 0
    }));
    if (isRight) playChime('success');
  };

  const handleNextQ = () => {
    let next = Math.floor(Math.random() * TONE_QUIZ_POOL.length);
    if (next === qIdx) next = (qIdx + 1) % TONE_QUIZ_POOL.length;
    setQIdx(next);
    setPickedTone(null);
    const nextItem = TONE_QUIZ_POOL[next];
    speakChinese(nextItem.hanzi, 0.8);
  };

  return (
    <div className="space-y-5">
      {/* Interactive Syllable Blender */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-red-600" />
              ម៉ាស៊ីនផ្សំភីនអ៊ីនអន្តរកម្ម (Interactive Syllable Blender)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              ជ្រើសព្យញ្ជនៈ + ស្រៈ រួចចុចស្តាប់ទាំង ៤ សំឡេង (1st → 4th Tone) ដោយផ្ទាល់!
            </p>
          </div>
          <span className="text-xs font-extrabold font-mono-num px-3 py-1 rounded-full bg-red-50 text-red-700 border border-red-200">
            {init} + {fin} → {key} {isJqx && fin === 'ü' ? '(លុបចុច ២!)' : ''}
          </span>
        </div>

        {/* Initial Picker */}
        <div className="space-y-1.5">
          <div className="text-[11px] font-bold text-slate-500">១. ជ្រើសព្យញ្ជនៈដើម (Initial / 声母)៖</div>
          <div className="flex flex-wrap gap-1.5">
            {BLENDER_INITIALS.map((i) => (
              <button
                key={i}
                onClick={() => handleSelectInit(i)}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold font-mono-num border transition cursor-pointer ${
                  init === i
                    ? 'bg-red-600 text-white border-red-600 shadow-xs'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-red-50'
                }`}
              >
                {i}
              </button>
            ))}
          </div>
        </div>

        {/* Final Picker */}
        <div className="space-y-1.5">
          <div className="text-[11px] font-bold text-slate-500">២. ជ្រើសស្រៈដែលផ្សំបានជាមួយ «{init}»៖</div>
          <div className="flex flex-wrap gap-1.5">
            {compatibleFinals.map((f) => (
              <button
                key={f}
                onClick={() => setFin(f)}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold font-mono-num border transition cursor-pointer ${
                  fin === f
                    ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* 4 Tone Output Cards */}
        {combo && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
            {[0, 1, 2, 3].map((tIdx) => {
              const entry = combo[tIdx];
              const toneColors = ['#2563EB', '#059669', '#D97706', '#DC2626'];
              const toneLabels = ['សំឡេងទី ១ (ā)', 'សំឡេងទី ២ (á)', 'សំឡេងទី ៣ (ǎ)', 'សំឡេងទី ៤ (à)'];
              if (!entry) {
                return (
                  <div
                    key={tIdx}
                    className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 p-4 flex flex-col items-center justify-center text-center text-[11px] text-slate-400"
                  >
                    <span className="font-bold">{toneLabels[tIdx]}</span>
                    <span className="mt-1">មិនសូវប្រើ</span>
                  </div>
                );
              }
              const [hz, py, km] = entry;
              return (
                <button
                  key={tIdx}
                  onClick={() => speakChinese(hz, 0.78)}
                  className="rounded-2xl border border-slate-200 bg-white hover:border-red-400 hover:bg-red-50/30 p-4 text-center transition active:scale-[0.98] cursor-pointer group space-y-1"
                >
                  <div className="text-[10px] font-extrabold" style={{ color: toneColors[tIdx] }}>
                    {toneLabels[tIdx]}
                  </div>
                  <div className="text-3xl font-extrabold text-slate-900">{hz}</div>
                  <div className="text-base font-mono-num font-extrabold text-red-600">{py}</div>
                  <div className="text-[11px] text-slate-600 font-semibold">{km}</div>
                  <div className="pt-1 flex justify-center">
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 group-hover:bg-red-600 group-hover:text-white text-slate-600 transition">
                      <Volume2 className="w-3 h-3" /> ស្តាប់
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Ear-Training 4-Tone Listening Quiz */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <Ear className="w-5 h-5 text-indigo-600" />
              តេស្តហ្វឹកត្រចៀកស្តាប់សំឡេងទាំង ៤ (4-Tone Ear Quiz)
            </h3>
            <p className="text-xs text-slate-500">
              ចុចស្តាប់សំឡេង រួចទាយថាតើពាក្យនោះជាសំឡេងទី ១, ២, ៣ ឬ ៤!
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono-num font-bold">
            <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              ត្រូវ {quizScore.right}/{quizScore.total}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
              🔥 {quizScore.streak}
            </span>
          </div>
        </div>

        {/* Play Controls */}
        <div className="rounded-2xl bg-slate-900 text-white p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">
              ព្យាង្គមូលដ្ឋាន (គ្មានសញ្ញា)
            </div>
            <div className="text-3xl font-extrabold font-mono-num text-amber-300 mt-0.5">
              {pickedTone === null ? currentQ.base : `${currentQ.pinyin} (${currentQ.hanzi})`}
            </div>
            {pickedTone !== null && (
              <div className="text-xs text-slate-300 mt-0.5">ន័យ៖ {currentQ.km}</div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => speakChinese(currentQ.hanzi, 0.65)}
              className="px-3.5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" /> យឺត (0.65x)
            </button>
            <button
              onClick={() => speakChinese(currentQ.hanzi, 0.92)}
              className="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold flex items-center gap-1.5 shadow-sm cursor-pointer"
            >
              <Volume2 className="w-4 h-4" /> ស្តាប់សំឡេង
            </button>
          </div>
        </div>

        {/* 4 Tone Answer Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {[
            { tone: 1, label: 'ទី ១ (1st)', desc: 'ខ្ពស់ស្មើ (5→5)', color: '#2563EB' },
            { tone: 2, label: 'ទី ២ (2nd)', desc: 'ឡើងលើ (3→5)', color: '#059669' },
            { tone: 3, label: 'ទី ៣ (3rd)', desc: 'ចុះរួចឡើង (2→1→4)', color: '#D97706' },
            { tone: 4, label: 'ទី ៤ (4th)', desc: 'ធ្លាក់ខ្លាំង (5→1)', color: '#DC2626' }
          ].map((opt) => {
            const isPicked = pickedTone === opt.tone;
            const isAnswer = currentQ.tone === opt.tone;
            let cls = 'bg-slate-50 border-slate-200 hover:border-slate-400 text-slate-800';
            if (pickedTone !== null) {
              if (isAnswer) cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 ring-1 ring-emerald-400';
              else if (isPicked) cls = 'bg-rose-50 border-rose-500 text-rose-900';
              else cls = 'bg-slate-50 border-slate-200 opacity-50';
            }
            return (
              <button
                key={opt.tone}
                onClick={() => handleGuessTone(opt.tone)}
                className={`p-3.5 rounded-2xl border text-center transition cursor-pointer ${cls}`}
              >
                <div className="text-sm font-extrabold" style={{ color: pickedTone === null ? opt.color : undefined }}>
                  {opt.label}
                </div>
                <div className="text-[11px] opacity-80 mt-0.5">{opt.desc}</div>
              </button>
            );
          })}
        </div>

        {/* Feedback + Next Button */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
          {pickedTone !== null ? (
            <div
              className={`flex items-center gap-2 text-xs font-extrabold ${
                pickedTone === currentQ.tone ? 'text-emerald-700' : 'text-rose-700'
              }`}
            >
              {pickedTone === currentQ.tone ? (
                <>
                  <CheckCircle2 className="w-4 h-4" /> ត្រឹមត្រូវ! គឺសំឡេងទី {currentQ.tone} — {currentQ.hanzi} ({currentQ.pinyin})
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4" /> ខុសបន្តិច! ចម្លើយត្រឹមត្រូវគឺសំឡេងទី {currentQ.tone} — {currentQ.hanzi} ({currentQ.pinyin})
                </>
              )}
            </div>
          ) : (
            <span className="text-[11px] text-slate-400 font-semibold">
              ចុច «ស្តាប់សំឡេង» រួចជ្រើសសំឡេងទី ១–៤ ខាងលើ
            </span>
          )}
          <button
            onClick={handleNextQ}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCw className="w-3.5 h-3.5" /> {pickedTone !== null ? 'សំណួរបន្ទាប់' : 'ប្ដូរពាក្យថ្មី'}
          </button>
        </div>
      </div>
    </div>
  );
}
