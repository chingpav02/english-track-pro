import React, { useState } from 'react';
import { User, Download, Upload, RotateCcw, Trash2, Save, ShieldCheck, BellRing, AlertTriangle } from 'lucide-react';
import { playChime } from '../utils/analytics';

export default function SettingsView({
  state,
  onUpdateProfile,
  onTestAlarm,
  onImportState,
  onResetDemo,
  onStartFresh
}) {
  const [name, setName] = useState(state.profile.name);
  const [targetLevel, setTargetLevel] = useState(state.profile.targetLevel);
  const [gracePeriod, setGracePeriod] = useState(state.profile.gracePeriodMinutes);
  const [qrToken, setQrToken] = useState(state.profile.qrSecretToken);
  const [alarmEnabled, setAlarmEnabled] = useState(state.profile.alarmEnabled !== false);
  const [autoAbsentEnabled, setAutoAbsentEnabled] = useState(
    state.profile.autoAbsentEnabled !== false
  );
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    onUpdateProfile({
      ...state.profile,
      name: name.trim() || 'សិស្សអង់គ្លេស (You)',
      targetLevel,
      gracePeriodMinutes: Number(gracePeriod) || 10,
      qrSecretToken: qrToken.trim() || 'ENGT-PERSONAL-2026',
      alarmEnabled,
      autoAbsentEnabled
    });
    setSavedNotice(true);
    playChime('success');
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const requestBrowserNotification = async () => {
    if (!('Notification' in window)) {
      alert('Browser នេះមិនគាំទ្រ Desktop Notification ទេ តែសំឡេងរោទិ៍ក្នុងកម្មវិធីនៅតែដំណើរការ!');
      return;
    }
    const perm = await Notification.requestPermission();
    if (perm === 'granted') {
      new Notification('EnglishTrack Pro — បើកដាស់តឿនជោគជ័យ!', {
        body: 'ប្រព័ន្ធនឹងជូនដំណឹង ៥ នាទីមុនម៉ោងរៀនអង់គ្លេសរបស់អ្នក។'
      });
      playChime('success');
    } else {
      alert('អ្នកមិនទាន់អនុញ្ញាត Notification ទេ — តែសំឡេងរោទិ៍ក្នុងកម្មវិធីនៅតែដាស់តឿនអ្នកបាន!');
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `englishtrack-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (parsed && parsed.profile && parsed.schedule) {
          onImportState(parsed);
          playChime('success');
          alert('នាំចូលទិន្នន័យ Backup ជោគជ័យ!');
        } else {
          alert('File JSON មិនត្រឹមត្រូវតាមទម្រង់ EnglishTrack Pro ទេ។');
        }
      } catch {
        alert('មិនអាចអាន File JSON បានទេ។');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="max-w-3xl space-y-5">
      {/* Profile Settings */}
      <form
        onSubmit={handleSaveProfile}
        className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-xs space-y-4"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">ព័ត៌មានផ្ទាល់ខ្លួន & វិន័យស្គេនចូល</h2>
              <p className="text-xs text-slate-500">បង្ហាញលើផ្ទាំងវិភាគ តារាងចំណាត់ថ្នាក់ និងក្រដាស Print A4</p>
            </div>
          </div>
          {savedNotice && (
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
              ✓ បានរក្សាទុក!
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">ឈ្មោះបង្ហាញ (Your Name)</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">គោលដៅកម្រិតអង់គ្លេស (Target Level)</label>
            <select
              value={targetLevel}
              onChange={(e) => setTargetLevel(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
            >
              <option value="A2">A2 — Elementary</option>
              <option value="B1">B1 — Intermediate (ទំនាក់ទំនង & អានការងារ)</option>
              <option value="B2">B2 — Upper-Intermediate (ស្ទាត់ជំនាញ)</option>
              <option value="C1">C1 — Advanced</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              នាទីអនុគ្រោះមុនចាត់ទុកថា «យឺត» (Grace Period)
            </label>
            <input
              type="number"
              min={0}
              max={60}
              value={gracePeriod}
              onChange={(e) => setGracePeriod(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-mono-num"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              លេខកូដ QR ផ្ទាល់ខ្លួន (Personal QR Token)
            </label>
            <input
              type="text"
              value={qrToken}
              onChange={(e) => setQrToken(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-mono-num"
            />
          </div>
        </div>

        {/* Discipline & Alarm Toggles */}
        <div className="pt-3 border-t border-slate-100 space-y-2.5">
          <label className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/80 cursor-pointer">
            <input
              type="checkbox"
              checked={alarmEnabled}
              onChange={(e) => setAlarmEnabled(e.target.checked)}
              className="mt-1 accent-blue-600"
            />
            <div className="text-xs">
              <div className="font-bold text-slate-900 flex items-center gap-1.5">
                <BellRing className="w-3.5 h-3.5 text-blue-600" />
                បើកសំឡេងរោទិ៍ & ដាស់តឿនម៉ោងរៀន (៥ នាទីមុនម៉ោង និងដល់ម៉ោងកំណត់)
              </div>
              <div className="text-slate-500 mt-0.5">
                បន្លឺសំឡេងរោទិ៍ និងលោតផ្ទាំងរំឭកឱ្យស្គេន QR ចូលរៀនទាន់ពេលវេលា
              </div>
            </div>
          </label>

          <label className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/80 cursor-pointer">
            <input
              type="checkbox"
              checked={autoAbsentEnabled}
              onChange={(e) => setAutoAbsentEnabled(e.target.checked)}
              className="mt-1 accent-blue-600"
            />
            <div className="text-xs">
              <div className="font-bold text-slate-900 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                កត់ «អវត្តមាន» ដោយស្វ័យប្រវត្តិសម្រាប់ថ្ងៃរៀនដែលរំលងកន្លងមក
              </div>
              <div className="text-slate-500 mt-0.5">
                រក្សាវិន័យពិតប្រាកដ៖ បើថ្ងៃណាមានកាលវិភាគរៀនតែមិនបានស្គេន ប្រព័ន្ធនឹងកត់ជាអវត្តមាន (អាចប្ដូរជា «សុំច្បាប់» ក្នុងប្រតិទិនបាន)
              </div>
            </div>
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Save className="w-4 h-4" /> រក្សាទុកការកំណត់
          </button>
          <button
            type="button"
            onClick={requestBrowserNotification}
            className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <BellRing className="w-4 h-4 text-blue-600" /> អនុញ្ញាត Desktop Notification
          </button>
          <button
            type="button"
            onClick={onTestAlarm}
            className="px-4 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-bold cursor-pointer"
          >
            សាកល្បងសំឡេងរោទិ៍
          </button>
        </div>
      </form>

      {/* Data Backup & Reset */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-xs space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">រក្សាទុកទិន្នន័យ (Backup & Reset)</h3>
            <p className="text-xs text-slate-500">
              ទិន្នន័យទាំងអស់រក្សាទុកដោយស្វ័យប្រវត្តិក្នុង Browser (LocalStorage) — អ្នកអាច Export ទុកសុវត្ថិភាពបានគ្រប់ពេល
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            onClick={handleExportJson}
            className="py-3 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4 text-blue-600" /> ទាញយកទិន្នន័យ Backup (JSON)
          </button>

          <label className="py-3 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer">
            <Upload className="w-4 h-4 text-emerald-600" /> នាំចូលទិន្នន័យ Backup (JSON)
            <input type="file" accept=".json" onChange={handleImportJson} className="hidden" />
          </label>
        </div>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-3">
          <button
            onClick={() => {
              if (window.confirm('តើអ្នកចង់សម្អាតប្រវត្តិគំរូចេញ ដើម្បីចាប់ផ្ដើមកត់ត្រាថ្មីពីថ្ងៃទី ១ របស់អ្នកពិតប្រាកដមែនទេ?')) {
                onStartFresh();
              }
            }}
            className="px-4 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Trash2 className="w-4 h-4" /> ចាប់ផ្ដើមថ្មីពីថ្ងៃទី ១ (លុបទិន្នន័យគំរូ)
          </button>

          <button
            onClick={() => {
              if (window.confirm('ស្តារទិន្នន័យគំរូឡើងវិញ?')) {
                onResetDemo();
              }
            }}
            className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> ស្តារទិន្នន័យគំរូដើមឡើងវិញ
          </button>
        </div>
      </div>
    </div>
  );
}
