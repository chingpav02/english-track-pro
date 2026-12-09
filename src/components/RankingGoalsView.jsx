import React, { useState } from 'react';
import {
  Trophy,
  Target,
  Plus,
  Trash2,
  CheckCircle2,
  Circle,
  Flame,
  TrendingUp,
  UserPlus,
  Calendar,
  Award,
  ArrowUpRight,
  Flag
} from 'lucide-react';
import { getOffsetDateISO } from '../data/defaultData';
import { playChime } from '../utils/analytics';

const GOAL_CATEGORIES = {
  catchup: { label: 'តាមឱ្យទាន់មិត្ត/ក្រុម', cls: 'bg-blue-50 text-blue-700 border-blue-200' },
  vocab: { label: 'វាក្យសព្ទ & ប្រយោគ', cls: 'bg-violet-50 text-violet-700 border-violet-200' },
  exam: { label: 'ប្រឡង / វិញ្ញាបនបត្រ', cls: 'bg-amber-50 text-amber-700 border-amber-200' },
  work: { label: 'ការងារ / Tech Docs', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  speaking: { label: 'ស្តាប់ & និយាយ', cls: 'bg-rose-50 text-rose-700 border-rose-200' }
};

export default function RankingGoalsView({
  state,
  stats,
  onAddPeer,
  onDeletePeer,
  onAddGoal,
  onUpdateGoal,
  onDeleteGoal
}) {
  // Add peer modal/form
  const [showPeerForm, setShowPeerForm] = useState(false);
  const [peerName, setPeerName] = useState('');
  const [peerRole, setPeerRole] = useState('មិត្តរួមថ្នាក់ / ក្រុមការងារ');
  const [peerLevel, setPeerLevel] = useState('B1');
  const [peerXp, setPeerXp] = useState(2200);
  const [peerScore, setPeerScore] = useState(82);
  const [peerHours, setPeerHours] = useState(7.5);
  const [peerNote, setPeerNote] = useState('');

  // Add goal form
  const [showGoalForm, setShowGoalForm] = useState(false);
  const [goalTitle, setGoalTitle] = useState('');
  const [goalCategory, setGoalCategory] = useState('catchup');
  const [goalPriority, setGoalPriority] = useState('high');
  const [goalDeadline, setGoalDeadline] = useState(getOffsetDateISO(30));
  const [goalTarget, setGoalTarget] = useState(100);
  const [goalUnit, setGoalUnit] = useState('ពាក្យ');
  const [goalNote, setGoalNote] = useState('');
  const [goalMilestonesText, setGoalMilestonesText] = useState('');

  // Quick add milestone per goal
  const [newMilestoneInputs, setNewMilestoneInputs] = useState({});

  const handleCreatePeer = (e) => {
    e.preventDefault();
    if (!peerName.trim()) return;
    onAddPeer({
      id: `peer-${Date.now()}`,
      name: peerName.trim(),
      role: peerRole.trim() || 'គោលដៅប្រៀបធៀប',
      level: peerLevel,
      xp: Number(peerXp) || 1500,
      avgScore: Number(peerScore) || 75,
      weeklyHours: Number(peerHours) || 6,
      streak: 10,
      note: peerNote.trim() || 'អ្នកដែលខ្ញុំចង់តាមឱ្យទាន់!'
    });
    setPeerName('');
    setPeerNote('');
    setShowPeerForm(false);
    playChime('success');
  };

  const handleCreateGoal = (e) => {
    e.preventDefault();
    if (!goalTitle.trim()) return;
    const msLines = goalMilestonesText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean)
      .map((text, idx) => ({ id: `ms-${Date.now()}-${idx}`, text, done: false }));

    onAddGoal({
      id: `goal-${Date.now()}`,
      title: goalTitle.trim(),
      category: goalCategory,
      priority: goalPriority,
      deadline: goalDeadline,
      currentValue: 0,
      targetValue: Math.max(1, Number(goalTarget) || 100),
      unit: goalUnit.trim() || 'ចំណុច',
      note: goalNote.trim(),
      milestones:
        msLines.length > 0
          ? msLines
          : [{ id: `ms-${Date.now()}-0`, text: 'ចាប់ផ្ដើមអនុវត្តជំហានដំបូង', done: false }]
    });
    setGoalTitle('');
    setGoalNote('');
    setGoalMilestonesText('');
    setShowGoalForm(false);
    playChime('success');
  };

  const toggleMilestone = (goal, msId) => {
    const updated = {
      ...goal,
      milestones: goal.milestones.map((m) => (m.id === msId ? { ...m, done: !m.done } : m))
    };
    onUpdateGoal(updated);
    playChime('success');
  };

  const addMilestoneToGoal = (goal) => {
    const txt = (newMilestoneInputs[goal.id] || '').trim();
    if (!txt) return;
    onUpdateGoal({
      ...goal,
      milestones: [...goal.milestones, { id: `ms-${Date.now()}`, text: txt, done: false }]
    });
    setNewMilestoneInputs((prev) => ({ ...prev, [goal.id]: '' }));
  };

  const incrementGoalValue = (goal, delta) => {
    const nextVal = Math.max(0, Math.min(goal.targetValue, goal.currentValue + delta));
    onUpdateGoal({ ...goal, currentValue: nextVal });
    if (nextVal === goal.targetValue) playChime('success');
  };

  const daysUntil = (isoDate) => {
    const diff = Math.ceil((new Date(isoDate) - new Date()) / (1000 * 60 * 60 * 24));
    return diff;
  };

  return (
    <div className="space-y-6">
      {/* Catch-up Radar Banner */}
      <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-indigo-950 to-blue-950 p-6 text-white shadow-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7 space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold">
              <Trophy className="w-3.5 h-3.5 text-amber-400" />
              ចំណាត់ថ្នាក់របស់អ្នក៖ #{stats.yourRank} / {stats.totalRanked} • កម្រិត {stats.tier.name} ({stats.tier.km})
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold">
              {stats.nextRival
                ? `គោលដៅបន្ទាប់ដែលត្រូវវ៉ាដាច់៖ ${stats.nextRival.name}`
                : 'អបអរសាទរ! អ្នកកំពុងនាំមុខចំណាត់ថ្នាក់លេខ #1!'}
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              {stats.nextRival ? (
                <>
                  បច្ចុប្បន្នអ្នកមាន <strong className="text-white font-mono-num">{stats.totalXp} XP</strong> ហើយខ្វះតែ{' '}
                  <strong className="text-amber-300 font-mono-num">{stats.xpGapToNext} XP</strong> ទៀតប៉ុណ្ណោះដើម្បីតាមទាន់{' '}
                  <strong className="text-white">{stats.nextRival.name}</strong> ({stats.nextRival.level})។
                  បើរក្សាវិន័យស្គេនចូលទាន់ម៉ោង និងប្រឡងរៀងរាល់សប្ដាហ៍ អ្នកនឹងវ៉ាដាច់ក្នុងប្រមាណ{' '}
                  <strong className="text-emerald-300">{stats.estimatedDaysToOvertake} ថ្ងៃទៀត</strong>!
                </>
              ) : (
                'បន្តរក្សា Streak និងបន្ថែមអ្នកប្រៀបធៀបកម្រិតខ្ពស់ជាងនេះ (ឧ. B2/C1) ដើម្បីអភិវឌ្ឍខ្លួនបន្ថែម!'
              )}
            </p>
          </div>

          {stats.nextRival && (
            <div className="lg:col-span-5 bg-white/10 backdrop-blur rounded-2xl p-4 border border-white/15 space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-blue-200">អ្នក ({stats.totalXp} XP)</span>
                <span className="text-amber-300">{stats.nextRival.name} ({stats.nextRival.xp} XP)</span>
              </div>
              <div className="h-3 rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-400 to-emerald-400 transition-all duration-500"
                  style={{
                    width: `${Math.min(100, Math.round((stats.totalXp / Math.max(1, stats.nextRival.xp)) * 100))}%`
                  }}
                />
              </div>
              <div className="grid grid-cols-3 gap-2 pt-1 text-center text-xs">
                <div className="bg-white/5 rounded-xl p-2">
                  <div className="text-[10px] text-slate-300">ពិន្ទុប្រឡង</div>
                  <div className="font-bold font-mono-num mt-0.5">
                    {stats.avgExamScore}% <span className="text-slate-400">vs</span> {stats.nextRival.avgScore}%
                  </div>
                </div>
                <div className="bg-white/5 rounded-xl p-2">
                  <div className="text-[10px] text-slate-300">ម៉ោង/សប្ដាហ៍</div>
                  <div className="font-bold font-mono-num mt-0.5">
                    {(stats.weeklyMinutes / 60).toFixed(1)}h <span className="text-slate-400">vs</span> {stats.nextRival.weeklyHours}h
                  </div>
                </div>
                <div className="bg-white/5 rounded-xl p-2">
                  <div className="text-[10px] text-slate-300">ព្យាករណ៍វ៉ាដាច់</div>
                  <div className="font-bold text-emerald-300 font-mono-num mt-0.5">
                    ~{stats.estimatedDaysToOvertake} ថ្ងៃ
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* SECTION 1: Peer Catch-up Leaderboard */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                តារាងចំណាត់ថ្នាក់ (Peer Catch-up Leaderboard)
              </h3>
              <p className="text-xs text-slate-500">
                អ្នកអាចបន្ថែមមិត្តភក្តិ ឬអ្នកពូកែដែលអ្នកចង់តាមឱ្យទាន់ ដើម្បីប្រៀបធៀបល្បឿន និងចំណាត់ថ្នាក់ពិតប្រាកដ
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowPeerForm((s) => !s)}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <UserPlus className="w-4 h-4" /> បន្ថែមអ្នកចង់តាមឱ្យទាន់
          </button>
        </div>

        {/* Add Peer Form */}
        {showPeerForm && (
          <form
            onSubmit={handleCreatePeer}
            className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3"
          >
            <div className="text-xs font-bold text-slate-800">បន្ថែមមិត្តភក្តិ / គោលដៅប្រៀបធៀបថ្មី</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
              <input
                type="text"
                required
                placeholder="ឈ្មោះ (ឧ. រតនា)"
                value={peerName}
                onChange={(e) => setPeerName(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs lg:col-span-2"
              />
              <input
                type="text"
                placeholder="តួនាទី (ឧ. មិត្តរួមថ្នាក់)"
                value={peerRole}
                onChange={(e) => setPeerRole(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
              />
              <select
                value={peerLevel}
                onChange={(e) => setPeerLevel(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
              >
                <option value="A1">A1</option>
                <option value="A2">A2</option>
                <option value="A2+">A2+</option>
                <option value="B1">B1</option>
                <option value="B2">B2</option>
                <option value="C1">C1</option>
              </select>
              <input
                type="number"
                placeholder="XP គោលដៅ"
                value={peerXp}
                onChange={(e) => setPeerXp(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-mono-num"
              />
              <input
                type="number"
                placeholder="ពិន្ទុមធ្យម %"
                min={0}
                max={100}
                value={peerScore}
                onChange={(e) => setPeerScore(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-mono-num"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <input
                type="text"
                placeholder="កំណត់សម្គាល់ (ឧ. គាត់អានឯកសារអង់គ្លេសលឿនណាស់...)"
                value={peerNote}
                onChange={(e) => setPeerNote(e.target.value)}
                className="flex-1 min-w-[220px] px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowPeerForm(false)}
                  className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-600 cursor-pointer"
                >
                  បោះបង់
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 cursor-pointer"
                >
                  បន្ថែមចូលតារាង
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Leaderboard Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500 bg-slate-50/80">
                <th className="py-2.5 px-3 font-semibold rounded-tl-xl">លេខរៀង</th>
                <th className="py-2.5 px-3 font-semibold">ឈ្មោះ & តួនាទី</th>
                <th className="py-2.5 px-3 font-semibold">កម្រិត</th>
                <th className="py-2.5 px-3 font-semibold">ពិន្ទុប្រឡង</th>
                <th className="py-2.5 px-3 font-semibold">ម៉ោង/សប្ដាហ៍</th>
                <th className="py-2.5 px-3 font-semibold">XP សរុប</th>
                <th className="py-2.5 px-3 font-semibold">គម្លាតពីអ្នក</th>
                <th className="py-2.5 px-3 font-semibold rounded-tr-xl text-right">សកម្មភាព</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {stats.leaderboard.map((person, idx) => {
                const rank = idx + 1;
                const diff = person.xp - stats.totalXp;
                return (
                  <tr
                    key={person.id}
                    className={`${
                      person.isYou
                        ? 'bg-blue-50/90 font-semibold'
                        : 'hover:bg-slate-50/70'
                    } transition`}
                  >
                    <td className="py-3 px-3 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center justify-center w-7 h-7 rounded-lg text-xs font-extrabold font-mono-num ${
                          rank === 1
                            ? 'bg-amber-400 text-amber-950'
                            : rank === 2
                            ? 'bg-slate-300 text-slate-800'
                            : rank === 3
                            ? 'bg-orange-200 text-orange-900'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        #{rank}
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900">{person.name}</span>
                        {person.isYou && (
                          <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-blue-600 text-white">
                            អ្នក (YOU)
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {person.role}
                        {person.note ? ` • ${person.note}` : ''}
                      </div>
                    </td>
                    <td className="py-3 px-3">
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                        {person.level}
                      </span>
                    </td>
                    <td className="py-3 px-3 font-mono-num text-xs font-bold text-slate-800">
                      {person.avgScore}%
                    </td>
                    <td className="py-3 px-3 font-mono-num text-xs text-slate-600">
                      {person.weeklyHours} ម៉ោង
                    </td>
                    <td className="py-3 px-3 font-mono-num text-sm font-extrabold text-slate-900">
                      {person.xp.toLocaleString()} XP
                    </td>
                    <td className="py-3 px-3 text-xs font-mono-num whitespace-nowrap">
                      {person.isYou ? (
                        <span className="text-blue-600 font-bold">ទីតាំងបច្ចុប្បន្ន</span>
                      ) : diff > 0 ? (
                        <span className="text-rose-600 font-bold">នាំមុខអ្នក +{diff} XP</span>
                      ) : (
                        <span className="text-emerald-600 font-bold">អ្នកនាំមុខ +{Math.abs(diff)} XP</span>
                      )}
                    </td>
                    <td className="py-3 px-3 text-right">
                      {!person.isYou && (
                        <button
                          onClick={() => onDeletePeer(person.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                          title="លុបចេញ"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* SECTION 2: External Goals Manager */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                គោលដៅខាងក្រៅផ្ទាល់ខ្លួន (External Goals & Milestones)
              </h3>
              <p className="text-xs text-slate-500">
                បន្ថែមគោលដៅខាងក្រៅណាក៏បាន (សាលា ការងារ ប្រឡង IELTS/TOEIC ឬតាមឱ្យទាន់ក្រុម) — ធីកជំហានរងនីមួយៗទទួលបាន +45 XP!
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowGoalForm((s) => !s)}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer"
          >
            <Plus className="w-4 h-4" /> បន្ថែមគោលដៅខាងក្រៅថ្មី
          </button>
        </div>

        {/* Add External Goal Form */}
        {showGoalForm && (
          <form
            onSubmit={handleCreateGoal}
            className="bg-white rounded-2xl border border-blue-200 p-5 shadow-xs space-y-4"
          >
            <h4 className="text-sm font-bold text-slate-900">បង្កើតគោលដៅខាងក្រៅថ្មី</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">ឈ្មោះគោលដៅ</label>
                <input
                  type="text"
                  required
                  value={goalTitle}
                  onChange={(e) => setGoalTitle(e.target.value)}
                  placeholder="ឧ. តាមឱ្យទាន់ក្រុមការងារក្នុងការប្រជុំអង់គ្លេស / ប្រឡង IELTS 6.0"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">ប្រភេទគោលដៅ</label>
                <select
                  value={goalCategory}
                  onChange={(e) => setGoalCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                >
                  {Object.entries(GOAL_CATEGORIES).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">កាលបរិច្ឆេទកំណត់ (Deadline)</label>
                <input
                  type="date"
                  required
                  value={goalDeadline}
                  onChange={(e) => setGoalDeadline(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono-num"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">ចំនួនគោលដៅ (លេខ)</label>
                <input
                  type="number"
                  min={1}
                  value={goalTarget}
                  onChange={(e) => setGoalTarget(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono-num"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">ឯកតា (Unit)</label>
                <input
                  type="text"
                  value={goalUnit}
                  onChange={(e) => setGoalUnit(e.target.value)}
                  placeholder="ឧ. ពាក្យ, មេរៀន, អត្ថបទ, ម៉ោង"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">អាទិភាព</label>
                <select
                  value={goalPriority}
                  onChange={(e) => setGoalPriority(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                >
                  <option value="high">អាទិភាពខ្ពស់ (Urgent)</option>
                  <option value="medium">មធ្យម</option>
                  <option value="low">ធម្មតា</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">កំណត់សម្គាល់ខ្លី</label>
                <input
                  type="text"
                  value={goalNote}
                  onChange={(e) => setGoalNote(e.target.value)}
                  placeholder="យុទ្ធសាស្ត្រអនុវត្ត..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                ជំហានរង / Milestones (ដាក់ ១ បន្ទាត់ក្នុង ១ ជំហាន)
              </label>
              <textarea
                rows={3}
                value={goalMilestonesText}
                onChange={(e) => setGoalMilestonesText(e.target.value)}
                placeholder={'ប្រឡង A2 ឱ្យបាន 80%+\nអានអត្ថបទអង់គ្លេស 10 អត្ថបទ\nហាត់និយាយ Shadowing 20 ថ្ងៃជាប់'}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowGoalForm(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold cursor-pointer"
              >
                បោះបង់
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 cursor-pointer"
              >
                រក្សាទុកគោលដៅ
              </button>
            </div>
          </form>
        )}

        {/* Goal Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {state.goals.map((goal) => {
            const cat = GOAL_CATEGORIES[goal.category] || GOAL_CATEGORIES.catchup;
            const pct = Math.min(100, Math.round((goal.currentValue / Math.max(1, goal.targetValue)) * 100));
            const leftDays = daysUntil(goal.deadline);

            return (
              <div
                key={goal.id}
                className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${cat.cls}`}>
                        {cat.label}
                      </span>
                      {goal.priority === 'high' && (
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200 flex items-center gap-1">
                          <Flag className="w-3 h-3" /> សំខាន់ខ្លាំង
                        </span>
                      )}
                      <span className="text-[11px] text-slate-500 flex items-center gap-1 font-mono-num">
                        <Calendar className="w-3 h-3" />
                        {leftDays >= 0 ? `នៅសល់ ${leftDays} ថ្ងៃ` : `ហួស ${Math.abs(leftDays)} ថ្ងៃ`}
                      </span>
                    </div>
                    <button
                      onClick={() => onDeleteGoal(goal.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                      title="លុបគោលដៅ"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <h4 className="text-base font-bold text-slate-900 mt-2">{goal.title}</h4>
                  {goal.note && <p className="text-xs text-slate-500 mt-1">{goal.note}</p>}

                  {/* Numeric Progress Bar + Quick Stepper */}
                  <div className="mt-4 p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-semibold text-slate-600">វឌ្ឍនភាពគោលដៅ</span>
                      <span className="font-mono-num font-extrabold text-blue-700">
                        {goal.currentValue} / {goal.targetValue} {goal.unit} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-slate-200 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          pct >= 100 ? 'bg-emerald-500' : 'bg-blue-600'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between mt-2.5">
                      <span className="text-[11px] text-slate-500">បន្ថែមវឌ្ឍនភាពរហ័ស៖</span>
                      <div className="flex gap-1.5">
                        <button
                          onClick={() => incrementGoalValue(goal, -1)}
                          className="px-2 py-0.5 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
                        >
                          -1
                        </button>
                        <button
                          onClick={() => incrementGoalValue(goal, 1)}
                          className="px-2.5 py-0.5 rounded-lg bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 cursor-pointer"
                        >
                          +1
                        </button>
                        <button
                          onClick={() => incrementGoalValue(goal, 5)}
                          className="px-2.5 py-0.5 rounded-lg bg-blue-50 text-blue-700 border border-blue-200 text-xs font-bold hover:bg-blue-100 cursor-pointer"
                        >
                          +5
                        </button>
                        <button
                          onClick={() => incrementGoalValue(goal, 10)}
                          className="px-2.5 py-0.5 rounded-lg bg-blue-50 text-blue-700 border border-blue-200 text-xs font-bold hover:bg-blue-100 cursor-pointer"
                        >
                          +10
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Checklist Milestones */}
                  <div className="mt-4 space-y-2">
                    <div className="text-xs font-bold text-slate-700">
                      ជំហានរង ({goal.milestones.filter((m) => m.done).length}/{goal.milestones.length})
                    </div>
                    {goal.milestones.map((ms) => (
                      <button
                        key={ms.id}
                        onClick={() => toggleMilestone(goal, ms.id)}
                        className="w-full text-left flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-50 transition cursor-pointer"
                      >
                        {ms.done ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        ) : (
                          <Circle className="w-4 h-4 text-slate-300 shrink-0 mt-0.5" />
                        )}
                        <span
                          className={`text-xs ${
                            ms.done ? 'line-through text-slate-400' : 'text-slate-700 font-medium'
                          }`}
                        >
                          {ms.text}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Add milestone inline */}
                <div className="pt-3 border-t border-slate-100 flex gap-2">
                  <input
                    type="text"
                    value={newMilestoneInputs[goal.id] || ''}
                    onChange={(e) =>
                      setNewMilestoneInputs((prev) => ({ ...prev, [goal.id]: e.target.value }))
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addMilestoneToGoal(goal);
                      }
                    }}
                    placeholder="បន្ថែមជំហានរងថ្មី..."
                    className="flex-1 px-3 py-1.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-blue-500"
                  />
                  <button
                    onClick={() => addMilestoneToGoal(goal)}
                    className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
                  >
                    បន្ថែម
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
