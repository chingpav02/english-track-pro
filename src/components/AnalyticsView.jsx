import React, { useState, useMemo } from 'react';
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
  Printer,
  CalendarCheck2,
  BookOpen,
  BarChart3,
  Activity
} from 'lucide-react';
import { DAY_LABELS_KM, SKILL_META } from '../data/defaultData';

function SkillRadarSVG({ skillScores }) {
  const keys = ['vocabulary', 'grammar', 'reading', 'listening', 'usage'];
  const cx = 130;
  const cy = 122;
  const maxR = 82;

  const getPoint = (index, pct) => {
    const angle = (Math.PI * 2 * index) / keys.length - Math.PI / 2;
    const r = (maxR * pct) / 100;
    return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
  };

  const rings = [25, 50, 75, 100];
  const dataPoints = keys.map((k, i) => getPoint(i, Math.max(15, skillScores[k] || 0)));
  const polygonStr = dataPoints.map((p) => p.join(',')).join(' ');

  return (
    <svg viewBox="0 0 260 245" className="w-full max-w-[250px] mx-auto select-none">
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
        fill="rgba(37, 99, 235, 0.16)"
        stroke="#2563EB"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {dataPoints.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4.2" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2" />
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
        <linearGradient id="scoreGradAnalytics" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2563EB" stopOpacity="0.22" />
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
      <line
        x1={padX}
        y1={padY + plotH - 0.8 * plotH}
        x2={w - padX}
        y2={padY + plotH - 0.8 * plotH}
        stroke="#059669"
        strokeWidth="1.2"
        strokeDasharray="4 4"
      />
      <path d={areaPath} fill="url(#scoreGradAnalytics)" />
      <path d={linePath} fill="none" stroke="#2563EB" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      {pts.map((p) => (
        <g key={p.id}>
          <circle cx={p.x} cy={p.y} r="4.6" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2" />
          <text x={p.x} y={p.y - 10} textAnchor="middle" className="fill-slate-800 text-[10px] font-bold font-mono-num">
            {p.score}%
          </text>
          <text x={p.x} y={h - 2} textAnchor="middle" className="fill-slate-500 text-[9px]">
            {p.date.slice(5)}
          </text>
        </g>
      ))}
    </svg>
  );
}

export default function AnalyticsView({ state, stats, onNavigate }) {
  const [section, setSection] = useState('all'); // 'all' | 'time' | 'skills' | 'insights'

  const weakestMeta = SKILL_META[stats.weakestSkill[0]];
  const strongestMeta = SKILL_META[stats.strongestSkill[0]];
  const weeklyPct = Math.min(100, Math.round((stats.weeklyMinutes / stats.weeklyTargetMinutes) * 100));
  const unmasteredMistakes = state.mistakeBank.filter((m) => !m.mastered).length;

  const maxBarMin = useMemo(() => {
    const m = Math.max(60, ...stats.last7Days.map((d) => Math.max(d.minutes, d.target)));
    return Math.ceil(m / 15) * 15;
  }, [stats.last7Days]);

  return (
    <div className="space-y-5">
      {/* Sticky Filter Pill Bar — stays visible at the top while scrolling charts */}
      <div className="sticky-subbar bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200/90 p-2 shadow-sm">
        <div className="grid grid-cols-4 gap-1">
          {[
            { id: 'all', label: 'ទាំងអស់' },
            { id: 'time', label: 'ម៉ោង & វត្តមាន' },
            { id: 'skills', label: 'ជំនាញ & ប្រឡង' },
            { id: 'insights', label: 'ដំបូន្មាន' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSection(tab.id)}
              className={`py-2 px-2 rounded-xl text-[11px] sm:text-xs font-bold transition cursor-pointer ${
                section === tab.id
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Compact Executive Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>អត្រាវត្តមាន</span>
            <CalendarCheck2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold font-mono-num text-slate-900">{stats.attendanceRate}%</span>
            <span className="text-[11px] font-bold text-amber-600 flex items-center gap-0.5">
              <Flame className="w-3 h-3" /> {stats.streak}d
            </span>
          </div>
          <div className="text-[11px] text-slate-500 mt-1">
            ទាន់ម៉ោង {stats.presentCount} • យឺត {stats.lateCount} • អវត្តមាន {stats.absentCount}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>ម៉ោងសប្ដាហ៍នេះ</span>
            <Clock className="w-4 h-4 text-blue-600" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-2xl font-extrabold font-mono-num text-slate-900">
              {(stats.weeklyMinutes / 60).toFixed(1)}h
            </span>
            <span className="text-xs text-slate-400">/ {(stats.weeklyTargetMinutes / 60).toFixed(1)}h</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-slate-100 mt-2 overflow-hidden">
            <div className="h-full rounded-full bg-blue-600" style={{ width: `${weeklyPct}%` }} />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>ពិន្ទុប្រឡងមធ្យម</span>
            <GraduationCap className="w-4 h-4 text-violet-600" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold font-mono-num text-slate-900">{stats.avgExamScore}%</span>
            <span className="text-[11px] font-bold text-violet-700 bg-violet-50 px-2 py-0.5 rounded-full">
              {stats.estimatedLevel}
            </span>
          </div>
          <div className="text-[11px] text-emerald-600 font-semibold mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            {stats.lastExamDelta >= 0 ? `+${stats.lastExamDelta}%` : `${stats.lastExamDelta}%`} ធៀបលើកមុន
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>ចំណាត់ថ្នាក់</span>
            <Trophy className="w-4 h-4 text-amber-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-2xl font-extrabold font-mono-num text-slate-900">#{stats.yourRank}</span>
            <span className="text-xs text-slate-400">/ {stats.totalRanked}</span>
          </div>
          <div className="text-[11px] font-bold text-slate-600 mt-1 font-mono-num">
            {stats.totalXp} XP • {stats.tier.name}
          </div>
        </div>
      </div>

      {/* SECTION 1: TIME & ATTENDANCE CHARTS */}
      {(section === 'all' || section === 'time') && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-blue-600" />
                  ម៉ោងរៀន ៧ ថ្ងៃចុងក្រោយ ធៀបនឹងគោលដៅ
                </h3>
                <p className="text-xs text-slate-500">បន្ទាត់ដាច់ៗ = គោលដៅនាទីប្រចាំថ្ងៃ</p>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-2 items-end h-48 pt-4">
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
                  <div key={d.iso} className="flex flex-col items-center h-full">
                    <span className="text-[10px] font-bold font-mono-num text-slate-600 mb-1.5">
                      {d.minutes > 0 ? `${d.minutes}m` : d.status === 'absent' ? '✗' : '—'}
                    </span>
                    <div className="relative w-full max-w-[38px] flex-1 bg-slate-100 rounded-xl flex items-end overflow-hidden">
                      {d.target > 0 && (
                        <div
                          className="absolute left-0 right-0 border-t-2 border-dashed border-slate-400/70 z-10 pointer-events-none"
                          style={{ bottom: `${targetPct}%` }}
                        />
                      )}
                      <div
                        className={`w-full rounded-t-xl transition-all duration-500 ${barColor}`}
                        style={{ height: `${Math.max(d.minutes > 0 ? 8 : d.status === 'absent' ? 6 : 0, heightPct)}%` }}
                      />
                    </div>
                    <div className="mt-2 text-center">
                      <div className="text-xs font-bold text-slate-700">{dayInfo.short}</div>
                      <div className="text-[10px] text-slate-400 font-mono-num">{d.dayNum}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 28-Day Attendance Heatmap */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-base font-bold text-slate-900">ប្រតិទិនវត្តមាន ២៨ ថ្ងៃ</h3>
                <button
                  onClick={() => onNavigate('attendance')}
                  className="text-xs font-bold text-blue-600 hover:underline cursor-pointer"
                >
                  កែវត្តមាន →
                </button>
              </div>
              <div className="grid grid-cols-7 gap-2">
                {stats.heatmap28.map((cell) => {
                  let cls = 'bg-slate-100 text-slate-400 border-slate-200';
                  if (cell.status === 'present') cls = 'bg-emerald-500 text-white border-emerald-600';
                  else if (cell.status === 'late') cls = 'bg-amber-400 text-amber-950 border-amber-500';
                  else if (cell.status === 'absent') cls = 'bg-rose-500 text-white border-rose-600';
                  else if (cell.status === 'excused') cls = 'bg-sky-200 text-sky-900 border-sky-300';
                  else if (cell.status === 'pending') cls = 'bg-blue-50 text-blue-700 border-blue-400 border-dashed font-bold';
                  return (
                    <div
                      key={cell.iso}
                      className={`aspect-square rounded-xl border text-[11px] font-mono-num flex items-center justify-center ${cls}`}
                    >
                      {cell.dayNum}
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-3 text-[11px] text-slate-500">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-emerald-500" />ទាន់ម៉ោង</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-amber-400" />យឺត</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-rose-500" />អវត្តមាន</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-slate-200" />សម្រាក</span>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: SKILLS RADAR & EXAM TREND */}
      {(section === 'all' || section === 'skills') && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-violet-600" />
                  វិភាគជំនាញទាំង ៥ ផ្នែក
                </h3>
                <p className="text-xs text-slate-500">គណនាដោយស្វ័យប្រវត្តិពីលទ្ធផលប្រឡង</p>
              </div>
              <button
                onClick={() => onNavigate('exams')}
                className="text-xs font-bold text-blue-600 flex items-center gap-1 cursor-pointer"
              >
                ប្រឡង <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <SkillRadarSVG skillScores={stats.skillScores} />
              <div className="space-y-3">
                {Object.entries(stats.skillScores).map(([key, val]) => {
                  const meta = SKILL_META[key];
                  const isWeakest = key === stats.weakestSkill[0];
                  return (
                    <div key={key}>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                          {meta.label}
                          {isWeakest && (
                            <span className="text-[10px] font-bold px-1.5 rounded bg-rose-50 text-rose-600 border border-rose-200">
                              ខ្សោយ
                            </span>
                          )}
                        </span>
                        <span className="font-mono-num font-bold text-slate-800">{val}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${val}%`, backgroundColor: meta.color }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">ក្រាហ្វពិន្ទុប្រឡងតាមពេលវេលា</h3>
                <p className="text-xs text-slate-500">បន្ទាត់ដាច់ៗពណ៌បៃតង = គោលដៅ 80%</p>
              </div>
              <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
                {state.examHistory.length} ដង
              </span>
            </div>
            <ExamTrendChart examHistory={state.examHistory} />
          </div>
        </div>
      )}

      {/* SECTION 3: SMART PERSONAL DIAGNOSIS */}
      {(section === 'all' || section === 'insights') && (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">ការវិភាគចំណុចខ្សោយ & ដំបូន្មានផ្ទាល់ខ្លួន</h3>
              <p className="text-xs text-slate-500">វិភាគដោយស្វ័យប្រវត្តិពីទិន្នន័យពិតរបស់អ្នក</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200/70 space-y-1.5">
              <div className="text-xs font-bold text-rose-700 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" /> ចំណុចត្រូវពង្រឹងមុនគេ
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                ផ្នែក <strong>{weakestMeta.label} ({stats.weakestSkill[1]}%)</strong> កំពុងទាបជាងផ្នែក{' '}
                {strongestMeta.label} ({stats.strongestSkill[1]}%)។ គួរហាត់ផ្នែកនេះ ១៥ នាទីថ្ងៃនេះ។
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200/70 space-y-1.5">
              <div className="text-xs font-bold text-blue-700 flex items-center gap-1.5">
                <Target className="w-4 h-4" /> ផែនការតាមឱ្យទាន់
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                {stats.nextRival ? (
                  <>
                    ខ្វះ <strong className="font-mono-num">{stats.xpGapToNext} XP</strong> ទៀតដើម្បីវ៉ាដាច់{' '}
                    <strong>{stats.nextRival.name}</strong> (~<strong>{stats.estimatedDaysToOvertake} ថ្ងៃ</strong>ទៀត)!
                  </>
                ) : (
                  'អ្នកកំពុងនាំមុខលេខ #1 ក្នុងតារាងហើយ! បន្តរក្សាល្បឿននេះ!'
                )}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/70 space-y-1.5">
              <div className="text-xs font-bold text-emerald-700 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> ក្រដាសមើលខាងក្រៅ
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                អ្នកមានកំហុសប្រឡង <strong>{unmasteredMistakes} ចំណុច</strong> មិនទាន់ចាំ — អាចព្រីនក្រដាស A4 ទុករំឭកបាន។
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            <button
              onClick={() => onNavigate('learn')}
              className="px-4 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 flex items-center gap-1.5 cursor-pointer"
            >
              <BookOpen className="w-4 h-4" /> ចូលបន្ទប់រៀន
            </button>
            <button
              onClick={() => onNavigate('print')}
              className="px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-4 h-4" /> ព្រីនក្រដាស A4
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
