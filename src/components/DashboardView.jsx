import React, { useMemo } from 'react';
import {
  Flame,
  Clock,
  GraduationCap,
  Trophy,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  Target,
  Sparkles,
  QrCode,
  Printer,
  CalendarCheck2,
  BookOpen,
  PlayCircle,
  Cloud
} from 'lucide-react';
import { DAY_LABELS_KM, SKILL_META, formatDateISO } from '../data/defaultData';
import { getScheduleForDate } from '../utils/analytics';

function SkillRadarSVG({ skillScores }) {
  const keys = ['vocabulary', 'grammar', 'reading', 'listening', 'usage'];
  const cx = 130;
  const cy = 122;
  const maxR = 84;

  const getPoint = (index, pct) => {
    const angle = (Math.PI * 2 * index) / keys.length - Math.PI / 2;
    const r = (maxR * pct) / 100;
    return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
  };

  const rings = [25, 50, 75, 100];
  const dataPoints = keys.map((k, i) => getPoint(i, Math.max(15, skillScores[k] || 0)));
  const polygonStr = dataPoints.map((p) => p.join(',')).join(' ');

  return (
    <svg viewBox="0 0 260 245" className="w-full max-w-[260px] mx-auto select-none">
      {rings.map((ring) => {
        const pts = keys.map((_, i) => getPoint(i, ring).join(',')).join(' ');
        return (
          <polygon
            key={ring}
            points={pts}
            fill="none"
            stroke="#E2E8F0"
            strokeWidth={ring === 100 ? '1.3' : '0.9'}
            strokeDasharray={ring === 100 ? undefined : '3 3'}
          />
        );
      })}
      {keys.map((_, i) => {
        const [x, y] = getPoint(i, 100);
        return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="#E2E8F0" strokeWidth="1" />;
      })}
      <polygon
        points={polygonStr}
        fill="rgba(37, 99, 235, 0.18)"
        stroke="#2563EB"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {dataPoints.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r="4.2"
          fill="#2563EB"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
      ))}
      {keys.map((k, i) => {
        const [x, y] = getPoint(i, 121);
        const meta = SKILL_META[k];
        return (
          <text
            key={k}
            x={x}
            y={y}
            textAnchor="middle"
            dominantBaseline="middle"
            className="fill-slate-600 text-[10px] font-semibold"
          >
            {meta.label}
          </text>
        );
      })}
    </svg>
  );
}

function ExamTrendChart({ examHistory }) {
  const recent = examHistory.slice(-8);
  if (recent.length === 0) {
    return (
      <div className="h-44 flex items-center justify-center text-sm text-slate-400">
        មិនទាន់មានទិន្នន័យប្រឡងនៅឡើយទេ
      </div>
    );
  }

  const w = 420;
  const h = 165;
  const padX = 32;
  const padY = 20;
  const plotW = w - padX * 2;
  const plotH = h - padY * 2 - 14;

  const pts = recent.map((item, idx) => {
    const x = recent.length === 1 ? padX + plotW / 2 : padX + (idx / (recent.length - 1)) * plotW;
    const y = padY + plotH - (Math.min(100, Math.max(0, item.score)) / 100) * plotH;
    return { x, y, ...item };
  });

  const linePath = pts.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPath = `${linePath} L ${pts[pts.length - 1].x} ${padY + plotH} L ${pts[0].x} ${padY + plotH} Z`;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-44 overflow-visible">
      <defs>
        <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2563EB" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#2563EB" stopOpacity="0.01" />
        </linearGradient>
      </defs>
      {[0, 25, 50, 75, 100].map((v) => {
        const y = padY + plotH - (v / 100) * plotH;
        return (
          <g key={v}>
            <line x1={padX} y1={y} x2={w - padX} y2={y} stroke="#E2E8F0" strokeDasharray="3 3" />
            <text x={padX - 8} y={y + 3} textAnchor="end" className="fill-slate-400 text-[9px] font-mono-num">
              {v}%
            </text>
          </g>
        );
      })}
      {/* Target 80% line */}
      <line
        x1={padX}
        y1={padY + plotH - 0.8 * plotH}
        x2={w - padX}
        y2={padY + plotH - 0.8 * plotH}
        stroke="#059669"
        strokeWidth="1.2"
        strokeDasharray="4 4"
      />
      <path d={areaPath} fill="url(#scoreGrad)" />
      <path d={linePath} fill="none" stroke="#2563EB" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      {pts.map((p) => (
        <g key={p.id}>
          <circle cx={p.x} cy={p.y} r="4.8" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2" />
          <text
            x={p.x}
            y={p.y - 10}
            textAnchor="middle"
            className="fill-slate-800 text-[10px] font-bold font-mono-num"
          >
            {p.score}%
          </text>
          <text
            x={p.x}
            y={h - 2}
            textAnchor="middle"
            className="fill-slate-500 text-[9px]"
          >
            {p.date.slice(5)}
          </text>
        </g>
      ))}
    </svg>
  );
}

export default function DashboardView({ state, stats, onNavigate, onResumeLastStudy, onOpenSync }) {
  const todayIso = formatDateISO(new Date());
  const todayRec = state.attendance[todayIso];
  const todaySlot = getScheduleForDate(state.schedule, new Date());

  const weakestMeta = SKILL_META[stats.weakestSkill[0]];
  const strongestMeta = SKILL_META[stats.strongestSkill[0]];

  const weeklyPct = Math.min(100, Math.round((stats.weeklyMinutes / stats.weeklyTargetMinutes) * 100));
  const maxBarMin = useMemo(() => {
    const m = Math.max(60, ...stats.last7Days.map((d) => Math.max(d.minutes, d.target)));
    return Math.ceil(m / 15) * 15;
  }, [stats.last7Days]);

  const urgentGoal = useMemo(() => {
    const active = state.goals.filter((g) => g.currentValue < g.targetValue);
    return active.sort((a, b) => new Date(a.deadline) - new Date(b.deadline))[0] || state.goals[0];
  }, [state.goals]);

  const unmasteredMistakes = state.mistakeBank.filter((m) => !m.mastered).length;
  const lastStudy = state.lastStudy;

  return (
    <div className="space-y-6">
      {/* Continue Where You Left Off Card (Synced across Computer & Phone!) */}
      {lastStudy && (
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
          <div className="flex items-start gap-3">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                lastStudy.lang === 'zh' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'
              }`}
            >
              <PlayCircle className="w-5 h-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold text-slate-500">បន្តរៀនពីកន្លែងចុងក្រោយ</span>
                <span
                  className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                    lastStudy.lang === 'zh'
                      ? 'bg-red-50 text-red-700 border border-red-200'
                      : 'bg-blue-50 text-blue-700 border border-blue-200'
                  }`}
                >
                  {lastStudy.lang === 'zh' ? '中文 ភាសាចិន' : 'EN អង់គ្លេស'}
                </span>
              </div>
              <div className="text-sm sm:text-base font-extrabold text-slate-900 mt-0.5">
                {lastStudy.title}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => onOpenSync && onOpenSync()}
              className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Cloud className="w-3.5 h-3.5 text-blue-600" /> Sync ទូរសព្ទ
            </button>
            <button
              onClick={() => onResumeLastStudy && onResumeLastStudy(lastStudy)}
              className={`px-4 py-2 rounded-xl text-white text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer ${
                lastStudy.lang === 'zh'
                  ? 'bg-red-600 hover:bg-red-700'
                  : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              បន្តរៀនភ្លាម <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Top Action Alert Banner if not checked in yet today */}
      {todaySlot.enabled && !todayRec && (
        <div className="rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 p-5 text-white shadow-lg shadow-blue-600/15 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-white/15 backdrop-blur flex items-center justify-center shrink-0">
              <QrCode className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full">
                  កាលវិភាគថ្ងៃនេះ • {todaySlot.startTime} – {todaySlot.endTime}
                </span>
                <span className="text-xs text-blue-100">គោលដៅ {todaySlot.targetMinutes} នាទី</span>
              </div>
              <h2 className="text-lg font-bold mt-1">
                អ្នកមិនទាន់ស្គេនចូលរៀនថ្ងៃនេះនៅឡើយទេ!
              </h2>
              <p className="text-sm text-blue-100 mt-0.5">
                ប្រធានបទថ្ងៃនេះ៖ <span className="font-semibold text-white">{todaySlot.focus}</span> — កុំឱ្យដាច់ Streak {stats.streak} ថ្ងៃរបស់អ្នក!
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => onNavigate('learn')}
              className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-bold text-sm transition flex items-center gap-2 cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              ចូលបន្ទប់រៀន
            </button>
            <button
              onClick={() => onNavigate('attendance')}
              className="px-4 py-2.5 rounded-xl bg-white text-blue-700 font-bold text-sm hover:bg-blue-50 transition flex items-center gap-2 shadow-sm cursor-pointer"
            >
              <QrCode className="w-4 h-4" />
              ស្គេនចូលរៀនឥឡូវ
            </button>
          </div>
        </div>
      )}

      {/* KPI 4 Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* KPI 1: Attendance & Streak */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">អត្រាវត្តមាន (Attendance)</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CalendarCheck2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2.5">
            <span className="text-3xl font-extrabold text-slate-900 font-mono-num">{stats.attendanceRate}%</span>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
              <Flame className="w-3.5 h-3.5 text-amber-500" />
              {stats.streak} ថ្ងៃជាប់
            </span>
          </div>
          <div className="mt-3 flex items-center gap-3 text-xs text-slate-500">
            <span className="text-emerald-700 font-medium">វត្តមាន {stats.presentCount}</span>
            <span>•</span>
            <span className="text-amber-600 font-medium">យឺត {stats.lateCount}</span>
            <span>•</span>
            <span className="text-rose-600 font-medium">អវត្តមាន {stats.absentCount}</span>
          </div>
        </div>

        {/* KPI 2: Weekly Study Hours */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">ម៉ោងរៀន ៧ ថ្ងៃចុងក្រោយ</span>
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900 font-mono-num">
              {(stats.weeklyMinutes / 60).toFixed(1)}
            </span>
            <span className="text-sm font-medium text-slate-500">
              / {(stats.weeklyTargetMinutes / 60).toFixed(1)} ម៉ោង
            </span>
          </div>
          <div className="mt-3">
            <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-blue-600 transition-all duration-500"
                style={{ width: `${weeklyPct}%` }}
              />
            </div>
            <div className="flex justify-between text-[11px] text-slate-500 mt-1.5">
              <span>សម្រេចបាន {weeklyPct}% នៃគោលដៅ</span>
              <span className="font-mono-num font-semibold text-slate-700">{stats.weeklyMinutes} នាទី</span>
            </div>
          </div>
        </div>

        {/* KPI 3: Exam Average & CEFR */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">ពិន្ទុប្រឡងមធ្យម</span>
            <div className="w-9 h-9 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2.5">
            <span className="text-3xl font-extrabold text-slate-900 font-mono-num">{stats.avgExamScore}%</span>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-violet-50 text-violet-700 border border-violet-200">
              កម្រិត {stats.estimatedLevel}
            </span>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs">
            <span className={stats.lastExamDelta >= 0 ? 'text-emerald-600 font-semibold flex items-center gap-1' : 'text-rose-600 font-semibold'}>
              <TrendingUp className="w-3.5 h-3.5" />
              {stats.lastExamDelta >= 0 ? `+${stats.lastExamDelta}%` : `${stats.lastExamDelta}%`} ធៀបនឹងលើកមុន
            </span>
            <span className="text-slate-400">{state.examHistory.length} ដង</span>
          </div>
        </div>

        {/* KPI 4: Ranking & Catch-up */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">ចំណាត់ថ្នាក់ (Catch-up Rank)</span>
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Trophy className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2.5">
            <span className="text-3xl font-extrabold text-slate-900 font-mono-num">
              #{stats.yourRank}
              <span className="text-base font-medium text-slate-400"> / {stats.totalRanked}</span>
            </span>
            <span
              className="text-xs font-bold px-2 py-0.5 rounded-full"
              style={{ backgroundColor: stats.tier.bg, color: stats.tier.color }}
            >
              {stats.tier.name} • {stats.totalXp} XP
            </span>
          </div>
          <p className="mt-3 text-xs text-slate-600 truncate">
            {stats.nextRival ? (
              <>
                ខ្វះ <span className="font-bold text-blue-700 font-mono-num">{stats.xpGapToNext} XP</span> ដើម្បីវ៉ាដាច់{' '}
                <span className="font-semibold text-slate-800">{stats.nextRival.name}</span>
              </>
            ) : (
              <span className="text-emerald-700 font-semibold">អ្នកកំពុងនាំមុខគេ #1 ក្នុងតារាង!</span>
            )}
          </p>
        </div>
      </div>

      {/* Main Analytics Row: Weekly Bars + Skill Radar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Weekly Study Hours vs Target Bar Chart */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <div>
              <h3 className="text-base font-bold text-slate-900">វិភាគម៉ោងរៀនប្រចាំសប្ដាហ៍ ធៀបនឹងម៉ោងកំណត់</h3>
              <p className="text-xs text-slate-500">
                បង្ហាញនាទីរៀនជាក់ស្ដែងក្នុង ៧ ថ្ងៃចុងក្រោយ និងស្ថានភាពវត្តមាននីមួយៗ
              </p>
            </div>
            <div className="flex items-center gap-3 text-[11px] font-medium text-slate-500">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500" /> គ្រប់គោលដៅ
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-amber-400" /> ចូលយឺត/តិចជាងគោលដៅ
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-rose-400" /> អវត្តមាន
              </span>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2.5 items-end h-52 pt-4 px-1">
            {stats.last7Days.map((d) => {
              const heightPct = Math.round((d.minutes / maxBarMin) * 100);
              const targetPct = Math.round((d.target / maxBarMin) * 100);
              const dayInfo = DAY_LABELS_KM[d.dayIndex];
              let barColor = 'bg-blue-500';
              if (d.status === 'absent') barColor = 'bg-rose-400';
              else if (d.status === 'late') barColor = 'bg-amber-400';
              else if (d.minutes >= d.target && d.target > 0) barColor = 'bg-emerald-500';
              else if (d.status === 'rest') barColor = 'bg-slate-300';

              return (
                <div key={d.iso} className="flex flex-col items-center h-full group">
                  <span className="text-[11px] font-bold font-mono-num text-slate-700 mb-1.5">
                    {d.minutes > 0 ? `${d.minutes}m` : d.status === 'absent' ? 'អវត្តមាន' : '—'}
                  </span>
                  <div className="relative w-full max-w-[44px] flex-1 bg-slate-100 rounded-xl flex items-end overflow-hidden">
                    {d.target > 0 && (
                      <div
                        className="absolute left-0 right-0 border-t-2 border-dashed border-slate-400/70 z-10 pointer-events-none"
                        style={{ bottom: `${targetPct}%` }}
                        title={`គោលដៅ ${d.target} នាទី`}
                      />
                    )}
                    <div
                      className={`w-full rounded-t-xl transition-all duration-500 ${barColor}`}
                      style={{ height: `${Math.max(d.minutes > 0 ? 8 : d.status === 'absent' ? 6 : 0, heightPct)}%` }}
                    />
                  </div>
                  <div className="mt-2 text-center">
                    <div className="text-xs font-bold text-slate-700">{dayInfo.short}</div>
                    <div className="text-[10px] text-slate-400 font-mono-num">ទី {d.dayNum}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 5-Pillar Skill Radar & Weak Point */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="text-base font-bold text-slate-900">វិភាគជំនាញអង់គ្លេសទាំង ៥ ផ្នែក</h3>
              <p className="text-xs text-slate-500">គណនាដោយស្វ័យប្រវត្តិពីលទ្ធផលប្រឡងរបស់អ្នក</p>
            </div>
            <button
              onClick={() => onNavigate('exams')}
              className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer"
            >
              ប្រឡងបន្ថែម <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center my-1">
            <SkillRadarSVG skillScores={stats.skillScores} />
            <div className="space-y-2.5">
              {Object.entries(stats.skillScores).map(([key, val]) => {
                const meta = SKILL_META[key];
                const isWeakest = key === stats.weakestSkill[0];
                return (
                  <div key={key}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                        {meta.label}
                        {isWeakest && (
                          <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-rose-50 text-rose-600 border border-rose-200">
                            ខ្សោយជាងគេ
                          </span>
                        )}
                      </span>
                      <span className="font-mono-num font-bold text-slate-800">{val}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${val}%`, backgroundColor: meta.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Second Analytics Row: Exam Trend + 28-Day Attendance Heatmap + Smart Diagnosis */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Exam Score Progression */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-base font-bold text-slate-900">ក្រាហ្វពិន្ទុប្រឡងតាមពេលវេលា</h3>
              <p className="text-xs text-slate-500">បន្ទាត់ដាច់ៗពណ៌បៃតង = គោលដៅ 80%</p>
            </div>
            <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
              {state.examHistory.length} វិញ្ញាសា
            </span>
          </div>
          <ExamTrendChart examHistory={state.examHistory} />
        </div>

        {/* 28-Day Attendance Accountability Heatmap */}
        <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-bold text-slate-900">ប្រតិទិនវត្តមាន ២៨ ថ្ងៃ</h3>
              <button
                onClick={() => onNavigate('attendance')}
                className="text-xs font-semibold text-blue-600 hover:underline cursor-pointer"
              >
                លម្អិត
              </button>
            </div>
            <div className="grid grid-cols-7 gap-1.5">
              {stats.heatmap28.map((cell) => {
                let cls = 'bg-slate-100 text-slate-400 border-slate-200';
                let title = `${cell.iso}: មិនទាន់កត់ត្រា`;
                if (cell.status === 'present') {
                  cls = 'bg-emerald-500 text-white border-emerald-600';
                  title = `${cell.iso}: វត្តមាន (${cell.minutes} នាទី)`;
                } else if (cell.status === 'late') {
                  cls = 'bg-amber-400 text-amber-950 border-amber-500';
                  title = `${cell.iso}: ចូលយឺត (${cell.minutes} នាទី)`;
                } else if (cell.status === 'absent') {
                  cls = 'bg-rose-500 text-white border-rose-600';
                  title = `${cell.iso}: អវត្តមាន`;
                } else if (cell.status === 'excused') {
                  cls = 'bg-sky-200 text-sky-900 border-sky-300';
                  title = `${cell.iso}: សុំច្បាប់`;
                } else if (cell.status === 'pending') {
                  cls = 'bg-blue-50 text-blue-700 border-blue-400 border-dashed font-bold';
                  title = `${cell.iso}: ថ្ងៃនេះ`;
                }
                return (
                  <div
                    key={cell.iso}
                    title={title}
                    className={`aspect-square rounded-lg border text-[10px] font-mono-num flex items-center justify-center ${cls}`}
                  >
                    {cell.dayNum}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-slate-500">
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-emerald-500" />ទាន់ម៉ោង</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-amber-400" />យឺត</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-rose-500" />អវត្តមាន</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-slate-200" />សម្រាក</span>
          </div>
        </div>

        {/* Smart Personal Diagnosis & Catch-up Prescription */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">ការវិភាគ និងដំបូន្មានផ្ទាល់ខ្លួន</h3>
                <p className="text-[11px] text-slate-500">វិភាគស្វ័យប្រវត្តិពីទិន្នន័យពិតរបស់អ្នក</p>
              </div>
            </div>

            <div className="space-y-2.5">
              {/* Weak skill diagnosis */}
              <div className="p-3 rounded-xl bg-rose-50/70 border border-rose-200/70 flex gap-2.5">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <div className="text-xs text-slate-700 leading-relaxed">
                  <span className="font-bold text-rose-700">ចំណុចត្រូវពង្រឹងមុនគេ៖ </span>
                  ផ្នែក <strong>{weakestMeta.label} ({stats.weakestSkill[1]}%)</strong> កំពុងទាបជាងផ្នែក{' '}
                  {strongestMeta.label} ({stats.strongestSkill[1]}%)។ គួរចំណាយ ១៥ នាទីថ្ងៃនេះហាត់តេស្តផ្នែកនេះ។
                </div>
              </div>

              {/* Catch-up forecast */}
              {stats.nextRival && (
                <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-200/70 flex gap-2.5">
                  <Target className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <div className="text-xs text-slate-700 leading-relaxed">
                    <span className="font-bold text-blue-700">ផែនការតាមឱ្យទាន់៖ </span>
                    អ្នកនៅខ្វះ <strong className="font-mono-num">{stats.xpGapToNext} XP</strong> ទៀតដើម្បីវ៉ាដាច់{' '}
                    <strong>{stats.nextRival.name}</strong>។ តាមល្បឿនបច្ចុប្បន្ន អ្នកនឹងតាមទាន់ក្នុងប្រមាណ{' '}
                    <strong className="text-blue-700">{stats.estimatedDaysToOvertake} ថ្ងៃ</strong>!
                  </div>
                </div>
              )}

              {/* Offline print reminder */}
              <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200/70 flex gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div className="text-xs text-slate-700 leading-relaxed">
                  <span className="font-bold text-emerald-700">ត្រៀមក្រដាសមើលខាងក្រៅ៖ </span>
                  អ្នកមានកំហុសប្រឡង <strong>{unmasteredMistakes} ចំណុច</strong> ដែលមិនទាន់ចាំ — អាចព្រីនជាក្រដាស A4 ដាក់តាមខ្លួនបានភ្លាម។
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2">
            <button
              onClick={() => onNavigate('learn')}
              className="flex-1 py-2 px-3 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              ចូលរៀនមេរៀន
            </button>
            <button
              onClick={() => onNavigate('print')}
              className="py-2 px-3 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Print A4
            </button>
          </div>
        </div>
      </div>

      {/* Upcoming Goal Snapshot */}
      {urgentGoal && (
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                គោលដៅខាងក្រៅសំខាន់បំផុត
              </span>
              <span className="text-xs text-slate-500">កាលបរិច្ឆេទកំណត់៖ {urgentGoal.deadline}</span>
            </div>
            <h4 className="text-base font-bold text-slate-900">{urgentGoal.title}</h4>
            <p className="text-xs text-slate-500">{urgentGoal.note}</p>
          </div>
          <div className="w-full md:w-72 shrink-0">
            <div className="flex justify-between text-xs font-semibold mb-1.5">
              <span className="text-slate-600">វឌ្ឍនភាព</span>
              <span className="font-mono-num text-blue-700">
                {urgentGoal.currentValue} / {urgentGoal.targetValue} {urgentGoal.unit} (
                {Math.min(100, Math.round((urgentGoal.currentValue / Math.max(1, urgentGoal.targetValue)) * 100))}%)
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-500"
                style={{
                  width: `${Math.min(100, Math.round((urgentGoal.currentValue / Math.max(1, urgentGoal.targetValue)) * 100))}%`
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
