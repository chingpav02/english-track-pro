import React, { useState, useEffect, useMemo } from 'react';
import {
  Home,
  BarChart3,
  BookOpen,
  QrCode,
  GraduationCap,
  Trophy,
  Printer,
  Settings,
  Flame,
  Clock,
  X,
  CheckCircle2,
  BookOpenCheck,
  BellRing,
  BellOff,
  AlertTriangle,
  Play,
  Pause,
  Save,
  Volume2,
  Cloud,
  LayoutGrid,
  ArrowLeft
} from 'lucide-react';
import { createInitialState, formatDateISO, DAY_LABELS_KM } from './data/defaultData';
import {
  computeUserStats,
  getScheduleForDate,
  parseTimeToMinutes,
  playChime,
  speakEnglish,
  speakChinese,
  stopSpeaking,
  subscribeAudioStatus
} from './utils/analytics';
import { decodeSyncToken, mergeAppStates } from './utils/sync';
import DashboardView from './components/DashboardView';
import AnalyticsView from './components/AnalyticsView';
import LearnView from './components/LearnView';
import ChineseLearnView from './components/ChineseLearnView';
import AttendanceView from './components/AttendanceView';
import ExamsView from './components/ExamsView';
import RankingGoalsView from './components/RankingGoalsView';
import PrintDocsView from './components/PrintDocsView';
import SettingsView from './components/SettingsView';
import SyncModal from './components/SyncModal';

const STORAGE_KEY = 'englishtrack_pro_v1';
const SESSION_STORAGE_KEY = 'englishtrack_session_v1';
const LANG_STORAGE_KEY = 'englishtrack_lang_v1';
const TAB_STORAGE_KEY = 'englishtrack_tab_v1';
const SYNC_CODE_STORAGE_KEY = 'englishtrack_synccode_v1';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'ទំព័រដើម', mobileTitle: 'LangTrack Pro', sub: 'Home Hub', icon: Home },
  { id: 'learn', label: 'បន្ទប់រៀន', mobileTitle: 'បន្ទប់រៀន', sub: 'Lessons & Practice', icon: BookOpen },
  { id: 'attendance', label: 'វត្តមាន & ស្គេន QR', mobileTitle: 'វត្តមាន & QR', sub: 'Check-in & Schedule', icon: QrCode },
  { id: 'exams', label: 'ការប្រឡង & កំហុស', mobileTitle: 'ការប្រឡង', sub: 'Exams & Audio', icon: GraduationCap },
  { id: 'analytics', label: 'វិភាគលម្អិត', mobileTitle: 'វិភាគលម្អិត', sub: 'Charts & Radar', icon: BarChart3 },
  { id: 'ranking', label: 'ចំណាត់ថ្នាក់ & គោលដៅ', mobileTitle: 'ចំណាត់ថ្នាក់', sub: 'Catch-up & Goals', icon: Trophy },
  { id: 'print', label: 'ឯកសារ Print A4', mobileTitle: 'Print A4', sub: 'Offline Paper Docs', icon: Printer },
  { id: 'settings', label: 'ការកំណត់ & Backup', mobileTitle: 'ការកំណត់', sub: 'Profile & Data', icon: Settings }
];

const MORE_TAB_IDS = ['analytics', 'ranking', 'print', 'settings'];

export default function App() {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.profile && parsed.schedule) return parsed;
      }
    } catch {
      // fallback to initial state
    }
    return createInitialState();
  });

  const [activeTab, setActiveTab] = useState(() => {
    try {
      const saved = localStorage.getItem(TAB_STORAGE_KEY);
      if (saved && NAV_ITEMS.some((n) => n.id === saved)) return saved;
    } catch {
      // ignore
    }
    return 'dashboard';
  });
  const [activeLang, setActiveLang] = useState(() => {
    try {
      return localStorage.getItem(LANG_STORAGE_KEY) === 'zh' ? 'zh' : 'en';
    } catch {
      return 'en';
    }
  });
  const [printTemplateId, setPrintTemplateId] = useState(null);
  const [syncModalOpen, setSyncModalOpen] = useState(false);
  const [resumeTarget, setResumeTarget] = useState(null);
  const [audioStatus, setAudioStatus] = useState({ playing: false, text: '' });
  const [syncCode, setSyncCode] = useState(() => {
    try {
      return localStorage.getItem(SYNC_CODE_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [cloudStatus, setCloudStatus] = useState({
    configured: false,
    syncing: false,
    lastSyncedAt: null
  });

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, activeLang);
    } catch {
      // ignore
    }
  }, [activeLang]);

  useEffect(() => {
    try {
      localStorage.setItem(TAB_STORAGE_KEY, activeTab);
    } catch {
      // ignore
    }
  }, [activeTab]);

  useEffect(() => {
    return subscribeAudioStatus(setAudioStatus);
  }, []);
  const [moreSheetOpen, setMoreSheetOpen] = useState(false);
  const [alarmBanner, setAlarmBanner] = useState(null);
  const [autoAbsentNotice, setAutoAbsentNotice] = useState([]);
  const [firedAlarmKeys, setFiredAlarmKeys] = useState({});
  const [toastMsg, setToastMsg] = useState(null);

  // Persistent Global Study Timer (survives tab switching, phone lock, & page refresh!)
  const [studySession, setStudySession] = useState(() => {
    try {
      const saved = localStorage.getItem(SESSION_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed.accumulatedSec === 'number') return parsed;
      }
    } catch {
      // fallback
    }
    return {
      running: false,
      startedAtMs: null,
      accumulatedSec: 0,
      mode: 'target',
      note: ''
    };
  });
  const [timerTickMs, setTimerTickMs] = useState(() => Date.now());

  const handleOpenPrintTemplate = (templateId) => {
    setPrintTemplateId(templateId);
    setActiveTab('print');
  };
  const [nowClock, setNowClock] = useState(() => new Date());

  // Persist state to localStorage (with updatedAt timestamp)
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, updatedAt: state.updatedAt || Date.now() }));
    } catch {
      // ignore quota error
    }
  }, [state]);

  // Auto-import #sync=... URL hash when opened from QR Code or Telegram Sync Link!
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const hash = window.location.hash || '';
    if (!hash.startsWith('#sync=')) return;
    (async () => {
      const incoming = await decodeSyncToken(hash);
      if (incoming) {
        setState((prev) => mergeAppStates(prev, incoming));
        if (incoming.lastStudy?.lang) setActiveLang(incoming.lastStudy.lang);
        playChime('success');
        setToastMsg('✓ បាន Sync ទិន្នន័យពីឧបករណ៍ផ្សេងជោគជ័យ! មេរៀន និងវត្តមានទាំងអស់ត្រូវបានរក្សាទុក។');
        setTimeout(() => setToastMsg(null), 5000);
        try {
          window.history.replaceState(null, '', window.location.pathname + window.location.search);
        } catch {
          // ignore
        }
      }
    })();
  }, []);

  // Check if Vercel Cloud Sync (/api/sync) is configured + auto-pull if syncCode exists
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const probeCode = syncCode || 'probe';
        const resp = await fetch(`/api/sync?code=${encodeURIComponent(probeCode)}`);
        if (!resp.ok || cancelled) return;
        const json = await resp.json();
        if (cancelled) return;
        if (json.configured) {
          setCloudStatus((prev) => ({ ...prev, configured: true }));
          if (syncCode && json.found && json.data?.state) {
            setState((prev) => mergeAppStates(prev, json.data.state));
            setCloudStatus({ configured: true, syncing: false, lastSyncedAt: Date.now() });
          }
        }
      } catch {
        // local dev or offline
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [syncCode]);

  // Debounced auto-push to Cloud whenever state changes (when Cloud Sync is connected)
  useEffect(() => {
    if (!cloudStatus.configured || !syncCode || syncCode.length < 4) return;
    const id = setTimeout(async () => {
      try {
        setCloudStatus((prev) => ({ ...prev, syncing: true }));
        const resp = await fetch('/api/sync', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code: syncCode, state, updatedAt: Date.now() })
        });
        if (resp.ok) {
          setCloudStatus((prev) => ({ ...prev, syncing: false, lastSyncedAt: Date.now() }));
        } else {
          setCloudStatus((prev) => ({ ...prev, syncing: false }));
        }
      } catch {
        setCloudStatus((prev) => ({ ...prev, syncing: false }));
      }
    }, 3000);
    return () => clearTimeout(id);
  }, [state, cloudStatus.configured, syncCode]);

  const handleSaveSyncCode = (code) => {
    const clean = String(code || '').trim().toLowerCase().replace(/[^a-z0-9_-]/g, '');
    setSyncCode(clean);
    try {
      localStorage.setItem(SYNC_CODE_STORAGE_KEY, clean);
    } catch {
      // ignore
    }
    showToast(clean ? `✓ បានរក្សាទុកកូដ Sync៖ ${clean}` : 'បានដកកូដ Sync ចេញ');
  };

  const handleCloudPushNow = async () => {
    if (!syncCode || syncCode.length < 4) return;
    try {
      setCloudStatus((prev) => ({ ...prev, syncing: true }));
      const resp = await fetch('/api/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: syncCode, state, updatedAt: Date.now() })
      });
      if (resp.ok) {
        setCloudStatus((prev) => ({ ...prev, syncing: false, lastSyncedAt: Date.now() }));
        playChime('success');
        showToast('✓ បានរុញទិន្នន័យឡើង Cloud ជោគជ័យ!');
      } else {
        setCloudStatus((prev) => ({ ...prev, syncing: false }));
      }
    } catch {
      setCloudStatus((prev) => ({ ...prev, syncing: false }));
    }
  };

  const handleCloudPullNow = async () => {
    if (!syncCode || syncCode.length < 4) return;
    try {
      setCloudStatus((prev) => ({ ...prev, syncing: true }));
      const resp = await fetch(`/api/sync?code=${encodeURIComponent(syncCode)}`);
      if (resp.ok) {
        const json = await resp.json();
        if (json.found && json.data?.state) {
          setState((prev) => mergeAppStates(prev, json.data.state));
          playChime('success');
          showToast('✓ បានទាញ & បូកទិន្នន័យពី Cloud ជោគជ័យ!');
        } else {
          showToast('មិនទាន់មានទិន្នន័យលើ Cloud សម្រាប់កូដនេះទេ — ចុច «រុញឡើង Cloud» មុន!');
        }
        setCloudStatus((prev) => ({ ...prev, syncing: false, lastSyncedAt: Date.now() }));
      } else {
        setCloudStatus((prev) => ({ ...prev, syncing: false }));
      }
    } catch {
      setCloudStatus((prev) => ({ ...prev, syncing: false }));
    }
  };

  const handleMergeIncomingState = (incoming) => {
    setState((prev) => mergeAppStates(prev, incoming));
    if (incoming?.lastStudy?.lang) setActiveLang(incoming.lastStudy.lang);
  };

  const handleTrackLastStudy = (info) => {
    setState((prev) => {
      const curr = prev.lastStudy;
      if (
        curr &&
        curr.lang === info.lang &&
        curr.tab === info.tab &&
        curr.subTab === info.subTab &&
        curr.lessonId === info.lessonId
      ) {
        return prev;
      }
      return {
        ...prev,
        updatedAt: Date.now(),
        lastStudy: { ...info, updatedAt: Date.now() }
      };
    });
  };

  const handleResumeLastStudy = (lastStudy) => {
    if (!lastStudy) return;
    if (lastStudy.lang) setActiveLang(lastStudy.lang);
    setActiveTab(lastStudy.tab || 'learn');
    setResumeTarget({
      lang: lastStudy.lang || 'en',
      subTab: lastStudy.subTab || 'lessons',
      lessonId: lastStudy.lessonId || null,
      nonce: Date.now()
    });
  };

  // Persist studySession to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(studySession));
    } catch {
      // ignore
    }
  }, [studySession]);

  // Global 1-second timer tick using wall-clock timestamp (accurate even when phone sleeps!)
  useEffect(() => {
    if (!studySession.running) return;
    setTimerTickMs(Date.now());
    const id = setInterval(() => setTimerTickMs(Date.now()), 1000);
    return () => clearInterval(id);
  }, [studySession.running]);

  const elapsedSec =
    studySession.accumulatedSec +
    (studySession.running && studySession.startedAtMs
      ? Math.max(0, Math.floor((timerTickMs - studySession.startedAtMs) / 1000))
      : 0);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg((prev) => (prev === msg ? null : prev)), 3500);
  };

  const handleStartTimer = () => {
    setStudySession((prev) => {
      if (prev.running) return prev;
      return { ...prev, running: true, startedAtMs: Date.now() };
    });
  };

  const handlePauseTimer = () => {
    setStudySession((prev) => {
      if (!prev.running) return prev;
      const add = prev.startedAtMs ? Math.max(0, Math.floor((Date.now() - prev.startedAtMs) / 1000)) : 0;
      return {
        ...prev,
        running: false,
        startedAtMs: null,
        accumulatedSec: prev.accumulatedSec + add
      };
    });
  };

  const handleToggleTimer = () => {
    if (studySession.running) handlePauseTimer();
    else handleStartTimer();
  };

  const handleResetTimer = () => {
    setStudySession((prev) => ({
      ...prev,
      running: false,
      startedAtMs: null,
      accumulatedSec: 0
    }));
  };

  const handleSetTimerMode = (mode) => {
    setStudySession((prev) => ({
      ...prev,
      mode,
      running: false,
      startedAtMs: null,
      accumulatedSec: 0
    }));
  };

  const handleSetSessionNote = (note) => {
    setStudySession((prev) => ({ ...prev, note }));
  };

  const handleSaveTimerSession = () => {
    const totalSec =
      studySession.accumulatedSec +
      (studySession.running && studySession.startedAtMs
        ? Math.max(0, Math.floor((Date.now() - studySession.startedAtMs) / 1000))
        : 0);
    if (totalSec < 5) return 0;
    const minsToAdd = Math.max(1, Math.round(totalSec / 60));
    const now = new Date();
    const iso = formatDateISO(now);
    const timeStrNow = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    setState((prev) => {
      const existing = prev.attendance[iso];
      return {
        ...prev,
        attendance: {
          ...prev.attendance,
          [iso]: {
            date: iso,
            status: existing?.status && existing.status !== 'absent' ? existing.status : 'present',
            checkInTime: existing?.checkInTime || timeStrNow,
            checkOutTime: timeStrNow,
            minutesStudied: (existing?.minutesStudied || 0) + minsToAdd,
            lateMinutes: existing?.lateMinutes || 0,
            method: existing?.method || 'timer',
            note: studySession.note || existing?.note || `រៀនបន្ថែម ${minsToAdd} នាទីតាមកម្មវិធីកំណត់ម៉ោង`
          }
        }
      };
    });

    handleResetTimer();
    playChime('success');
    showToast(`✓ បានរក្សាទុកម៉ោងរៀន +${minsToAdd} នាទី (+${Math.round(minsToAdd * 0.8)} XP)!`);
    return minsToAdd;
  };

  // Live clock every 15 seconds
  useEffect(() => {
    const id = setInterval(() => setNowClock(new Date()), 15000);
    return () => clearInterval(id);
  }, []);

  // Auto-Absent Detector for missed past scheduled days (checks last 7 days before today)
  useEffect(() => {
    if (state.profile.autoAbsentEnabled === false) return;
    const newlyMarked = [];
    const additions = {};
    for (let offset = -7; offset <= -1; offset++) {
      const dt = new Date();
      dt.setDate(dt.getDate() + offset);
      const iso = formatDateISO(dt);
      const slot = getScheduleForDate(state.schedule, dt);
      if (slot.enabled && !state.attendance[iso]) {
        newlyMarked.push(iso);
        additions[iso] = {
          date: iso,
          status: 'absent',
          checkInTime: null,
          checkOutTime: null,
          minutesStudied: 0,
          lateMinutes: 0,
          method: 'auto-absent',
          note: 'អវត្តមានស្វ័យប្រវត្តិ — មិនបានស្គេនចូលតាមកាលវិភាគ'
        };
      }
    }
    if (newlyMarked.length > 0) {
      setState((prev) => ({
        ...prev,
        attendance: { ...prev.attendance, ...additions }
      }));
      setAutoAbsentNotice(newlyMarked);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stats = useMemo(() => computeUserStats(state), [state]);
  const todayIso = formatDateISO(nowClock);
  const todaySlot = getScheduleForDate(state.schedule, nowClock);
  const todayRec = state.attendance[todayIso];
  const dayLabel = DAY_LABELS_KM[nowClock.getDay()];
  const timeStr = `${String(nowClock.getHours()).padStart(2, '0')}:${String(
    nowClock.getMinutes()
  ).padStart(2, '0')}`;

  // Study Schedule Alarm Monitor (5 min before & exact start time)
  useEffect(() => {
    if (state.profile.alarmEnabled === false) return;
    if (!todaySlot.enabled) return;
    if (todayRec && (todayRec.status === 'present' || todayRec.status === 'late')) return;

    const nowMins = nowClock.getHours() * 60 + nowClock.getMinutes();
    const startMins = parseTimeToMinutes(todaySlot.startTime);
    const diff = startMins - nowMins;

    const fireAlarm = (key, title, message) => {
      if (firedAlarmKeys[key]) return;
      setFiredAlarmKeys((prev) => ({ ...prev, [key]: true }));
      setAlarmBanner({ title, message });
      playChime('success');
      if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
        try {
          new Notification(title, { body: message });
        } catch {
          // ignore
        }
      }
    };

    if (diff === 5) {
      fireAlarm(
        `${todayIso}-pre5`,
        `ជិតដល់ម៉ោងរៀនអង់គ្លេសហើយ! (${todaySlot.startTime})`,
        `នៅសល់ ៥ នាទីទៀតដល់ម៉ោងរៀន "${todaySlot.focus}" — ត្រៀមស្គេន QR ចូលរៀនឱ្យទាន់ម៉ោង!`
      );
    } else if (diff === 0) {
      fireAlarm(
        `${todayIso}-start`,
        `ដល់ម៉ោងរៀនអង់គ្លេសហើយ! (${todaySlot.startTime})`,
        `សូមស្គេន QR ចូលរៀនឥឡូវនេះ ដើម្បីកុំឱ្យជាប់ «យឺត» និងរក្សា Streak ${stats.streak} ថ្ងៃរបស់អ្នក!`
      );
    }
  }, [nowClock, todayIso, todaySlot, todayRec, state.profile.alarmEnabled, firedAlarmKeys, stats.streak]);

  const handleTriggerTestAlarm = () => {
    const title = `សំឡេងរោទិ៍ដាស់តឿនម៉ោងរៀន (${todaySlot.startTime})`;
    const message = `ប្រធានបទថ្ងៃនេះ៖ ${todaySlot.focus} — ត្រៀមស្គេន QR ចូលរៀនទាន់ម៉ោង!`;
    setAlarmBanner({ title, message });
    playChime('success');
    if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification(title, { body: message });
      } catch {
        // ignore
      }
    }
  };

  // Handlers
  const handleUpdateAttendance = (dateIso, record) => {
    setState((prev) => ({
      ...prev,
      attendance: { ...prev.attendance, [dateIso]: record }
    }));
  };

  const handleUpdateSchedule = (newSchedule) => {
    setState((prev) => ({ ...prev, schedule: newSchedule }));
  };

  const handleUpdateProfile = (newProfile) => {
    setState((prev) => ({ ...prev, profile: newProfile }));
  };

  const handleCompleteExam = (examRecord, newMistakes) => {
    setState((prev) => ({
      ...prev,
      examHistory: [...prev.examHistory, examRecord],
      mistakeBank: [...newMistakes, ...prev.mistakeBank]
    }));
  };

  const handleLogExternalExam = (examRecord) => {
    setState((prev) => ({
      ...prev,
      examHistory: [...prev.examHistory, examRecord]
    }));
  };

  const handleToggleMistakeMastered = (mistakeId) => {
    setState((prev) => ({
      ...prev,
      mistakeBank: prev.mistakeBank.map((m) =>
        m.id === mistakeId ? { ...m, mastered: !m.mastered } : m
      )
    }));
  };

  const handleDeleteMistake = (mistakeId) => {
    setState((prev) => ({
      ...prev,
      mistakeBank: prev.mistakeBank.filter((m) => m.id !== mistakeId)
    }));
  };

  const handleAddPeer = (peer) => {
    setState((prev) => ({ ...prev, peers: [...prev.peers, peer] }));
  };

  const handleDeletePeer = (peerId) => {
    setState((prev) => ({ ...prev, peers: prev.peers.filter((p) => p.id !== peerId) }));
  };

  const handleAddGoal = (goal) => {
    setState((prev) => ({ ...prev, goals: [goal, ...prev.goals] }));
  };

  const handleUpdateGoal = (updatedGoal) => {
    setState((prev) => ({
      ...prev,
      goals: prev.goals.map((g) => (g.id === updatedGoal.id ? updatedGoal : g))
    }));
  };

  const handleDeleteGoal = (goalId) => {
    setState((prev) => ({ ...prev, goals: prev.goals.filter((g) => g.id !== goalId) }));
  };

  const handleAddPrintableDoc = (doc) => {
    setState((prev) => ({ ...prev, printableDocs: [doc, ...prev.printableDocs] }));
  };

  const handleUpdatePrintableDoc = (updatedDoc) => {
    setState((prev) => ({
      ...prev,
      printableDocs: prev.printableDocs.map((d) => (d.id === updatedDoc.id ? updatedDoc : d))
    }));
  };

  const handleDeletePrintableDoc = (docId) => {
    setState((prev) => ({
      ...prev,
      printableDocs: prev.printableDocs.filter((d) => d.id !== docId)
    }));
  };

  const handleCompleteLesson = (lesson) => {
    const now = new Date();
    const iso = formatDateISO(now);
    const timeStrNow = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    setState((prev) => {
      const prevCompleted = prev.completedLessons || [];
      const nextCompleted = prevCompleted.includes(lesson.id)
        ? prevCompleted
        : [...prevCompleted, lesson.id];
      const existingRec = prev.attendance[iso];
      return {
        ...prev,
        completedLessons: nextCompleted,
        attendance: {
          ...prev.attendance,
          [iso]: {
            date: iso,
            status: existingRec?.status && existingRec.status !== 'absent' ? existingRec.status : 'present',
            checkInTime: existingRec?.checkInTime || timeStrNow,
            checkOutTime: timeStrNow,
            minutesStudied: (existingRec?.minutesStudied || 0) + (lesson.durationMin || 15),
            lateMinutes: existingRec?.lateMinutes || 0,
            method: existingRec?.method || 'lesson',
            note: `រៀនចប់៖ ${lesson.title}`
          }
        }
      };
    });
  };

  const handleToggleFlashcardMastered = (cardId) => {
    setState((prev) => {
      const curr = prev.masteredCards || [];
      const next = curr.includes(cardId) ? curr.filter((id) => id !== cardId) : [...curr, cardId];
      return { ...prev, masteredCards: next };
    });
  };

  const handleRateSrsCard = (cardId, srsData, rating) => {
    setState((prev) => {
      const mastered = prev.masteredCards || [];
      const nextMastered =
        rating === 'easy' && !mastered.includes(cardId) ? [...mastered, cardId] : mastered;
      return {
        ...prev,
        masteredCards: nextMastered,
        srsProgress: {
          ...(prev.srsProgress || {}),
          [cardId]: srsData
        }
      };
    });
  };

  const handleAddCustomWord = (wordItem, alsoAddToPrint = true) => {
    setState((prev) => {
      const existingCustom = prev.customWords || [];
      const dupCustom = existingCustom.some(
        (w) => w.en.toLowerCase() === wordItem.en.toLowerCase()
      );
      const nextCustom = dupCustom ? existingCustom : [wordItem, ...existingCustom];

      let nextDocs = prev.printableDocs || [];
      if (alsoAddToPrint) {
        if (nextDocs.length === 0) {
          nextDocs = [
            {
              id: `doc-${Date.now()}`,
              title: 'វាក្យសព្ទផ្ទាល់ខ្លួនសម្រាប់ Print A4',
              subtitle: 'ពាក្យដែលអ្នកបានកត់ចូលពីបន្ទប់រៀន និងអត្ថបទអាន',
              category: 'vocab',
              layout: 'table',
              updatedAt: formatDateISO(new Date()),
              items: [{ id: `vi-${Date.now()}`, ...wordItem, checked: false }]
            }
          ];
        } else {
          const first = nextDocs[0];
          const dupDoc = first.items.some(
            (i) => i.en.toLowerCase() === wordItem.en.toLowerCase()
          );
          if (!dupDoc) {
            nextDocs = [
              {
                ...first,
                updatedAt: formatDateISO(new Date()),
                items: [{ id: `vi-${Date.now()}`, ...wordItem, checked: false }, ...first.items]
              },
              ...nextDocs.slice(1)
            ];
          }
        }
      }

      return {
        ...prev,
        customWords: nextCustom,
        printableDocs: nextDocs
      };
    });
  };

  const handleSolvePuzzle = (puzzleId) => {
    setState((prev) => {
      const curr = prev.solvedPuzzles || [];
      if (curr.includes(puzzleId)) return prev;
      return { ...prev, solvedPuzzles: [...curr, puzzleId] };
    });
  };

  const handleCompleteReader = (readerId) => {
    setState((prev) => {
      const curr = prev.completedReaders || [];
      if (curr.includes(readerId)) return prev;
      return { ...prev, completedReaders: [...curr, readerId] };
    });
  };

  const handleSaveWritingEntry = (entry) => {
    setState((prev) => ({
      ...prev,
      writingJournal: [entry, ...(prev.writingJournal || [])]
    }));
  };

  const handleDeleteWritingEntry = (entryId) => {
    setState((prev) => ({
      ...prev,
      writingJournal: (prev.writingJournal || []).filter((e) => e.id !== entryId)
    }));
  };

  const handleExportVocabToPrint = (vocabItem) => {
    setState((prev) => {
      const docs = prev.printableDocs || [];
      if (docs.length === 0) {
        return {
          ...prev,
          printableDocs: [
            {
              id: `doc-${Date.now()}`,
              title: 'វាក្យសព្ទរៀនប្រចាំថ្ងៃ (ពីបន្ទប់រៀន)',
              subtitle: 'ពាក្យដែលបានផ្ញើចេញពីមេរៀនសម្រាប់ព្រីនមើលខាងក្រៅ',
              category: 'vocab',
              layout: 'table',
              updatedAt: formatDateISO(new Date()),
              items: [{ id: `vi-${Date.now()}`, ...vocabItem, checked: false }]
            }
          ]
        };
      }
      const firstDoc = docs[0];
      const exists = firstDoc.items.some(
        (i) => i.en.toLowerCase() === vocabItem.en.toLowerCase()
      );
      if (exists) return prev;
      const updatedFirst = {
        ...firstDoc,
        updatedAt: formatDateISO(new Date()),
        items: [...firstDoc.items, { id: `vi-${Date.now()}`, ...vocabItem, checked: false }]
      };
      return {
        ...prev,
        printableDocs: [updatedFirst, ...docs.slice(1)]
      };
    });
  };

  const handleStartFresh = () => {
    const fresh = createInitialState();
    setState({
      ...fresh,
      attendance: {},
      examHistory: [],
      mistakeBank: [],
      completedLessons: [],
      masteredCards: [],
      srsProgress: {},
      customWords: [],
      solvedPuzzles: [],
      completedReaders: [],
      writingJournal: []
    });
  };

  const handleResetDemo = () => {
    setState(createInitialState());
  };

  const currentNav = NAV_ITEMS.find((n) => n.id === activeTab) || NAV_ITEMS[0];
  const hasLiveTimer = studySession.running || elapsedSec > 0;
  const isSecondaryPage = MORE_TAB_IDS.includes(activeTab);

  return (
    <div
      className="min-h-screen flex bg-[#F5F7FB] text-slate-900"
      style={{ '--app-timer-h': hasLiveTimer ? '40px' : '0px' }}
    >
      {/* Desktop Sidebar (hidden on print) */}
      <aside className="no-print hidden lg:flex lg:flex-col lg:w-68 bg-white border-r border-slate-200/90 fixed inset-y-0 left-0 z-30">
        {/* Brand */}
        <div className="p-5 border-b border-slate-100 space-y-3.5">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-xl text-white flex items-center justify-center shadow-sm transition ${
                activeLang === 'zh'
                  ? 'bg-gradient-to-br from-red-600 to-rose-600 shadow-red-600/25'
                  : 'bg-gradient-to-br from-blue-600 to-indigo-600 shadow-blue-600/25'
              }`}
            >
              <BookOpenCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="font-extrabold text-slate-900 tracking-tight leading-tight">
                LangTrack <span className={activeLang === 'zh' ? 'text-red-600' : 'text-blue-600'}>Pro</span>
              </div>
              <div className="text-[11px] text-slate-500">រៀនភាសាអង់គ្លេស & ភាសាចិន</div>
            </div>
          </div>

          {/* Clean 2-Language Switcher Pill */}
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-xl">
            <button
              onClick={() => setActiveLang('en')}
              className={`py-1.5 px-2 rounded-lg text-xs font-extrabold transition cursor-pointer ${
                activeLang === 'en'
                  ? 'bg-white text-blue-700 shadow-xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              EN អង់គ្លេស
            </button>
            <button
              onClick={() => setActiveLang('zh')}
              className={`py-1.5 px-2 rounded-lg text-xs font-extrabold transition cursor-pointer ${
                activeLang === 'zh'
                  ? 'bg-white text-red-600 shadow-xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              中文 ភាសាចិន
            </button>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 p-3.5 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            const activeCls =
              activeLang === 'zh'
                ? 'bg-red-600 text-white shadow-sm shadow-red-600/20'
                : 'bg-blue-600 text-white shadow-sm shadow-blue-600/20';
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left transition cursor-pointer ${
                  active
                    ? activeCls
                    : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
                }`}
              >
                <Icon className={`w-5 h-5 shrink-0 ${active ? 'text-white' : 'text-slate-400'}`} />
                <div>
                  <div className="text-xs font-bold leading-snug">
                    {item.id === 'learn'
                      ? activeLang === 'zh'
                        ? 'បន្ទប់រៀនចិន (HSK)'
                        : 'បន្ទប់រៀនអង់គ្លេស'
                      : item.label}
                  </div>
                  <div className={`text-[10px] ${active ? 'text-white/80' : 'text-slate-400'}`}>
                    {item.sub}
                  </div>
                </div>
              </button>
            );
          })}
        </nav>

        {/* Bottom Compact Profile Rank Card */}
        <div className="p-4 border-t border-slate-100">
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800 truncate">{state.profile.name}</span>
              <span
                className="text-[10px] font-extrabold px-2 py-0.5 rounded-full"
                style={{ backgroundColor: stats.tier.bg, color: stats.tier.color }}
              >
                #{stats.yourRank} • {stats.tier.name}
              </span>
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono-num">
              <span className="flex items-center gap-1 text-amber-600 font-bold">
                <Flame className="w-3.5 h-3.5" /> {stats.streak} ថ្ងៃ
              </span>
              <span className="font-bold text-slate-700">{stats.totalXp} XP</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Slide-Up "More" Bottom Sheet (hidden on desktop & print) */}
      {moreSheetOpen && (
        <div className="no-print fixed inset-0 z-50 lg:hidden flex flex-col justify-end">
          <div
            className="fixed inset-0 bg-slate-900/45 backdrop-blur-xs"
            onClick={() => setMoreSheetOpen(false)}
          />
          <div className="relative z-10 bg-white rounded-t-3xl shadow-2xl px-5 pt-3 pb-6 safe-bottom animate-sheet-up max-h-[85vh] overflow-y-auto">
            {/* Drag Handle */}
            <div className="w-11 h-1.5 rounded-full bg-slate-200 mx-auto mb-4" />

            {/* Profile & Rank Mini Header */}
            <div className="flex items-center justify-between gap-3 mb-4 pb-3.5 border-b border-slate-100">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`w-10 h-10 rounded-2xl text-white flex items-center justify-center shrink-0 ${
                    activeLang === 'zh'
                      ? 'bg-gradient-to-br from-red-600 to-rose-600'
                      : 'bg-gradient-to-br from-blue-600 to-indigo-600'
                  }`}
                >
                  <BookOpenCheck className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-extrabold text-slate-900 truncate">{state.profile.name}</div>
                  <div className="flex items-center gap-2 text-[11px] font-mono-num text-slate-500">
                    <span className="font-bold text-slate-700">#{stats.yourRank} • {stats.tier.name}</span>
                    <span>•</span>
                    <span className="text-amber-600 font-bold flex items-center gap-0.5">
                      <Flame className="w-3 h-3" /> {stats.streak}d
                    </span>
                    <span>•</span>
                    <span>{stats.totalXp} XP</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setMoreSheetOpen(false)}
                className="p-2 rounded-xl bg-slate-100 text-slate-500 hover:bg-slate-200 cursor-pointer"
                aria-label="បិទ"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Secondary Destinations Grid */}
            <div className="grid grid-cols-2 gap-2.5 mb-4">
              {[
                {
                  id: 'analytics',
                  label: 'វិភាគលម្អិត',
                  desc: 'ក្រាហ្វ • រ៉ាដា • ២៨ ថ្ងៃ',
                  icon: BarChart3,
                  tint: 'bg-indigo-50 text-indigo-600'
                },
                {
                  id: 'ranking',
                  label: 'ចំណាត់ថ្នាក់ & គោលដៅ',
                  desc: 'តាមទាន់មិត្តភក្ដិ',
                  icon: Trophy,
                  tint: 'bg-amber-50 text-amber-600'
                },
                {
                  id: 'print',
                  label: 'ឯកសារ Print A4',
                  desc: 'ក្រដាសមើលខាងក្រៅ',
                  icon: Printer,
                  tint: 'bg-slate-100 text-slate-700'
                },
                {
                  id: 'settings',
                  label: 'ការកំណត់ & Backup',
                  desc: 'ឈ្មោះ • កាលវិភាគ',
                  icon: Settings,
                  tint: 'bg-blue-50 text-blue-600'
                }
              ].map((tile) => {
                const TileIcon = tile.icon;
                const isActive = activeTab === tile.id;
                return (
                  <button
                    key={tile.id}
                    onClick={() => {
                      setActiveTab(tile.id);
                      setMoreSheetOpen(false);
                    }}
                    className={`p-3.5 rounded-2xl border text-left transition active:scale-[0.98] cursor-pointer ${
                      isActive
                        ? activeLang === 'zh'
                          ? 'bg-red-50/70 border-red-300 ring-1 ring-red-200'
                          : 'bg-blue-50/70 border-blue-300 ring-1 ring-blue-200'
                        : 'bg-white border-slate-200/80 hover:bg-slate-50'
                    }`}
                  >
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-2 ${tile.tint}`}>
                      <TileIcon className="w-4 h-4" />
                    </div>
                    <div className="text-xs font-extrabold text-slate-900">{tile.label}</div>
                    <div className="text-[10px] text-slate-500 mt-0.5">{tile.desc}</div>
                  </button>
                );
              })}
            </div>

            {/* Quick Utilities Row: Sync & Study Alarm Toggle */}
            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={() => {
                  setMoreSheetOpen(false);
                  setSyncModalOpen(true);
                }}
                className="flex items-center justify-between gap-2 px-3.5 py-3 rounded-2xl bg-emerald-50 border border-emerald-200/80 text-emerald-800 active:scale-[0.98] transition cursor-pointer"
              >
                <span className="flex items-center gap-2 text-xs font-extrabold">
                  <Cloud className="w-4 h-4 text-emerald-600" />
                  Sync ឧបករណ៍
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-white text-emerald-700">
                  {cloudStatus.configured && syncCode ? 'ON' : 'QR'}
                </span>
              </button>

              <button
                onClick={() =>
                  handleUpdateProfile({
                    ...state.profile,
                    alarmEnabled: state.profile.alarmEnabled === false
                  })
                }
                className={`flex items-center justify-between gap-2 px-3.5 py-3 rounded-2xl border active:scale-[0.98] transition cursor-pointer ${
                  state.profile.alarmEnabled === false
                    ? 'bg-slate-50 border-slate-200 text-slate-600'
                    : 'bg-amber-50 border-amber-200/80 text-amber-800'
                }`}
              >
                <span className="flex items-center gap-2 text-xs font-extrabold">
                  {state.profile.alarmEnabled === false ? (
                    <BellOff className="w-4 h-4 text-slate-400" />
                  ) : (
                    <BellRing className="w-4 h-4 text-amber-600" />
                  )}
                  ដាស់តឿន
                </span>
                <span
                  className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                    state.profile.alarmEnabled === false
                      ? 'bg-slate-200 text-slate-600'
                      : 'bg-amber-500 text-white'
                  }`}
                >
                  {state.profile.alarmEnabled === false ? 'បិទ' : 'បើក'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-68 min-w-0 flex flex-col">
        {/* Top Bar — Ultra-clean on Mobile, Full controls on Desktop (hidden on print) */}
        <header className="no-print sticky top-0 z-20 h-14 lg:h-16 flex items-center bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-3.5 sm:px-6">
          <div className="w-full max-w-7xl mx-auto flex items-center justify-between gap-2.5">
            {/* Left: Crisp Back Button on secondary mobile pages, Brand Icon on main tabs */}
            <div className="flex items-center gap-2.5 min-w-0">
              {isSecondaryPage ? (
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className="lg:hidden px-2.5 h-8 rounded-xl bg-slate-900 text-white text-xs font-bold flex items-center gap-1 shrink-0 shadow-xs active:scale-95 transition cursor-pointer"
                  aria-label="ត្រឡប់ទៅទំព័រដើម"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>ត្រឡប់</span>
                </button>
              ) : (
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className={`lg:hidden w-8 h-8 rounded-xl text-white flex items-center justify-center shrink-0 shadow-xs cursor-pointer ${
                    activeLang === 'zh'
                      ? 'bg-gradient-to-br from-red-600 to-rose-600'
                      : 'bg-gradient-to-br from-blue-600 to-indigo-600'
                  }`}
                  aria-label="ទំព័រដើម"
                >
                  <BookOpenCheck className="w-4 h-4" />
                </button>
              )}
              <div className="min-w-0">
                <h1 className="text-[15px] sm:text-lg font-extrabold text-slate-900 leading-tight truncate">
                  {activeTab === 'learn'
                    ? activeLang === 'zh'
                      ? 'រៀនភាសាចិន (HSK)'
                      : 'រៀនភាសាអង់គ្លេស'
                    : (
                      <>
                        <span className="sm:hidden">{currentNav.mobileTitle || currentNav.label}</span>
                        <span className="hidden sm:inline">{currentNav.label}</span>
                      </>
                    )}
                </h1>
                <p className="text-[11px] text-slate-500 hidden lg:block">
                  ថ្ងៃ{dayLabel.full} ({todayIso}) • ម៉ោងរៀនថ្ងៃនេះ៖{' '}
                  {todaySlot.enabled ? `${todaySlot.startTime}–${todaySlot.endTime}` : 'ថ្ងៃសម្រាក'}
                </p>
              </div>
            </div>

            {/* Right: Clean Compact Controls */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {/* Mobile Language Switcher Pill */}
              <div className="flex lg:hidden items-center p-0.5 bg-slate-100 rounded-xl border border-slate-200/80">
                <button
                  onClick={() => setActiveLang('en')}
                  className={`px-2 py-1 rounded-lg text-[11px] font-extrabold transition cursor-pointer ${
                    activeLang === 'en' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600'
                  }`}
                >
                  EN
                </button>
                <button
                  onClick={() => setActiveLang('zh')}
                  className={`px-2 py-1 rounded-lg text-[11px] font-extrabold transition cursor-pointer ${
                    activeLang === 'zh' ? 'bg-red-600 text-white shadow-xs' : 'text-slate-600'
                  }`}
                >
                  中文
                </button>
              </div>

              {/* Quick Sound Test / Live Playing Indicator Button */}
              <button
                onClick={() => {
                  if (audioStatus.playing) {
                    stopSpeaking();
                  } else if (activeLang === 'zh') {
                    speakChinese('你好！你的中文声音非常清楚。加油！', 0.92);
                  } else {
                    speakEnglish('Hello! Your English audio is working clearly.', 0.95);
                  }
                }}
                title={
                  audioStatus.playing
                    ? 'កំពុងចាក់សំឡេង (ចុចដើម្បីឈប់)'
                    : activeLang === 'zh'
                    ? 'សាកល្បងសំឡេងភាសាចិន'
                    : 'សាកល្បងសំឡេងអង់គ្លេស'
                }
                className={`p-2 rounded-xl border transition cursor-pointer flex items-center justify-center ${
                  audioStatus.playing
                    ? 'bg-emerald-600 border-emerald-600 text-white animate-pulse'
                    : activeLang === 'zh'
                    ? 'bg-red-50 border-red-200 text-red-600 hover:bg-red-100'
                    : 'bg-blue-50 border-blue-200 text-blue-600 hover:bg-blue-100'
                }`}
              >
                <Volume2 className="w-4 h-4" />
              </button>

              {/* Cross-Device Sync Button */}
              <button
                onClick={() => setSyncModalOpen(true)}
                title="Sync ទិន្នន័យ កុំព្យូទ័រ ⇄ ទូរសព្ទ"
                className={`relative p-2 sm:px-2.5 sm:py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                  cloudStatus.configured && syncCode
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Cloud className="w-4 h-4" />
                <span className="hidden sm:inline">Sync</span>
                {cloudStatus.configured && syncCode && (
                  <span className="sm:hidden absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500" />
                )}
              </button>

              {/* Desktop-only Alarm Quick Toggle Bell */}
              <button
                onClick={() =>
                  handleUpdateProfile({
                    ...state.profile,
                    alarmEnabled: state.profile.alarmEnabled === false
                  })
                }
                title={
                  state.profile.alarmEnabled === false
                    ? 'ដាស់តឿនម៉ោងរៀនកំពុងបិទ (ចុចដើម្បីបើក)'
                    : 'ដាស់តឿនម៉ោងរៀនកំពុងបើក (5 នាទីមុនម៉ោង)'
                }
                className={`hidden lg:flex p-2 rounded-xl border transition cursor-pointer ${
                  state.profile.alarmEnabled === false
                    ? 'bg-slate-100 border-slate-200 text-slate-400'
                    : 'bg-amber-50 border-amber-200 text-amber-600 hover:bg-amber-100'
                }`}
              >
                {state.profile.alarmEnabled === false ? (
                  <BellOff className="w-4 h-4" />
                ) : (
                  <BellRing className="w-4 h-4" />
                )}
              </button>

              {/* Desktop-only Live Clock Pill */}
              <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-mono-num font-bold">
                <Clock className="w-3.5 h-3.5 text-slate-500" />
                {timeStr}
              </div>

              {/* Desktop-only Today Check-in Status / Quick Jump */}
              {todayRec && (todayRec.status === 'present' || todayRec.status === 'late') ? (
                <button
                  onClick={() => setActiveTab('attendance')}
                  className="hidden lg:flex px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold items-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  បានចូលរៀន ({todayRec.minutesStudied}m)
                </button>
              ) : (
                <button
                  onClick={() => setActiveTab('attendance')}
                  className="hidden lg:flex px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold items-center gap-1.5 shadow-xs transition cursor-pointer"
                >
                  <QrCode className="w-3.5 h-3.5" />
                  ស្គេនចូលរៀន
                </button>
              )}
            </div>
          </div>
        </header>

        {/* Sleek Dedicated Live Study Timer Strip (Never crowds mobile header!) */}
        {hasLiveTimer && (
          <div className="no-print sticky top-14 lg:top-16 z-20 h-10 flex items-center bg-slate-900 text-white px-4 sm:px-6 shadow-sm">
            <div className="w-full max-w-7xl mx-auto flex items-center justify-between gap-3">
              <button
                onClick={() => setActiveTab('attendance')}
                className="flex items-center gap-2 text-xs cursor-pointer"
                title="ចុចដើម្បីមើលកម្មវិធីកំណត់ម៉ោង"
              >
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    studySession.running ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
                  }`}
                />
                <span className="text-slate-300 font-semibold">
                  {studySession.running ? 'កំពុងរាប់ម៉ោងរៀន' : 'ផ្អាកម៉ោងបណ្ដោះអាសន្ន'}
                </span>
                <span className="font-mono-num font-extrabold text-sm text-white">
                  {String(Math.floor(elapsedSec / 60)).padStart(2, '0')}:
                  {String(elapsedSec % 60).padStart(2, '0')}
                </span>
              </button>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={handleToggleTimer}
                  className="px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                >
                  {studySession.running ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                  {studySession.running ? 'ផ្អាក' : 'បន្ត'}
                </button>
                {elapsedSec >= 5 && (
                  <button
                    onClick={handleSaveTimerSession}
                    className="px-2.5 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Save className="w-3 h-3" />
                    រក្សាទុក
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Page Body (extra bottom padding on mobile for native Bottom Tab Bar) */}
        <main className="flex-1 px-3.5 pt-4 pb-24 sm:px-6 sm:pt-5 lg:pb-8">
          <div className="max-w-7xl mx-auto space-y-4">
            {/* Global Toast Notice */}
            {toastMsg && (
              <div className="no-print rounded-2xl bg-emerald-600 text-white px-4 py-3 text-xs font-bold shadow-md flex items-center justify-between">
                <span>{toastMsg}</span>
                <button onClick={() => setToastMsg(null)} className="opacity-80 hover:opacity-100 cursor-pointer">
                  បិទ
                </button>
              </div>
            )}

            {/* Study Alarm Banner */}
            {alarmBanner && (
              <div className="no-print rounded-2xl bg-amber-500 text-white p-4 shadow-lg flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <BellRing className="w-5 h-5 shrink-0 mt-0.5 animate-bounce" />
                  <div>
                    <div className="text-sm font-extrabold">{alarmBanner.title}</div>
                    <div className="text-xs text-amber-50 mt-0.5">{alarmBanner.message}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setAlarmBanner(null);
                      setActiveTab('attendance');
                    }}
                    className="px-3.5 py-1.5 rounded-xl bg-white text-amber-800 text-xs font-bold hover:bg-amber-50 cursor-pointer"
                  >
                    ស្គេនចូលរៀនឥឡូវ
                  </button>
                  <button
                    onClick={() => setAlarmBanner(null)}
                    className="px-2.5 py-1.5 rounded-xl bg-amber-600/70 text-white text-xs font-semibold hover:bg-amber-700 cursor-pointer"
                  >
                    បិទ
                  </button>
                </div>
              </div>
            )}

            {/* Auto-Absent Alert Banner */}
            {autoAbsentNotice.length > 0 && (
              <div className="no-print rounded-2xl bg-rose-50 border border-rose-200 p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-start gap-2.5 text-rose-900">
                  <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <div className="font-bold">
                      ប្រព័ន្ធបានកត់ «អវត្តមាន» ដោយស្វ័យប្រវត្តិចំនួន {autoAbsentNotice.length} ថ្ងៃដែលរំលងម៉ោងរៀន៖{' '}
                      <span className="font-mono-num">{autoAbsentNotice.join(', ')}</span>
                    </div>
                    <div className="text-rose-700 mt-0.5">
                      បើថ្ងៃនោះអ្នកមានធុរៈចាំបាច់ អ្នកអាចចូលប្រតិទិនវត្តមានដើម្បីប្ដូរជា «សុំច្បាប់» ឬកត់ម៉ោងសងវិញបាន។
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setAutoAbsentNotice([]);
                      setActiveTab('attendance');
                    }}
                    className="px-3 py-1.5 rounded-xl bg-rose-600 text-white text-xs font-bold cursor-pointer"
                  >
                    ពិនិត្យប្រតិទិន
                  </button>
                  <button
                    onClick={() => setAutoAbsentNotice([])}
                    className="text-xs font-semibold text-rose-700 hover:underline cursor-pointer"
                  >
                    យល់ព្រម
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'dashboard' && (
              <DashboardView
                state={state}
                stats={stats}
                activeLang={activeLang}
                onNavigate={setActiveTab}
                onResumeLastStudy={handleResumeLastStudy}
                onOpenSync={() => setSyncModalOpen(true)}
              />
            )}
            {activeTab === 'analytics' && (
              <AnalyticsView state={state} stats={stats} onNavigate={setActiveTab} />
            )}
            {activeTab === 'learn' && activeLang === 'en' && (
              <LearnView
                state={state}
                resumeTarget={resumeTarget}
                onTrackLastStudy={handleTrackLastStudy}
                onCompleteLesson={handleCompleteLesson}
                onToggleFlashcardMastered={handleToggleFlashcardMastered}
                onRateSrsCard={handleRateSrsCard}
                onAddCustomWord={handleAddCustomWord}
                onSolvePuzzle={handleSolvePuzzle}
                onCompleteReader={handleCompleteReader}
                onSaveWritingEntry={handleSaveWritingEntry}
                onDeleteWritingEntry={handleDeleteWritingEntry}
                onExportVocabToPrint={handleExportVocabToPrint}
                onOpenPrintTemplate={handleOpenPrintTemplate}
                onNavigate={setActiveTab}
              />
            )}
            {activeTab === 'learn' && activeLang === 'zh' && (
              <ChineseLearnView
                state={state}
                resumeTarget={resumeTarget}
                onTrackLastStudy={handleTrackLastStudy}
                onCompleteLesson={handleCompleteLesson}
                onToggleFlashcardMastered={handleToggleFlashcardMastered}
                onRateSrsCard={handleRateSrsCard}
                onAddCustomWord={handleAddCustomWord}
                onSolvePuzzle={handleSolvePuzzle}
                onExportVocabToPrint={handleExportVocabToPrint}
                onOpenPrintTemplate={handleOpenPrintTemplate}
                onNavigate={setActiveTab}
              />
            )}
            {activeTab === 'attendance' && (
              <AttendanceView
                state={state}
                stats={stats}
                studySession={studySession}
                elapsedSec={elapsedSec}
                onStartTimer={handleStartTimer}
                onToggleTimer={handleToggleTimer}
                onResetTimer={handleResetTimer}
                onSetTimerMode={handleSetTimerMode}
                onSetSessionNote={handleSetSessionNote}
                onSaveTimerSession={handleSaveTimerSession}
                onUpdateAttendance={handleUpdateAttendance}
                onUpdateSchedule={handleUpdateSchedule}
                onUpdateProfile={handleUpdateProfile}
                onNavigate={setActiveTab}
              />
            )}
            {activeTab === 'exams' && (
              <ExamsView
                state={state}
                activeLang={activeLang}
                onCompleteExam={handleCompleteExam}
                onToggleMistakeMastered={handleToggleMistakeMastered}
                onDeleteMistake={handleDeleteMistake}
                onLogExternalExam={handleLogExternalExam}
                onNavigate={setActiveTab}
              />
            )}
            {activeTab === 'ranking' && (
              <RankingGoalsView
                state={state}
                stats={stats}
                onAddPeer={handleAddPeer}
                onDeletePeer={handleDeletePeer}
                onAddGoal={handleAddGoal}
                onUpdateGoal={handleUpdateGoal}
                onDeleteGoal={handleDeleteGoal}
              />
            )}
            {activeTab === 'print' && (
              <PrintDocsView
                state={state}
                stats={stats}
                activeLang={activeLang}
                initialTemplateId={printTemplateId}
                onAddPrintableDoc={handleAddPrintableDoc}
                onUpdatePrintableDoc={handleUpdatePrintableDoc}
                onDeletePrintableDoc={handleDeletePrintableDoc}
              />
            )}
            {activeTab === 'settings' && (
              <SettingsView
                state={state}
                onUpdateProfile={handleUpdateProfile}
                onTestAlarm={handleTriggerTestAlarm}
                onImportState={setState}
                onResetDemo={handleResetDemo}
                onStartFresh={handleStartFresh}
              />
            )}
          </div>
        </main>
      </div>

      {/* Native-Style Mobile Bottom Navigation Bar (hidden on desktop & print) */}
      <nav
        aria-label="Mobile Navigation"
        className="no-print lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-lg border-t border-slate-200/90 shadow-[0_-4px_20px_rgba(15,23,42,0.06)] safe-bottom"
      >
        <div className="grid grid-cols-5 items-center max-w-lg mx-auto px-1 pt-1.5 pb-1">
          {[
            { id: 'dashboard', label: 'ទំព័រដើម', icon: Home },
            { id: 'learn', label: 'រៀន', icon: BookOpen },
            { id: 'attendance', label: 'ស្គេន QR', icon: QrCode, isQr: true },
            { id: 'exams', label: 'ប្រឡង', icon: GraduationCap }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id && !moreSheetOpen;
            const checkedInToday =
              tab.isQr && todayRec && (todayRec.status === 'present' || todayRec.status === 'late');
            const activeColor = activeLang === 'zh' ? 'text-red-600' : 'text-blue-600';
            const activePill = activeLang === 'zh' ? 'bg-red-50' : 'bg-blue-50';
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setMoreSheetOpen(false);
                  setActiveTab(tab.id);
                }}
                className={`relative flex flex-col items-center justify-center py-1 rounded-2xl transition active:scale-95 cursor-pointer ${
                  active ? activeColor : 'text-slate-500'
                }`}
              >
                <div
                  className={`relative w-10 h-7 rounded-full flex items-center justify-center transition ${
                    active ? activePill : ''
                  }`}
                >
                  <Icon className={`w-[19px] h-[19px] ${active ? 'stroke-[2.4]' : 'stroke-[1.9]'}`} />
                  {checkedInToday && (
                    <span className="absolute top-0.5 right-1.5 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-white" />
                  )}
                </div>
                <span className={`text-[10px] mt-0.5 leading-tight ${active ? 'font-extrabold' : 'font-semibold'}`}>
                  {tab.label}
                </span>
              </button>
            );
          })}

          {/* 5th Tab: More Sheet (Analytics, Ranking, Print A4, Settings, Alarm) */}
          {(() => {
            const moreActive = moreSheetOpen || MORE_TAB_IDS.includes(activeTab);
            const activeColor = activeLang === 'zh' ? 'text-red-600' : 'text-blue-600';
            const activePill = activeLang === 'zh' ? 'bg-red-50' : 'bg-blue-50';
            return (
              <button
                onClick={() => setMoreSheetOpen((v) => !v)}
                className={`relative flex flex-col items-center justify-center py-1 rounded-2xl transition active:scale-95 cursor-pointer ${
                  moreActive ? activeColor : 'text-slate-500'
                }`}
              >
                <div
                  className={`w-10 h-7 rounded-full flex items-center justify-center transition ${
                    moreActive ? activePill : ''
                  }`}
                >
                  <LayoutGrid className={`w-[19px] h-[19px] ${moreActive ? 'stroke-[2.4]' : 'stroke-[1.9]'}`} />
                </div>
                <span
                  className={`text-[10px] mt-0.5 leading-tight ${moreActive ? 'font-extrabold' : 'font-semibold'}`}
                >
                  ផ្សេងៗ
                </span>
              </button>
            );
          })()}
        </div>
      </nav>

      {/* Cross-Device Sync Modal (QR / Link + Auto Cloud Sync) */}
      <SyncModal
        isOpen={syncModalOpen}
        onClose={() => setSyncModalOpen(false)}
        state={state}
        syncCode={syncCode}
        cloudStatus={cloudStatus}
        onSaveSyncCode={handleSaveSyncCode}
        onCloudPush={handleCloudPushNow}
        onCloudPull={handleCloudPullNow}
        onMergeIncomingState={handleMergeIncomingState}
      />
    </div>
  );
}
