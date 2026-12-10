import { formatDateISO, getOffsetDateISO } from '../data/defaultData';

export function parseTimeToMinutes(timeStr) {
  if (!timeStr) return 0;
  const [h, m] = timeStr.split(':').map(Number);
  return h * 60 + m;
}

export function getScheduleForDate(schedule, dateObj = new Date()) {
  const dow = dateObj.getDay();
  return schedule.find((s) => s.day === dow) || schedule[0];
}

export function computeUserStats(state) {
  const { attendance, examHistory, goals, schedule, peers } = state;
  const records = Object.values(attendance);

  // Attendance counts (only count scheduled study days or logged present/late/absent)
  let presentCount = 0;
  let lateCount = 0;
  let absentCount = 0;
  let excusedCount = 0;
  let totalMinutes = 0;

  for (const r of records) {
    if (r.status === 'present') presentCount++;
    else if (r.status === 'late') lateCount++;
    else if (r.status === 'absent') absentCount++;
    else if (r.status === 'excused') excusedCount++;
    totalMinutes += Number(r.minutesStudied || 0);
  }

  const countedDays = presentCount + lateCount + absentCount;
  const attendanceRate =
    countedDays > 0 ? Math.round(((presentCount + lateCount) / countedDays) * 100) : 100;
  const punctualityRate =
    presentCount + lateCount > 0
      ? Math.round((presentCount / (presentCount + lateCount)) * 100)
      : 100;

  // Current streak (consecutive non-absent scheduled days up to today or yesterday)
  let streak = 0;
  for (let i = 0; i >= -60; i--) {
    const iso = getOffsetDateISO(i);
    const rec = attendance[iso];
    const dt = new Date();
    dt.setDate(dt.getDate() + i);
    const slot = getScheduleForDate(schedule, dt);

    if (i === 0 && !rec) {
      // Today hasn't checked in yet — don't break streak from yesterday
      continue;
    }
    if (rec && (rec.status === 'present' || rec.status === 'late')) {
      streak++;
    } else if (!slot.enabled || (rec && (rec.status === 'rest' || rec.status === 'excused'))) {
      // Rest or excused day preserves streak
      continue;
    } else {
      break;
    }
  }

  // Last 7 days study minutes & target
  const last7Days = [];
  let weeklyMinutes = 0;
  let weeklyTargetMinutes = 0;
  for (let i = -6; i <= 0; i++) {
    const dt = new Date();
    dt.setDate(dt.getDate() + i);
    const iso = formatDateISO(dt);
    const slot = getScheduleForDate(schedule, dt);
    const rec = attendance[iso];
    const mins = rec ? Number(rec.minutesStudied || 0) : 0;
    const target = slot.enabled ? slot.targetMinutes : 0;
    weeklyMinutes += mins;
    weeklyTargetMinutes += target;
    last7Days.push({
      iso,
      dayIndex: dt.getDay(),
      dayNum: dt.getDate(),
      minutes: mins,
      target,
      status: rec ? rec.status : i === 0 ? 'pending' : slot.enabled ? 'absent' : 'rest',
      focus: slot.focus
    });
  }

  // Last 28 days heatmap
  const heatmap28 = [];
  for (let i = -27; i <= 0; i++) {
    const dt = new Date();
    dt.setDate(dt.getDate() + i);
    const iso = formatDateISO(dt);
    const slot = getScheduleForDate(schedule, dt);
    const rec = attendance[iso];
    heatmap28.push({
      iso,
      dayNum: dt.getDate(),
      monthShort: dt.getMonth() + 1,
      status: rec ? rec.status : i === 0 ? 'pending' : slot.enabled ? 'unlogged' : 'rest',
      minutes: rec ? Number(rec.minutesStudied || 0) : 0,
      note: rec?.note || ''
    });
  }

  // Exam averages & skill radar
  const avgExamScore =
    examHistory.length > 0
      ? Math.round(examHistory.reduce((acc, e) => acc + e.score, 0) / examHistory.length)
      : 0;

  const lastExamDelta =
    examHistory.length >= 2
      ? examHistory[examHistory.length - 1].score - examHistory[examHistory.length - 2].score
      : 0;

  const skillSums = {
    vocabulary: { sum: 0, count: 0 },
    grammar: { sum: 0, count: 0 },
    reading: { sum: 0, count: 0 },
    listening: { sum: 0, count: 0 },
    usage: { sum: 0, count: 0 }
  };

  for (const exam of examHistory) {
    if (exam.skillBreakdown) {
      for (const [k, v] of Object.entries(exam.skillBreakdown)) {
        if (skillSums[k] && typeof v === 'number') {
          skillSums[k].sum += v;
          skillSums[k].count += 1;
        }
      }
    }
  }

  const skillScores = {
    vocabulary: skillSums.vocabulary.count
      ? Math.round(skillSums.vocabulary.sum / skillSums.vocabulary.count)
      : 55,
    grammar: skillSums.grammar.count
      ? Math.round(skillSums.grammar.sum / skillSums.grammar.count)
      : 50,
    reading: skillSums.reading.count
      ? Math.round(skillSums.reading.sum / skillSums.reading.count)
      : 60,
    listening: skillSums.listening.count
      ? Math.round(skillSums.listening.sum / skillSums.listening.count)
      : 48,
    usage: skillSums.usage.count
      ? Math.round(skillSums.usage.sum / skillSums.usage.count)
      : 52
  };

  // Weakest & Strongest skills
  const skillEntries = Object.entries(skillScores).sort((a, b) => a[1] - b[1]);
  const weakestSkill = skillEntries[0];
  const strongestSkill = skillEntries[skillEntries.length - 1];

  // Goal milestone XP
  let completedMilestones = 0;
  let totalMilestones = 0;
  for (const g of goals) {
    for (const m of g.milestones || []) {
      totalMilestones++;
      if (m.done) completedMilestones++;
    }
  }

  // Total XP computation
  const attendanceXp = presentCount * 50 + lateCount * 25;
  const studyMinuteXp = Math.round(totalMinutes * 0.8);
  const examXp = examHistory.reduce((acc, e) => acc + (e.xpEarned || Math.round(e.score * 1.5)), 0);
  const milestoneXp = completedMilestones * 45;
  const srsXp = Object.values(state.srsProgress || {}).reduce(
    (acc, p) => acc + (p.reviews || 0) * 6,
    0
  );
  const learnXp =
    (state.completedLessons?.length || 0) * 60 +
    (state.masteredCards?.length || 0) * 5 +
    (state.writingJournal?.length || 0) * 20 +
    (state.solvedPuzzles?.length || 0) * 15 +
    (state.completedReaders?.length || 0) * 35 +
    srsXp;
  const totalXp = attendanceXp + studyMinuteXp + examXp + milestoneXp + learnXp;

  // Tier calculation
  const tier = getTierFromXp(totalXp);

  // Build Combined Leaderboard
  const youEntry = {
    id: 'YOU',
    isYou: true,
    name: state.profile.name || 'អ្នក (You)',
    role: 'គណនីរបស់អ្នក',
    level: deriveEstimatedLevel(avgExamScore, totalXp),
    xp: totalXp,
    avgScore: avgExamScore,
    weeklyHours: Number((weeklyMinutes / 60).toFixed(1)),
    streak
  };

  const leaderboard = [...peers.map((p) => ({ ...p, isYou: false })), youEntry].sort(
    (a, b) => b.xp - a.xp
  );

  const yourRank = leaderboard.findIndex((p) => p.isYou) + 1;
  const nextRival = yourRank > 1 ? leaderboard[yourRank - 2] : null;
  const xpGapToNext = nextRival ? Math.max(0, nextRival.xp - totalXp) : 0;

  // Daily avg XP rate over recent 7 days (minimum 75/day baseline if studying)
  const avgDailyMinutes = weeklyMinutes / 7;
  const estimatedDailyXpGain = Math.max(60, Math.round(avgDailyMinutes * 0.8 + 45));
  const estimatedDaysToOvertake =
    nextRival && xpGapToNext > 0 ? Math.max(1, Math.ceil(xpGapToNext / estimatedDailyXpGain)) : 0;

  // Yesterday missed check
  const yesterdayIso = getOffsetDateISO(-1);
  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterdaySlot = getScheduleForDate(schedule, yesterdayDate);
  const missedYesterday =
    yesterdaySlot.enabled &&
    (!attendance[yesterdayIso] || attendance[yesterdayIso].status === 'absent');

  return {
    presentCount,
    lateCount,
    absentCount,
    excusedCount,
    attendanceRate,
    punctualityRate,
    streak,
    totalMinutes,
    weeklyMinutes,
    weeklyTargetMinutes: Math.max(60, weeklyTargetMinutes),
    last7Days,
    heatmap28,
    avgExamScore,
    lastExamDelta,
    skillScores,
    weakestSkill,
    strongestSkill,
    completedMilestones,
    totalMilestones,
    totalXp,
    tier,
    leaderboard,
    yourRank,
    totalRanked: leaderboard.length,
    nextRival,
    xpGapToNext,
    estimatedDaysToOvertake,
    missedYesterday,
    estimatedLevel: youEntry.level
  };
}

export function getTierFromXp(xp) {
  if (xp >= 3500) return { name: 'Master', km: 'កម្រិតកំពូល', color: '#7C3AED', bg: '#F5F3FF' };
  if (xp >= 2600) return { name: 'Diamond', km: 'ពេជ្រ', color: '#0284C7', bg: '#E0F2FE' };
  if (xp >= 1900) return { name: 'Platinum', km: 'ប្លាទីន', color: '#059669', bg: '#ECFDF5' };
  if (xp >= 1200) return { name: 'Gold', km: 'មាស', color: '#D97706', bg: '#FEF3C7' };
  if (xp >= 600) return { name: 'Silver', km: 'ប្រាក់', color: '#475569', bg: '#F1F5F9' };
  return { name: 'Bronze', km: 'សំរឹទ្ធ', color: '#B45309', bg: '#FFEDD5' };
}

export function deriveEstimatedLevel(avgScore, xp) {
  if (avgScore >= 88 && xp >= 2800) return 'B2';
  if (avgScore >= 80 && xp >= 2000) return 'B1';
  if (avgScore >= 72 && xp >= 1200) return 'A2+';
  if (avgScore >= 60) return 'A2';
  return 'A1+';
}

export function getGradeBadge(score) {
  if (score >= 90) return { grade: 'A+', label: 'ល្អឥតខ្ចោះ', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' };
  if (score >= 80) return { grade: 'A', label: 'ល្អណាស់', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' };
  if (score >= 70) return { grade: 'B', label: 'ល្អ', color: 'text-blue-700 bg-blue-50 border-blue-200' };
  if (score >= 60) return { grade: 'C', label: 'មធ្យម', color: 'text-amber-700 bg-amber-50 border-amber-200' };
  return { grade: 'D', label: 'ត្រូវពង្រឹងបន្ថែម', color: 'text-rose-700 bg-rose-50 border-rose-200' };
}

let sharedAudioCtx = null;
let sharedAudioEl = null;
let activeBufferSource = null;
let currentSpeakRunId = 0;
let cachedVoices = [];
let activeUtteranceRef = null;
const mp3ArrayBufferCache = new Map();
const audioStatusListeners = new Set();

function notifyAudioStatus(status) {
  audioStatusListeners.forEach((fn) => {
    try {
      fn(status);
    } catch {
      // ignore
    }
  });
}

export function subscribeAudioStatus(listener) {
  audioStatusListeners.add(listener);
  return () => audioStatusListeners.delete(listener);
}

function ensureAudioContext() {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

// Unlock iOS Safari / Android Chrome AudioContext on the very first tap anywhere!
if (typeof window !== 'undefined') {
  const unlockMobileAudio = () => {
    try {
      const ctx = ensureAudioContext();
      if (ctx) {
        const silentBuf = ctx.createBuffer(1, 1, 22050);
        const src = ctx.createBufferSource();
        src.buffer = silentBuf;
        src.connect(ctx.destination);
        src.start(0);
      }
      if (!sharedAudioEl) {
        sharedAudioEl = new Audio();
        sharedAudioEl.preload = 'auto';
        sharedAudioEl.setAttribute('playsinline', 'true');
      }
    } catch {
      // ignore
    }
  };
  window.addEventListener('touchstart', unlockMobileAudio, { passive: true, once: true });
  window.addEventListener('pointerdown', unlockMobileAudio, { passive: true, once: true });
  window.addEventListener('click', unlockMobileAudio, { passive: true, once: true });
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  const loadVoices = () => {
    try {
      cachedVoices = window.speechSynthesis.getVoices() || [];
    } catch {
      cachedVoices = [];
    }
  };
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

function getSharedAudio() {
  if (!sharedAudioEl && typeof window !== 'undefined') {
    sharedAudioEl = new Audio();
    sharedAudioEl.preload = 'auto';
    sharedAudioEl.setAttribute('playsinline', 'true');
  }
  return sharedAudioEl;
}

function splitTextIntoChunks(text, maxLen = 175) {
  const cleaned = String(text || '').replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];
  if (cleaned.length <= maxLen) return [cleaned];

  const chunks = [];
  const sentences = cleaned.match(/[^.!?;。！？；]+[.!?;。！？；]*\s*/g) || [cleaned];
  let current = '';

  for (const part of sentences) {
    const piece = part.trim();
    if (!piece) continue;
    if ((current + ' ' + piece).trim().length <= maxLen) {
      current = (current + ' ' + piece).trim();
    } else {
      if (current) chunks.push(current);
      if (piece.length <= maxLen) {
        current = piece;
      } else {
        const words = piece.split(' ');
        let sub = '';
        for (const w of words) {
          if ((sub + ' ' + w).trim().length <= maxLen) {
            sub = (sub + ' ' + w).trim();
          } else {
            if (sub) chunks.push(sub);
            sub = w;
          }
        }
        current = sub;
      }
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

function pickBestVoice(langCode = 'en-US') {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = cachedVoices.length ? cachedVoices : window.speechSynthesis.getVoices() || [];
  if (!voices.length) return null;
  if (langCode.toLowerCase().startsWith('zh')) {
    return (
      voices.find((v) => /zh[-_]CN/i.test(v.lang) && /google|ting|xiaoxiao|natural/i.test(v.name)) ||
      voices.find((v) => /^zh[-_]CN$/i.test(v.lang)) ||
      voices.find((v) => /^zh/i.test(v.lang)) ||
      voices.find((v) => /chinese|mandarin/i.test(v.name)) ||
      null
    );
  }
  return (
    voices.find((v) => /en-US/i.test(v.lang) && /google|samantha|natural|aria|jenny/i.test(v.name)) ||
    voices.find((v) => /^en-US$/i.test(v.lang)) ||
    voices.find((v) => /^en[-_]/i.test(v.lang)) ||
    voices.find((v) => /english/i.test(v.name)) ||
    null
  );
}

function speakWithWebSpeech(text, rate = 0.95, langCode = 'en-US') {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    notifyAudioStatus({ playing: false, text: '' });
    return;
  }
  try {
    const synth = window.speechSynthesis;
    if (synth.paused) synth.resume();
    if (synth.speaking || synth.pending) synth.cancel();

    const utter = new SpeechSynthesisUtterance(text);
    const voice = pickBestVoice(langCode);
    if (voice) utter.voice = voice;
    utter.lang = voice?.lang || langCode;
    utter.rate = Math.max(0.6, Math.min(1.2, rate));
    utter.volume = 1;
    activeUtteranceRef = utter;
    notifyAudioStatus({ playing: true, text: text.slice(0, 48) });
    utter.onend = () => {
      if (activeUtteranceRef === utter) activeUtteranceRef = null;
      notifyAudioStatus({ playing: false, text: '' });
    };
    utter.onerror = () => {
      if (activeUtteranceRef === utter) activeUtteranceRef = null;
      notifyAudioStatus({ playing: false, text: '' });
    };
    synth.speak(utter);
  } catch {
    notifyAudioStatus({ playing: false, text: '' });
  }
}

export function stopSpeaking() {
  currentSpeakRunId++;
  try {
    if (activeBufferSource) {
      activeBufferSource.onended = null;
      activeBufferSource.stop();
      activeBufferSource.disconnect();
      activeBufferSource = null;
    }
  } catch {
    // ignore
  }
  try {
    if (sharedAudioEl) {
      sharedAudioEl.onended = null;
      sharedAudioEl.onerror = null;
      sharedAudioEl.pause();
    }
  } catch {
    // ignore
  }
  try {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const synth = window.speechSynthesis;
      if (synth.speaking || synth.pending) synth.cancel();
    }
  } catch {
    // ignore
  }
  notifyAudioStatus({ playing: false, text: '' });
}

async function fetchMp3Buffer(url) {
  if (mp3ArrayBufferCache.has(url)) {
    return mp3ArrayBufferCache.get(url).slice(0);
  }
  const resp = await fetch(url);
  if (!resp.ok) throw new Error('TTS HTTP error');
  const ct = resp.headers.get('content-type') || '';
  if (!ct.includes('audio')) throw new Error('Not audio response');
  const ab = await resp.arrayBuffer();
  if (ab.byteLength < 200) throw new Error('Empty audio');
  // Keep cache bounded to 120 phrases
  if (mp3ArrayBufferCache.size > 120) {
    const firstKey = mp3ArrayBufferCache.keys().next().value;
    mp3ArrayBufferCache.delete(firstKey);
  }
  mp3ArrayBufferCache.set(url, ab.slice(0));
  return ab;
}

function playBlobOnHtmlAudio(ab, onDone, onFail) {
  try {
    const audio = getSharedAudio();
    const blob = new Blob([ab], { type: 'audio/mpeg' });
    const blobUrl = URL.createObjectURL(blob);
    audio.onended = () => {
      URL.revokeObjectURL(blobUrl);
      onDone();
    };
    audio.onerror = () => {
      URL.revokeObjectURL(blobUrl);
      onFail();
    };
    audio.src = blobUrl;
    const p = audio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        URL.revokeObjectURL(blobUrl);
        onFail();
      });
    }
  } catch {
    onFail();
  }
}

function playChunksQueue(chunks, rate = 0.95, langCode = 'en-US') {
  if (!chunks.length || typeof window === 'undefined') return;
  stopSpeaking();
  const runId = ++currentSpeakRunId;
  const slowParam = rate < 0.85 ? '1' : '0';
  const apiLang = langCode.toLowerCase().startsWith('zh') ? 'zh-CN' : 'en';

  // Synchronously resume AudioContext right inside the user tap event (critical for iOS Safari!)
  const ctx = ensureAudioContext();
  notifyAudioStatus({ playing: true, text: chunks[0].slice(0, 48) });

  const playNext = async (idx) => {
    if (runId !== currentSpeakRunId) return;
    if (idx >= chunks.length) {
      notifyAudioStatus({ playing: false, text: '' });
      return;
    }

    const url = `/api/tts?lang=${apiLang}&text=${encodeURIComponent(chunks[idx])}&slow=${slowParam}`;

    try {
      const ab = await fetchMp3Buffer(url);
      if (runId !== currentSpeakRunId) return;

      // Engine 1A: Web Audio API decodeAudioData (100% immune to iOS Range & WebView bugs!)
      if (ctx) {
        try {
          if (ctx.state === 'suspended') await ctx.resume();
          const decoded = await ctx.decodeAudioData(ab.slice(0));
          if (runId !== currentSpeakRunId) return;
          const src = ctx.createBufferSource();
          src.buffer = decoded;
          src.connect(ctx.destination);
          activeBufferSource = src;
          src.onended = () => {
            if (activeBufferSource === src) activeBufferSource = null;
            if (runId === currentSpeakRunId) playNext(idx + 1);
          };
          src.start(0);
          return;
        } catch {
          // Fallback to Engine 1B: Local Blob URL on <audio>
        }
      }

      // Engine 1B: Blob URL HTML5 Audio
      playBlobOnHtmlAudio(
        ab,
        () => {
          if (runId === currentSpeakRunId) playNext(idx + 1);
        },
        () => {
          if (runId === currentSpeakRunId) {
            speakWithWebSpeech(chunks.slice(idx).join(' '), rate, langCode);
          }
        }
      );
    } catch {
      // Engine 2: Offline / Fallback Web Speech API
      if (runId === currentSpeakRunId) {
        speakWithWebSpeech(chunks.slice(idx).join(' '), rate, langCode);
      }
    }
  };

  playNext(0);
}

export function playChime(type = 'success') {
  try {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'sine';
    const now = ctx.currentTime;
    if (type === 'success') {
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.11);
      osc.frequency.setValueAtTime(783.99, now + 0.22);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      osc.start(now);
      osc.stop(now + 0.46);
    } else {
      osc.frequency.setValueAtTime(440, now);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.start(now);
      osc.stop(now + 0.26);
    }
  } catch {
    // Ignore audio context restriction
  }
}

export function speakEnglish(text, rate = 0.95) {
  const chunks = splitTextIntoChunks(text, 175);
  playChunksQueue(chunks, rate, 'en-US');
}

export function speakDialogue(line1, line2, rate = 0.94) {
  const chunks = [
    ...splitTextIntoChunks(line1, 175),
    ...splitTextIntoChunks(line2, 175)
  ];
  playChunksQueue(chunks, rate, 'en-US');
}

export function speakChinese(text, rate = 0.92) {
  const chunks = splitTextIntoChunks(text, 120);
  playChunksQueue(chunks, rate, 'zh-CN');
}

export function speakChineseDialogue(line1, line2, rate = 0.92) {
  const chunks = [
    ...splitTextIntoChunks(line1, 120),
    ...splitTextIntoChunks(line2, 120)
  ];
  playChunksQueue(chunks, rate, 'zh-CN');
}
