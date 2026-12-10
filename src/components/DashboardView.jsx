import React, { useMemo } from 'react';
import {
  Flame,
  Clock,
  GraduationCap,
  Trophy,
  ArrowRight,
  QrCode,
  Printer,
  CalendarCheck2,
  BookOpen,
  PlayCircle,
  Cloud,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  Target,
  Sparkles
} from 'lucide-react';
import { DAY_LABELS_KM, SKILL_META, formatDateISO } from '../data/defaultData';
import { getScheduleForDate } from '../utils/analytics';

export default function DashboardView({
  state,
  stats,
  activeLang = 'en',
  onNavigate,
  onResumeLastStudy,
  onOpenSync
}) {
  const now = new Date();
  const todayIso = formatDateISO(now);
  const dayLabel = DAY_LABELS_KM[now.getDay()];
  const todayRec = state.attendance[todayIso];
  const todaySlot = getScheduleForDate(state.schedule, now);
  const isCheckedIn = todayRec && (todayRec.status === 'present' || todayRec.status === 'late');

  const weakestMeta = SKILL_META[stats.weakestSkill[0]];
  const weeklyPct = Math.min(100, Math.round((stats.weeklyMinutes / Math.max(1, stats.weeklyTargetMinutes)) * 100));

  const urgentGoal = useMemo(() => {
    const active = state.goals.filter((g) => g.currentValue < g.targetValue);
    return active.sort((a, b) => new Date(a.deadline) - new Date(b.deadline))[0] || state.goals[0];
  }, [state.goals]);

  const unmasteredMistakes = state.mistakeBank.filter((m) => !m.mastered).length;
  const lastStudy = state.lastStudy;
  const isZh = activeLang === 'zh';

  const greetingText = useMemo(() => {
    const h = now.getHours();
    if (h < 12) return 'អរុណសួស្ដី';
    if (h < 18) return 'ទិវាសួស្ដី';
    return 'សាយ័ណ្ហសួស្ដី';
  }, [now]);

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* 1. Sleek Mobile-First Daily Hero Card */}
      <section
        className={`relative overflow-hidden rounded-3xl p-5 sm:p-6 text-white shadow-lg ${
          isZh
            ? 'bg-gradient-to-br from-red-600 via-rose-600 to-amber-600 shadow-red-600/20'
            : 'bg-gradient-to-br from-blue-600 via-indigo-600 to-blue-700 shadow-blue-600/20'
        }`}
      >
        {/* Subtle decorative glow */}
        <div className="pointer-events-none absolute -top-12 -right-12 w-44 h-44 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-10 w-40 h-40 rounded-full bg-black/10 blur-2xl" />

        <div className="relative flex flex-col gap-4">
          {/* Top greeting & Streak pill */}
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="text-xs font-semibold text-white/80">
                {greetingText}, {state.profile.name} • ថ្ងៃ{dayLabel.full}
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight mt-0.5 leading-snug">
                {isCheckedIn
                  ? 'អស្ចារ្យ! ថ្ងៃនេះអ្នកបានចូលរៀនហើយ'
                  : todaySlot.enabled
                  ? 'តោះ! ចាប់ផ្ដើមរៀនថ្ងៃនេះ'
                  : 'ថ្ងៃសម្រាក • រំលឹកមេរៀនស្រាលៗ'}
              </h2>
            </div>
            <div className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 text-xs font-extrabold font-mono-num">
              <Flame className="w-4 h-4 text-amber-300" />
              {stats.streak} ថ្ងៃ
            </div>
          </div>

          {/* Today's schedule status pill */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {isCheckedIn ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-400/25 border border-emerald-200/40 font-bold text-white">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-200" />
                រៀនបាន {todayRec.minutesStudied} នាទីថ្ងៃនេះ
              </span>
            ) : todaySlot.enabled ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/20 font-semibold text-white">
                <Clock className="w-3.5 h-3.5" />
                កាលវិភាគ៖ {todaySlot.startTime} – {todaySlot.endTime} ({todaySlot.targetMinutes} នាទី)
              </span>
            ) : null}

            {todaySlot.enabled && todaySlot.focus && (
              <span className="text-white/85 truncate max-w-full">
                • ផ្ដោតលើ៖ <strong className="text-white">{todaySlot.focus}</strong>
              </span>
            )}
          </div>

          {/* Primary Action Buttons */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 pt-1">
            {!isCheckedIn && todaySlot.enabled ? (
              <>
                <button
                  onClick={() => onNavigate('attendance')}
                  className={`py-3 px-4 rounded-2xl bg-white font-extrabold text-xs sm:text-sm shadow-sm active:scale-[0.98] transition flex items-center justify-center gap-2 cursor-pointer ${
                    isZh ? 'text-red-700 hover:bg-red-50' : 'text-blue-700 hover:bg-blue-50'
                  }`}
                >
                  <QrCode className="w-4 h-4" />
                  ស្គេន QR ចូលរៀន
                </button>
                <button
                  onClick={() => onNavigate('learn')}
                  className="py-3 px-4 rounded-2xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-bold text-xs sm:text-sm active:scale-[0.98] transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" />
                  {isZh ? 'រៀនចិន (HSK)' : 'ចូលបន្ទប់រៀន'}
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => onNavigate('learn')}
                  className={`py-3 px-4 rounded-2xl bg-white font-extrabold text-xs sm:text-sm shadow-sm active:scale-[0.98] transition flex items-center justify-center gap-2 cursor-pointer ${
                    isZh ? 'text-red-700 hover:bg-red-50' : 'text-blue-700 hover:bg-blue-50'
                  }`}
                >
                  <BookOpen className="w-4 h-4" />
                  {isZh ? 'ចូលរៀនភាសាចិន' : 'ចូលបន្ទប់រៀន'}
                </button>
                <button
                  onClick={() => onNavigate('attendance')}
                  className="py-3 px-4 rounded-2xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-bold text-xs sm:text-sm active:scale-[0.98] transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <QrCode className="w-4 h-4" />
                  មើលវត្តមាន
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* 2. Continue Where You Left Off (Single crisp tappable card) */}
      {lastStudy && (
        <button
          onClick={() => onResumeLastStudy && onResumeLastStudy(lastStudy)}
          className="w-full text-left bg-white rounded-2xl border border-slate-200/80 p-4 shadow-xs hover:shadow-md hover:border-slate-300 active:scale-[0.99] transition flex items-center justify-between gap-3 cursor-pointer"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <div
              className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                lastStudy.lang === 'zh'
                  ? 'bg-red-50 text-red-600'
                  : 'bg-blue-50 text-blue-600'
              }`}
            >
              <PlayCircle className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold text-slate-400">បន្តរៀនពីកន្លែងចុងក្រោយ</span>
                <span
                  className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                    lastStudy.lang === 'zh'
                      ? 'bg-red-50 text-red-700'
                      : 'bg-blue-50 text-blue-700'
                  }`}
                >
                  {lastStudy.lang === 'zh' ? '中文' : 'EN'}
                </span>
              </div>
              <div className="text-sm sm:text-base font-extrabold text-slate-900 truncate mt-0.5">
                {lastStudy.title}
              </div>
            </div>
          </div>

          <span
            className={`shrink-0 w-9 h-9 rounded-xl flex items-center justify-center text-white ${
              lastStudy.lang === 'zh' ? 'bg-red-600' : 'bg-blue-600'
            }`}
          >
            <ArrowRight className="w-4 h-4" />
          </span>
        </button>
      )}

      {/* 3. Clean 2×2 Glanceable Stats Grid (Every tile taps through to its page!) */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Attendance */}
        <button
          onClick={() => onNavigate('attendance')}
          className="text-left bg-white rounded-2xl border border-slate-200/80 p-4 shadow-xs hover:shadow-md active:scale-[0.98] transition cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">អត្រាវត្តមាន</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CalendarCheck2 className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2.5 text-2xl sm:text-3xl font-extrabold text-slate-900 font-mono-num">
            {stats.attendanceRate}%
          </div>
          <div className="mt-1.5 text-[11px] text-slate-500 truncate">
            ទាន់ម៉ោង <strong className="text-emerald-700">{stats.presentCount}</strong> • អវត្តមាន{' '}
            <strong className="text-rose-600">{stats.absentCount}</strong>
          </div>
        </button>

        {/* Weekly Study Hours */}
        <button
          onClick={() => onNavigate('analytics')}
          className="text-left bg-white rounded-2xl border border-slate-200/80 p-4 shadow-xs hover:shadow-md active:scale-[0.98] transition cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">ម៉ោងសប្ដាហ៍នេះ</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2.5 flex items-baseline gap-1">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-mono-num">
              {(stats.weeklyMinutes / 60).toFixed(1)}h
            </span>
            <span className="text-xs text-slate-400 font-mono-num">
              / {(stats.weeklyTargetMinutes / 60).toFixed(1)}h
            </span>
          </div>
          <div className="mt-2 w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-blue-600 transition-all duration-500"
              style={{ width: `${weeklyPct}%` }}
            />
          </div>
        </button>

        {/* Exam Avg */}
        <button
          onClick={() => onNavigate('exams')}
          className="text-left bg-white rounded-2xl border border-slate-200/80 p-4 shadow-xs hover:shadow-md active:scale-[0.98] transition cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">ពិន្ទុប្រឡងមធ្យម</span>
            <div className="w-8 h-8 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center">
              <GraduationCap className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2.5 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-mono-num">
              {stats.avgExamScore}%
            </span>
            <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-violet-50 text-violet-700">
              {stats.estimatedLevel}
            </span>
          </div>
          <div className="mt-1.5 text-[11px] text-slate-500 truncate">
            {state.examHistory.length} វិញ្ញាសា • កំហុស {unmasteredMistakes}
          </div>
        </button>

        {/* Ranking */}
        <button
          onClick={() => onNavigate('ranking')}
          className="text-left bg-white rounded-2xl border border-slate-200/80 p-4 shadow-xs hover:shadow-md active:scale-[0.98] transition cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">ចំណាត់ថ្នាក់</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Trophy className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2.5 flex items-baseline gap-1">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-mono-num">
              #{stats.yourRank}
            </span>
            <span className="text-xs text-slate-400 font-mono-num">/ {stats.totalRanked}</span>
          </div>
          <div className="mt-1.5 text-[11px] font-bold text-slate-600 truncate font-mono-num">
            {stats.totalXp} XP • {stats.tier.name}
          </div>
        </button>
      </section>

      {/* 4. Dedicated Full Analytics Entry Card (Replaces cramped charts on Home!) */}
      <button
        onClick={() => onNavigate('analytics')}
        className="w-full text-left bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 shadow-xs hover:shadow-md hover:border-blue-300 active:scale-[0.99] transition flex items-center justify-between gap-4 cursor-pointer group"
      >
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-50 to-blue-100 text-blue-700 flex items-center justify-center shrink-0">
            <BarChart3 className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
                មើលការវិភាគលម្អិត & ក្រាហ្វទាំងអស់
              </h3>
              <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                <Sparkles className="w-3 h-3" /> ទូលាយស្រួលមើល
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5 truncate">
              ក្រាហ្វម៉ោងរៀន ៧ ថ្ងៃ • រ៉ាដាជំនាញ ({weakestMeta.label} {stats.weakestSkill[1]}%) • ប្រតិទិន ២៨ ថ្ងៃ
            </p>
          </div>
        </div>
        <div className="shrink-0 w-9 h-9 rounded-xl bg-slate-100 group-hover:bg-blue-600 group-hover:text-white text-slate-600 flex items-center justify-center transition">
          <ChevronRight className="w-5 h-5" />
        </div>
      </button>

      {/* 5. Clean Quick Shortcuts Grid (Airy 4-button row) */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <button
          onClick={() => onNavigate('ranking')}
          className="bg-white rounded-2xl border border-slate-200/80 p-3.5 shadow-xs hover:border-amber-300 active:scale-[0.98] transition flex items-center gap-3 cursor-pointer text-left"
        >
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <Trophy className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-extrabold text-slate-800 truncate">ចំណាត់ថ្នាក់</div>
            <div className="text-[10px] text-slate-400 truncate">តាមទាន់មិត្តភក្ដិ</div>
          </div>
        </button>

        <button
          onClick={() => onNavigate('print')}
          className="bg-white rounded-2xl border border-slate-200/80 p-3.5 shadow-xs hover:border-slate-400 active:scale-[0.98] transition flex items-center gap-3 cursor-pointer text-left"
        >
          <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
            <Printer className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-extrabold text-slate-800 truncate">Print A4</div>
            <div className="text-[10px] text-slate-400 truncate">ក្រដាសមើលក្រៅ</div>
          </div>
        </button>

        <button
          onClick={() => onOpenSync && onOpenSync()}
          className="bg-white rounded-2xl border border-slate-200/80 p-3.5 shadow-xs hover:border-emerald-300 active:scale-[0.98] transition flex items-center gap-3 cursor-pointer text-left"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <Cloud className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-extrabold text-slate-800 truncate">Sync ទិន្នន័យ</div>
            <div className="text-[10px] text-slate-400 truncate">កុំព្យូទ័រ ⇄ ទូរសព្ទ</div>
          </div>
        </button>

        <button
          onClick={() => onNavigate('exams')}
          className="bg-white rounded-2xl border border-slate-200/80 p-3.5 shadow-xs hover:border-violet-300 active:scale-[0.98] transition flex items-center gap-3 cursor-pointer text-left"
        >
          <div className="w-10 h-10 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center shrink-0">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-extrabold text-slate-800 truncate">ប្រឡងតេស្ត</div>
            <div className="text-[10px] text-slate-400 truncate">វាស់កម្រិតសមត្ថភាព</div>
          </div>
        </button>
      </section>

      {/* 6. Single Focused Top External Goal Card */}
      {urgentGoal && (
        <button
          onClick={() => onNavigate('ranking')}
          className="w-full text-left bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 shadow-xs hover:shadow-md active:scale-[0.99] transition cursor-pointer"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                <Target className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                    គោលដៅបន្ទាប់
                  </span>
                  <span className="text-[11px] text-slate-400">ដល់ថ្ងៃ៖ {urgentGoal.deadline}</span>
                </div>
                <h4 className="text-sm sm:text-base font-extrabold text-slate-900 truncate mt-0.5">
                  {urgentGoal.title}
                </h4>
              </div>
            </div>

            <div className="w-full sm:w-56 shrink-0">
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span className="text-slate-500">វឌ្ឍនភាព</span>
                <span className="font-mono-num text-blue-700">
                  {urgentGoal.currentValue}/{urgentGoal.targetValue} {urgentGoal.unit} (
                  {Math.min(100, Math.round((urgentGoal.currentValue / Math.max(1, urgentGoal.targetValue)) * 100))}%)
                </span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-500 transition-all duration-500"
                  style={{
                    width: `${Math.min(
                      100,
                      Math.round((urgentGoal.currentValue / Math.max(1, urgentGoal.targetValue)) * 100)
                    )}%`
                  }}
                />
              </div>
            </div>
          </div>
        </button>
      )}
    </div>
  );
}
