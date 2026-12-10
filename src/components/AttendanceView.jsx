import React, { useState, useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import jsQR from 'jsqr';
import {
  QrCode,
  Camera,
  CameraOff,
  CheckCircle2,
  Clock,
  AlertCircle,
  Play,
  Pause,
  RotateCcw,
  Save,
  Calendar as CalendarIcon,
  Upload,
  Sparkles,
  Printer,
  Edit3,
  XCircle,
  FileCheck2,
  Timer,
  BookOpen
} from 'lucide-react';
import { DAY_LABELS_KM, formatDateISO } from '../data/defaultData';
import { getScheduleForDate, parseTimeToMinutes, playChime } from '../utils/analytics';

export default function AttendanceView({
  state,
  stats,
  studySession,
  elapsedSec,
  onStartTimer,
  onToggleTimer,
  onResetTimer,
  onSetTimerMode,
  onSetSessionNote,
  onSaveTimerSession,
  onUpdateAttendance,
  onUpdateSchedule,
  onUpdateProfile,
  onNavigate
}) {
  const todayIso = formatDateISO(new Date());
  const todayDate = new Date();
  const todaySlot = getScheduleForDate(state.schedule, todayDate);
  const todayRec = state.attendance[todayIso];

  // Global timer aliases
  const timerMode = studySession?.mode || 'target';
  const timerRunning = Boolean(studySession?.running);
  const sessionNote = studySession?.note || '';

  // QR generation
  const [qrDataUrl, setQrDataUrl] = useState('');
  const qrPayload = `ENGT-CHECKIN|${state.profile.qrSecretToken}|${todayIso}`;

  useEffect(() => {
    QRCode.toDataURL(qrPayload, {
      width: 240,
      margin: 2,
      color: { dark: '#0F172A', light: '#FFFFFF' }
    })
      .then(setQrDataUrl)
      .catch(() => {});
  }, [qrPayload]);

  // Camera QR Scanner state
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const [scanningAnim, setScanningAnim] = useState(false);
  const [scanFeedback, setScanFeedback] = useState(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const rafRef = useRef(null);

  // Schedule editing state
  const [editingSchedule, setEditingSchedule] = useState(false);
  const [draftSchedule, setDraftSchedule] = useState(state.schedule);

  // Calendar month view
  const [calMonth, setCalMonth] = useState(() => new Date(todayDate.getFullYear(), todayDate.getMonth(), 1));
  const [selectedDayIso, setSelectedDayIso] = useState(todayIso);
  const [manualStatus, setManualStatus] = useState('present');
  const [manualMinutes, setManualMinutes] = useState(60);
  const [manualNote, setManualNote] = useState('');

  useEffect(() => {
    setDraftSchedule(state.schedule);
  }, [state.schedule]);

  useEffect(() => {
    const rec = state.attendance[selectedDayIso];
    if (rec) {
      setManualStatus(rec.status);
      setManualMinutes(rec.minutesStudied || 0);
      setManualNote(rec.note || '');
    } else {
      setManualStatus('present');
      setManualMinutes(todaySlot.targetMinutes || 60);
      setManualNote('');
    }
  }, [selectedDayIso, state.attendance, todaySlot.targetMinutes]);

  // Attach video stream reliably on mobile (iOS Safari / Android Chrome) once <video> mounts
  useEffect(() => {
    if (!cameraActive || !streamRef.current) return;
    let cancelled = false;
    const video = videoRef.current;
    if (video) {
      video.srcObject = streamRef.current;
      video.setAttribute('playsinline', 'true');
      video.muted = true;
      video
        .play()
        .then(() => {
          if (!cancelled) scanVideoFrame();
        })
        .catch(() => {
          if (!cancelled) {
            setCameraError('មិនអាចចាក់រូបភាពកាមេរ៉ាបាន — សូមប្រើប៊ូតុង "ស្គេន QR ចូលរៀនឥឡូវនេះ" ឬ Upload រូប QR។');
            stopCamera();
          }
        });
    }
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cameraActive]);

  // Cleanup camera on unmount
  useEffect(() => {
    return () => stopCamera();
  }, []);

  const stopCamera = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  const performCheckIn = (method = 'qr', customNote = '') => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const nowTimeStr = `${hh}:${mm}`;

    const nowMins = now.getHours() * 60 + now.getMinutes();
    const schedStartMins = parseTimeToMinutes(todaySlot.startTime);
    const grace = Number(state.profile.gracePeriodMinutes || 10);

    let status = 'present';
    let lateMinutes = 0;

    if (todaySlot.enabled && nowMins > schedStartMins + grace) {
      status = 'late';
      lateMinutes = nowMins - schedStartMins;
    }

    const existing = state.attendance[todayIso];
    onUpdateAttendance(todayIso, {
      date: todayIso,
      status: existing?.status === 'present' ? 'present' : status,
      checkInTime: existing?.checkInTime || nowTimeStr,
      checkOutTime: existing?.checkOutTime || null,
      minutesStudied: existing?.minutesStudied || 0,
      lateMinutes: existing?.status === 'present' ? 0 : lateMinutes,
      method,
      note: customNote || existing?.note || `ស្គេនចូលរៀន (${todaySlot.focus})`
    });

    playChime('success');
    setScanFeedback({
      type: status === 'present' ? 'success' : 'late',
      title:
        status === 'present'
          ? `ស្គេនចូលរៀនទាន់ម៉ោង! (${nowTimeStr})`
          : `ស្គេនចូលរៀនជោគជ័យ — ចូលយឺត ${lateMinutes} នាទី (${nowTimeStr})`,
      subtitle:
        status === 'present'
          ? 'ទទួលបាន +50 XP! ម៉ោងរៀនបានចាប់ផ្ដើមរត់ជាប់ជានិច្ច — អ្នកអាចចុចទៅ «បន្ទប់រៀន» ឬ «ប្រឡង» ម៉ោងនឹងបន្តរាប់ជារៀងរហូត!'
          : 'ទទួលបាន +25 XP — ម៉ោងរៀនកំពុងរត់ជាប់លើរបារខាងលើ អ្នកអាចចូលរៀនមេរៀនភ្លាមៗបាន!'
    });
    onStartTimer();
  };

  const startCameraScanner = async () => {
    setCameraError('');
    setScanFeedback(null);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraError('Browser នេះមិនគាំទ្រកាមេរ៉ាទេ — សូមប្រើប៊ូតុង "ស្គេនចូលរហ័ស" ឬ Upload រូប QR។');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: 'environment' },
          width: { ideal: 1280 },
          height: { ideal: 720 }
        },
        audio: false
      });
      streamRef.current = stream;
      setCameraActive(true);
    } catch {
      setCameraError('មិនអាចបើកកាមេរ៉ាបាន (មិនមានកាមេរ៉ា ឬមិនទាន់អនុញ្ញាត Camera) — ប្រើប៊ូតុង "ស្គេន QR ចូលរៀនឥឡូវនេះ" ជំនួសបាន!');
    }
  };

  const scanVideoFrame = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || !streamRef.current) return;
    if (video.readyState === video.HAVE_ENOUGH_DATA && video.videoWidth > 0) {
      // Downscale to max 540px wide for fast, smooth mobile QR decoding
      const scale = Math.min(1, 540 / video.videoWidth);
      canvas.width = Math.round(video.videoWidth * scale);
      canvas.height = Math.round(video.videoHeight * scale);
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const code = jsQR(imageData.data, imageData.width, imageData.height, {
        inversionAttempts: 'attemptBoth'
      });
      if (code && code.data) {
        if (code.data.startsWith('ENGT-CHECKIN')) {
          stopCamera();
          performCheckIn('qr-camera', 'ស្គេន QR តាមកាមេរ៉ាផ្ទាល់');
          return;
        } else {
          setCameraError('រកឃើញ QR ផ្សេង (មិនមែន QR របស់ EnglishTrack Pro) — សូមដាក់ QR របស់កម្មវិធីនេះ!');
        }
      }
    }
    rafRef.current = requestAnimationFrame(scanVideoFrame);
  };

  const handleUploadQrImage = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, 900 / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const decoded = jsQR(imgData.data, imgData.width, imgData.height, {
          inversionAttempts: 'attemptBoth'
        });
        if (decoded && decoded.data.startsWith('ENGT-CHECKIN')) {
          performCheckIn('qr-upload', 'ស្គេនចូលពីរូបភាព QR');
        } else {
          setScanFeedback({
            type: 'error',
            title: 'មិនមែនជា QR Code របស់ប្រព័ន្ធនេះទេ',
            subtitle: 'សូមប្រើរូប QR ដែលទាញយក ឬព្រីនចេញពី EnglishTrack Pro។'
          });
        }
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleInstantQrScan = () => {
    setScanningAnim(true);
    setScanFeedback(null);
    setTimeout(() => {
      setScanningAnim(false);
      performCheckIn('qr', 'ស្គេន QR ចូលរៀនប្រចាំថ្ងៃ');
    }, 700);
  };

  const handleLogStudyTimer = () => {
    const minsAdded = onSaveTimerSession();
    if (minsAdded > 0) {
      setScanFeedback({
        type: 'success',
        title: `បានរក្សាទុកម៉ោងរៀន +${minsAdded} នាទី!`,
        subtitle: `សរុបថ្ងៃនេះ៖ ${(todayRec?.minutesStudied || 0) + minsAdded} នាទី (+${Math.round(minsAdded * 0.8)} XP)`
      });
    }
  };

  const handleQuickAddMinutes = (mins) => {
    const existing = state.attendance[todayIso];
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    onUpdateAttendance(todayIso, {
      date: todayIso,
      status: existing?.status && existing.status !== 'absent' ? existing.status : 'present',
      checkInTime: existing?.checkInTime || timeStr,
      checkOutTime: timeStr,
      minutesStudied: (existing?.minutesStudied || 0) + mins,
      lateMinutes: existing?.lateMinutes || 0,
      method: existing?.method || 'manual',
      note: sessionNote || existing?.note || `រៀនបន្ថែម ${mins} នាទី`
    });
    playChime('success');
  };

  const handleSaveManualDay = () => {
    const existing = state.attendance[selectedDayIso];
    onUpdateAttendance(selectedDayIso, {
      date: selectedDayIso,
      status: manualStatus,
      checkInTime:
        manualStatus === 'absent' || manualStatus === 'excused' || manualStatus === 'rest'
          ? null
          : existing?.checkInTime || todaySlot.startTime,
      checkOutTime: existing?.checkOutTime || null,
      minutesStudied: manualStatus === 'absent' ? 0 : Number(manualMinutes || 0),
      lateMinutes: manualStatus === 'late' ? existing?.lateMinutes || 15 : 0,
      method: 'manual',
      note: manualNote
    });
    playChime('success');
  };

  const saveScheduleChanges = () => {
    onUpdateSchedule(draftSchedule);
    setEditingSchedule(false);
    playChime('success');
  };

  // Format Timer Display
  const targetSec = timerMode === 'pomodoro' ? 25 * 60 : (todaySlot.targetMinutes || 60) * 60;
  const displaySec = timerMode === 'stopwatch' ? elapsedSec : Math.max(0, targetSec - elapsedSec);
  const hrs = Math.floor(displaySec / 3600);
  const mins = Math.floor((displaySec % 3600) / 60);
  const secs = displaySec % 60;
  const formattedTimer =
    hrs > 0
      ? `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
      : `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  // Calendar grid generation
  const year = calMonth.getFullYear();
  const month = calMonth.getMonth();
  const firstDow = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const calendarCells = [];
  for (let i = 0; i < firstDow; i++) calendarCells.push(null);
  for (let d = 1; d <= daysInMonth; d++) {
    const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    calendarCells.push({ day: d, iso, rec: state.attendance[iso] });
  }

  return (
    <div className="space-y-6">
      {/* Feedback Banner */}
      {scanFeedback && (
        <div
          className={`rounded-2xl p-4 border flex items-start justify-between gap-3 ${
            scanFeedback.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : scanFeedback.type === 'late'
              ? 'bg-amber-50 border-amber-200 text-amber-900'
              : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-sm">{scanFeedback.title}</h4>
              <p className="text-xs opacity-90 mt-0.5">{scanFeedback.subtitle}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {scanFeedback.type !== 'error' && (
              <button
                onClick={() => onNavigate('learn')}
                className="px-3 py-1.5 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 flex items-center gap-1 cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" /> ចូលបន្ទប់រៀន →
              </button>
            )}
            <button
              onClick={() => setScanFeedback(null)}
              className="text-xs font-semibold opacity-70 hover:opacity-100 cursor-pointer"
            >
              បិទ
            </button>
          </div>
        </div>
      )}

      {/* Top Grid: QR Check-in Station + Live Study Focus Timer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* QR Check-in & Attendance Scanner */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <QrCode className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900">ស្គេន QR ចូលរៀន & កត់វត្តមានថ្ងៃនេះ</h2>
                <p className="text-xs text-slate-500">
                  កាលវិភាគថ្ងៃនេះ៖{' '}
                  {todaySlot.enabled ? (
                    <span className="font-semibold text-slate-700">
                      {todaySlot.startTime} – {todaySlot.endTime} (អនុគ្រោះយឺត {state.profile.gracePeriodMinutes} នាទី)
                    </span>
                  ) : (
                    <span className="text-slate-500">ថ្ងៃសម្រាក (អាចរៀនបន្ថែមតាមចិត្ត)</span>
                  )}
                </p>
              </div>
            </div>
            <span
              className={`text-xs font-bold px-3 py-1 rounded-full border ${
                todayRec?.status === 'present'
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : todayRec?.status === 'late'
                  ? 'bg-amber-50 text-amber-700 border-amber-200'
                  : todayRec?.status === 'absent'
                  ? 'bg-rose-50 text-rose-700 border-rose-200'
                  : 'bg-slate-100 text-slate-600 border-slate-200'
              }`}
            >
              {todayRec?.status === 'present'
                ? `វត្តមានទាន់ម៉ោង • ${todayRec.checkInTime}`
                : todayRec?.status === 'late'
                ? `ចូលយឺត ${todayRec.lateMinutes} នាទី • ${todayRec.checkInTime}`
                : todayRec?.status === 'absent'
                ? 'អវត្តមានថ្ងៃនេះ'
                : todayRec?.status === 'excused'
                ? 'បានសុំច្បាប់'
                : 'មិនទាន់ស្គេនចូល'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            {/* QR Visual / Live Camera Box */}
            <div className="md:col-span-5 flex flex-col items-center">
              <div className="relative w-52 h-52 rounded-2xl border-2 border-slate-200 bg-slate-50 overflow-hidden flex items-center justify-center shadow-inner">
                {cameraActive ? (
                  <>
                    <video ref={videoRef} className="w-full h-full object-cover" autoPlay playsInline muted />
                    <canvas ref={canvasRef} className="hidden" />
                    <div className="absolute inset-4 border-2 border-blue-400 rounded-xl pointer-events-none">
                      <div className="absolute left-0 right-0 h-0.5 bg-blue-500 shadow-[0_0_8px_#3B82F6] animate-scan-line" />
                    </div>
                  </>
                ) : (
                  <>
                    {qrDataUrl ? (
                      <img src={qrDataUrl} alt="Attendance QR Code" className="w-44 h-44 object-contain rounded-lg" />
                    ) : (
                      <QrCode className="w-20 h-20 text-slate-300" />
                    )}
                    {scanningAnim && (
                      <div className="absolute inset-0 bg-blue-900/20 backdrop-blur-[1px] flex items-center justify-center">
                        <div className="absolute left-3 right-3 h-1 bg-emerald-400 shadow-[0_0_12px_#34D399] animate-scan-line rounded-full" />
                        <span className="bg-slate-900/90 text-white text-xs font-bold px-3 py-1 rounded-full">
                          កំពុងផ្ទៀងផ្ទាត់ QR...
                        </span>
                      </div>
                    )}
                  </>
                )}
              </div>
              <div className="mt-2.5 flex items-center gap-2 text-[11px] text-slate-500">
                <a
                  href={qrDataUrl}
                  download={`EnglishTrack-QR-${todayIso}.png`}
                  className="text-blue-600 hover:underline font-semibold"
                >
                  ទាញយករូប QR
                </a>
                <span>•</span>
                <button
                  onClick={() => onNavigate('print')}
                  className="text-blue-600 hover:underline font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <Printer className="w-3 h-3" /> ព្រីនបិទលើតុ
                </button>
              </div>
            </div>

            {/* Check-in Controls */}
            <div className="md:col-span-7 space-y-3">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-600 space-y-1">
                <div className="font-bold text-slate-800">ប្រធានបទថ្ងៃនេះ៖ {todaySlot.focus}</div>
                <div>
                  គោលដៅពេលវេលា៖ <strong className="font-mono-num text-slate-900">{todaySlot.targetMinutes} នាទី</strong> • បានរៀនថ្ងៃនេះ៖{' '}
                  <strong className="font-mono-num text-blue-700">{todayRec?.minutesStudied || 0} នាទី</strong>
                </div>
              </div>

              <button
                onClick={handleInstantQrScan}
                disabled={scanningAnim}
                className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-sm shadow-blue-600/20 transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                {todayRec?.checkInTime ? 'ស្គេនបញ្ជាក់វត្តមានម្ដងទៀត' : 'ស្គេន QR ចូលរៀនឥឡូវនេះ (Instant Check-in)'}
              </button>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  onClick={cameraActive ? stopCamera : startCameraScanner}
                  className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition flex items-center justify-center gap-1.5 cursor-pointer ${
                    cameraActive
                      ? 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {cameraActive ? <CameraOff className="w-4 h-4" /> : <Camera className="w-4 h-4" />}
                  {cameraActive ? 'បិទកាមេរ៉ា' : 'ស្គេនតាមកាមេរ៉ា'}
                </button>

                <label className="py-2.5 px-3 rounded-xl text-xs font-semibold border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition flex items-center justify-center gap-1.5 cursor-pointer">
                  <Upload className="w-4 h-4" />
                  Upload រូប QR
                  <input type="file" accept="image/*" onChange={handleUploadQrImage} className="hidden" />
                </label>
              </div>

              {cameraError && (
                <p className="text-xs text-rose-600 bg-rose-50 border border-rose-200 rounded-lg p-2.5">
                  {cameraError}
                </p>
              )}

              {/* Quick Mark Absent / Excused */}
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                <span className="text-[11px] text-slate-500">ជាប់រវល់មិនអាចរៀនថ្ងៃនេះ?</span>
                <div className="flex gap-2">
                  <button
                    onClick={() =>
                      onUpdateAttendance(todayIso, {
                        date: todayIso,
                        status: 'excused',
                        checkInTime: null,
                        minutesStudied: 0,
                        method: 'manual',
                        note: 'សុំច្បាប់ — ជាប់រវល់ការងារ/គ្រួសារ'
                      })
                    }
                    className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-sky-50 text-sky-700 hover:bg-sky-100 border border-sky-200 cursor-pointer"
                  >
                    សុំច្បាប់
                  </button>
                  <button
                    onClick={() =>
                      onUpdateAttendance(todayIso, {
                        date: todayIso,
                        status: 'absent',
                        checkInTime: null,
                        minutesStudied: 0,
                        method: 'manual',
                        note: 'អវត្តមានថ្ងៃនេះ'
                      })
                    }
                    className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 cursor-pointer"
                  >
                    កត់អវត្តមាន
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Live Study Focus Timer */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <Timer className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900">កម្មវិធីកំណត់ម៉ោងរៀនផ្ទាល់</h2>
                  <p className="text-xs text-slate-500">រាប់នាទីរៀនពិតប្រាកដ & បូក XP ស្វ័យប្រវត្តិ</p>
                </div>
              </div>
            </div>

            {/* Mode tabs */}
            <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-xl mb-4">
              {[
                { id: 'target', label: `គោលដៅ (${todaySlot.targetMinutes}m)` },
                { id: 'pomodoro', label: 'Pomodoro (25m)' },
                { id: 'stopwatch', label: 'រាប់ឡើង' }
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => onSetTimerMode(m.id)}
                  className={`py-1.5 px-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    timerMode === m.id
                      ? 'bg-white text-blue-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {/* Big Clock Display */}
            <div className="rounded-2xl bg-slate-900 text-white py-6 px-4 text-center relative overflow-hidden">
              <div className="text-[11px] uppercase tracking-widest text-slate-400 mb-1">
                {timerRunning ? 'កំពុងផ្តោតអារម្មណ៍រៀន...' : 'ត្រៀមចាប់ផ្ដើមម៉ោងរៀន'}
              </div>
              <div className="text-5xl font-bold font-mono-num tracking-tight">{formattedTimer}</div>
              <div className="text-xs text-slate-400 mt-2">
                បានរៀនក្នុងវគ្គនេះ៖ <span className="text-emerald-400 font-bold font-mono-num">{Math.floor(elapsedSec / 60)} នាទី {elapsedSec % 60} វិនាទី</span>
              </div>
            </div>

            {/* Timer Controls */}
            <div className="grid grid-cols-3 gap-2 mt-3">
              <button
                onClick={onToggleTimer}
                className={`py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                  timerRunning
                    ? 'bg-amber-500 hover:bg-amber-600 text-white'
                    : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                }`}
              >
                {timerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {timerRunning ? 'ផ្អាក' : 'ចាប់ផ្ដើម'}
              </button>
              <button
                onClick={onResetTimer}
                className="py-2.5 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> កំណត់ឡើងវិញ
              </button>
              <button
                onClick={handleLogStudyTimer}
                disabled={elapsedSec < 5}
                className="py-2.5 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" /> រក្សាទុកម៉ោង
              </button>
            </div>
          </div>

          {/* Quick log minutes for offline reading */}
          <div className="mt-4 pt-3 border-t border-slate-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-600">បន្ថែមម៉ោងរៀនខាងក្រៅ (អានក្រដាស)៖</span>
              <div className="flex gap-1.5">
                {[15, 30, 45].map((m) => (
                  <button
                    key={m}
                    onClick={() => handleQuickAddMinutes(m)}
                    className="px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold font-mono-num transition cursor-pointer"
                  >
                    +{m}m
                  </button>
                ))}
              </div>
            </div>
            <input
              type="text"
              value={sessionNote}
              onChange={(e) => onSetSessionNote(e.target.value)}
              placeholder="កំណត់ត្រាខ្លីៗ៖ ថ្ងៃនេះរៀនអ្វីខ្លះ?..."
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Strict Weekly Study Schedule Manager */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">កាលវិភាគកំណត់ម៉ោងរៀនច្បាស់លាស់ (Strict Weekly Schedule)</h3>
              <p className="text-xs text-slate-500">
                កំណត់ម៉ោងចាប់ផ្ដើម ម៉ោងបញ្ចប់ និងប្រធានបទរៀនប្រចាំថ្ងៃ — ប្រព័ន្ធនឹងចាប់ថាទាន់ម៉ោង ឬយឺតដោយផ្អែកលើតារាងនេះ
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5">
              <span className="text-slate-500">អនុគ្រោះយឺត៖</span>
              <select
                value={state.profile.gracePeriodMinutes}
                onChange={(e) =>
                  onUpdateProfile({ ...state.profile, gracePeriodMinutes: Number(e.target.value) })
                }
                className="font-bold text-slate-800 bg-transparent focus:outline-none cursor-pointer"
              >
                <option value={5}>5 នាទី</option>
                <option value={10}>10 នាទី</option>
                <option value={15}>15 នាទី</option>
                <option value={20}>20 នាទី</option>
              </select>
            </div>

            {editingSchedule ? (
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setDraftSchedule(state.schedule);
                    setEditingSchedule(false);
                  }}
                  className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer"
                >
                  បោះបង់
                </button>
                <button
                  onClick={saveScheduleChanges}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" /> រក្សាទុកកាលវិភាគ
                </button>
              </div>
            ) : (
              <button
                onClick={() => setEditingSchedule(true)}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 flex items-center gap-1.5 cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" /> កែសម្រួលម៉ោងរៀន
              </button>
            )}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500 bg-slate-50/70">
                <th className="py-2.5 px-3 font-semibold rounded-tl-xl">ថ្ងៃ</th>
                <th className="py-2.5 px-3 font-semibold">ស្ថានភាព</th>
                <th className="py-2.5 px-3 font-semibold">ម៉ោងចាប់ផ្ដើម</th>
                <th className="py-2.5 px-3 font-semibold">ម៉ោងបញ្ចប់</th>
                <th className="py-2.5 px-3 font-semibold">គោលដៅ (នាទី)</th>
                <th className="py-2.5 px-3 font-semibold rounded-tr-xl">ប្រធានបទផ្ដោត</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {(editingSchedule ? draftSchedule : state.schedule).map((slot, idx) => {
                const dayMeta = DAY_LABELS_KM.find((d) => d.key === slot.day);
                const isToday = slot.day === todayDate.getDay();
                return (
                  <tr
                    key={slot.day}
                    className={`${isToday ? 'bg-blue-50/50' : 'hover:bg-slate-50/70'} transition`}
                  >
                    <td className="py-2.5 px-3 font-bold text-slate-800 whitespace-nowrap">
                      {dayMeta.full}
                      {isToday && (
                        <span className="ml-2 text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-600 text-white">
                          ថ្ងៃនេះ
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 px-3 whitespace-nowrap">
                      {editingSchedule ? (
                        <input
                          type="checkbox"
                          checked={slot.enabled}
                          onChange={(e) => {
                            const copy = [...draftSchedule];
                            copy[idx] = { ...copy[idx], enabled: e.target.checked };
                            setDraftSchedule(copy);
                          }}
                          className="w-4 h-4 accent-blue-600 cursor-pointer"
                        />
                      ) : slot.enabled ? (
                        <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                          ថ្ងៃរៀន
                        </span>
                      ) : (
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-500">
                          ថ្ងៃសម្រាក
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 px-3 font-mono-num">
                      {editingSchedule ? (
                        <input
                          type="time"
                          value={slot.startTime}
                          onChange={(e) => {
                            const copy = [...draftSchedule];
                            copy[idx] = { ...copy[idx], startTime: e.target.value };
                            setDraftSchedule(copy);
                          }}
                          className="px-2 py-1 rounded-lg border border-slate-300 text-xs"
                        />
                      ) : (
                        <span className={slot.enabled ? 'font-semibold text-slate-800' : 'text-slate-400'}>
                          {slot.startTime}
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 px-3 font-mono-num">
                      {editingSchedule ? (
                        <input
                          type="time"
                          value={slot.endTime}
                          onChange={(e) => {
                            const copy = [...draftSchedule];
                            copy[idx] = { ...copy[idx], endTime: e.target.value };
                            setDraftSchedule(copy);
                          }}
                          className="px-2 py-1 rounded-lg border border-slate-300 text-xs"
                        />
                      ) : (
                        <span className={slot.enabled ? 'font-semibold text-slate-800' : 'text-slate-400'}>
                          {slot.endTime}
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 px-3 font-mono-num">
                      {editingSchedule ? (
                        <input
                          type="number"
                          min={10}
                          max={300}
                          step={5}
                          value={slot.targetMinutes}
                          onChange={(e) => {
                            const copy = [...draftSchedule];
                            copy[idx] = { ...copy[idx], targetMinutes: Number(e.target.value) };
                            setDraftSchedule(copy);
                          }}
                          className="w-20 px-2 py-1 rounded-lg border border-slate-300 text-xs"
                        />
                      ) : (
                        <span className="font-bold text-blue-700">{slot.targetMinutes} នាទី</span>
                      )}
                    </td>
                    <td className="py-2.5 px-3">
                      {editingSchedule ? (
                        <input
                          type="text"
                          value={slot.focus}
                          onChange={(e) => {
                            const copy = [...draftSchedule];
                            copy[idx] = { ...copy[idx], focus: e.target.value };
                            setDraftSchedule(copy);
                          }}
                          className="w-full min-w-[220px] px-2.5 py-1 rounded-lg border border-slate-300 text-xs"
                        />
                      ) : (
                        <span className="text-xs text-slate-700">{slot.focus}</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Monthly Attendance Calendar & Manual Record Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <CalendarIcon className="w-5 h-5 text-blue-600" />
              <h3 className="text-base font-bold text-slate-900">
                ប្រតិទិនកត់វត្តមាន & អវត្តមាន ({year}-{String(month + 1).padStart(2, '0')})
              </h3>
            </div>
            <div className="flex gap-1.5">
              <button
                onClick={() => setCalMonth(new Date(year, month - 1, 1))}
                className="px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-semibold hover:bg-slate-50 cursor-pointer"
              >
                ខែមុន
              </button>
              <button
                onClick={() => setCalMonth(new Date(todayDate.getFullYear(), todayDate.getMonth(), 1))}
                className="px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-semibold hover:bg-slate-50 cursor-pointer"
              >
                ខែនេះ
              </button>
              <button
                onClick={() => setCalMonth(new Date(year, month + 1, 1))}
                className="px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-semibold hover:bg-slate-50 cursor-pointer"
              >
                ខែក្រោយ
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1.5 text-center mb-2">
            {DAY_LABELS_KM.map((d) => (
              <div key={d.key} className="text-xs font-bold text-slate-500 py-1">
                {d.short}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1.5">
            {calendarCells.map((cell, i) => {
              if (!cell) return <div key={`empty-${i}`} className="h-14" />;
              const isSelected = cell.iso === selectedDayIso;
              const isToday = cell.iso === todayIso;
              const status = cell.rec?.status;

              let badgeCls = 'bg-slate-50 border-slate-200 text-slate-600';
              let dotCls = '';
              if (status === 'present') {
                badgeCls = 'bg-emerald-50 border-emerald-200 text-emerald-900';
                dotCls = 'bg-emerald-500';
              } else if (status === 'late') {
                badgeCls = 'bg-amber-50 border-amber-200 text-amber-900';
                dotCls = 'bg-amber-500';
              } else if (status === 'absent') {
                badgeCls = 'bg-rose-50 border-rose-200 text-rose-900';
                dotCls = 'bg-rose-500';
              } else if (status === 'excused') {
                badgeCls = 'bg-sky-50 border-sky-200 text-sky-900';
                dotCls = 'bg-sky-500';
              } else if (status === 'rest') {
                badgeCls = 'bg-slate-100 border-slate-200 text-slate-500';
                dotCls = 'bg-slate-400';
              }

              return (
                <button
                  key={cell.iso}
                  onClick={() => setSelectedDayIso(cell.iso)}
                  className={`h-14 rounded-xl border p-1.5 flex flex-col items-center justify-between transition cursor-pointer ${badgeCls} ${
                    isSelected ? 'ring-2 ring-blue-600 ring-offset-1' : ''
                  } ${isToday ? 'font-extrabold' : ''}`}
                >
                  <span className="text-xs font-mono-num">{cell.day}</span>
                  {status ? (
                    <div className="flex items-center gap-1">
                      <span className={`w-2 h-2 rounded-full ${dotCls}`} />
                      {cell.rec.minutesStudied > 0 && (
                        <span className="text-[10px] font-mono-num font-bold">
                          {cell.rec.minutesStudied}m
                        </span>
                      )}
                    </div>
                  ) : (
                    <span className="text-[10px] text-slate-300">—</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Day Editor */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">កែសម្រួល / កត់វត្តមានតាមថ្ងៃ</h3>
                <p className="text-xs text-slate-500 font-mono-num">កាលបរិច្ឆេទ៖ {selectedDayIso}</p>
              </div>
              <FileCheck2 className="w-5 h-5 text-slate-400" />
            </div>

            <div className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">ស្ថានភាពវត្តមាន</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    { id: 'present', label: 'វត្តមាន (ទាន់ម៉ោង)', active: 'bg-emerald-600 text-white border-emerald-600' },
                    { id: 'late', label: 'ចូលយឺត', active: 'bg-amber-500 text-white border-amber-500' },
                    { id: 'absent', label: 'អវត្តមាន', active: 'bg-rose-600 text-white border-rose-600' },
                    { id: 'excused', label: 'សុំច្បាប់', active: 'bg-sky-600 text-white border-sky-600' },
                    { id: 'rest', label: 'ថ្ងៃសម្រាក', active: 'bg-slate-600 text-white border-slate-600' }
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setManualStatus(opt.id)}
                      className={`py-2 px-2.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                        manualStatus === opt.id
                          ? opt.active
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">នាទីរៀនសរុប (Minutes)</label>
                <input
                  type="number"
                  min={0}
                  max={480}
                  value={manualStatus === 'absent' ? 0 : manualMinutes}
                  disabled={manualStatus === 'absent'}
                  onChange={(e) => setManualMinutes(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-mono-num focus:outline-none focus:border-blue-500 disabled:bg-slate-100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  កំណត់ត្រា / មូលហេតុអវត្តមាន ឬអ្វីដែលបានរៀន
                </label>
                <textarea
                  rows={3}
                  value={manualNote}
                  onChange={(e) => setManualNote(e.target.value)}
                  placeholder="ឧ. ហាត់ Grammar Past Simple ឬ ជាប់រវល់ការងារដល់យប់..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>
          </div>

          <button
            onClick={handleSaveManualDay}
            className="mt-4 w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <Save className="w-4 h-4" /> រក្សាទុកកំណត់ត្រាថ្ងៃ {selectedDayIso}
          </button>
        </div>
      </div>
    </div>
  );
}
