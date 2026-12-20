import React, { useState, useEffect } from 'react';
import QRCode from 'qrcode';
import {
  Printer,
  FileText,
  Plus,
  Trash2,
  Scissors,
  BookOpen,
  CalendarCheck,
  AlertTriangle,
  Sparkles,
  CheckSquare,
  Type,
  Droplets,
  Volume2,
  Table2,
  Compass,
  MessageCircle
} from 'lucide-react';
import { DAY_LABELS_KM, formatDateISO } from '../data/defaultData';
import {
  ALL_12_TENSES,
  VERBS_V1_V2_V3,
  VERB_PATTERNS,
  REGULAR_ED_RULES
} from '../data/tensesVerbsData';
import {
  PRONOUNS_TABLE,
  WH_QUESTIONS_TABLE,
  WORD_ORDER_TRAPS,
  ARTICLES_AND_EXTRA_RULES
} from '../data/foundationsData';
import { PHRASE_CATEGORIES, DAILY_SPOKEN_PHRASES } from '../data/dailyPhrasesData';
import {
  CHINESE_TONES,
  PINYIN_INITIALS,
  CHINESE_LESSONS
} from '../data/chineseCoreData';
import {
  PINYIN_ALL_FINALS,
  WHOLE_SYLLABLES,
  TONE_SANDHI_RULES,
  TONE_PAIR_MATRIX,
  PINYIN_SPELLING_RULES
} from '../data/pinyinMasterData';
import { ZH_PHRASE_CATEGORIES, ZH_DAILY_PHRASES } from '../data/chinesePracticeData';
import { speakEnglish, playChime } from '../utils/analytics';

export default function PrintDocsView({
  state,
  stats,
  activeLang = 'en',
  initialTemplateId,
  onAddPrintableDoc,
  onUpdatePrintableDoc,
  onDeletePrintableDoc
}) {
  const [selectedDocId, setSelectedDocId] = useState(
    initialTemplateId ||
      (activeLang === 'zh' ? 'zh-pinyin' : state.printableDocs[0]?.id || 'sys-schedule-qr')
  );

  useEffect(() => {
    if (initialTemplateId) setSelectedDocId(initialTemplateId);
  }, [initialTemplateId]);

  useEffect(() => {
    if (activeLang === 'zh' && !selectedDocId.startsWith('zh-') && selectedDocId !== 'sys-schedule-qr' && selectedDocId !== 'sys-mistakes' && !selectedDocId.startsWith('doc-')) {
      setSelectedDocId('zh-pinyin');
    } else if (activeLang === 'en' && selectedDocId.startsWith('zh-')) {
      setSelectedDocId(state.printableDocs[0]?.id || 'sys-schedule-qr');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeLang]);

  const [fontSize, setFontSize] = useState('normal'); // 'compact' | 'normal' | 'large'
  const [inkSaver, setInkSaver] = useState(false);
  const [printPhraseCat, setPrintPhraseCat] = useState('ALL');
  const [printZhPhraseCat, setPrintZhPhraseCat] = useState('ALL');
  const [printHskLevel, setPrintHskLevel] = useState('ALL');

  // Desk QR Code for Printable Schedule Sheet
  const [deskQrUrl, setDeskQrUrl] = useState('');
  const todayIso = formatDateISO(new Date());

  useEffect(() => {
    const payload = `ENGT-CHECKIN|${state.profile.qrSecretToken}|DESK-PERMANENT`;
    QRCode.toDataURL(payload, { width: 200, margin: 1 })
      .then(setDeskQrUrl)
      .catch(() => {});
  }, [state.profile.qrSecretToken]);

  // Create New Custom Doc Modal State
  const [showNewDoc, setShowNewDoc] = useState(false);
  const [newDocTitle, setNewDocTitle] = useState('');
  const [newDocSubtitle, setNewDocSubtitle] = useState('');
  const [newDocLayout, setNewDocLayout] = useState('table'); // 'table' | 'flashcards' | 'notes'

  // Add Item to Selected Personal Doc
  const [itemEn, setItemEn] = useState('');
  const [itemPron, setItemPron] = useState('');
  const [itemKm, setItemKm] = useState('');
  const [itemEx, setItemEx] = useState('');

  const selectedPersonalDoc = state.printableDocs.find((d) => d.id === selectedDocId);

  const handleCreateDoc = (e) => {
    e.preventDefault();
    if (!newDocTitle.trim()) return;
    const doc = {
      id: `doc-${Date.now()}`,
      title: newDocTitle.trim(),
      subtitle: newDocSubtitle.trim() || 'ឯកសាររៀនអង់គ្លេសផ្ទាល់ខ្លួនសម្រាប់មើលខាងក្រៅ',
      category: 'custom',
      layout: newDocLayout,
      updatedAt: todayIso,
      items: []
    };
    onAddPrintableDoc(doc);
    setSelectedDocId(doc.id);
    setNewDocTitle('');
    setNewDocSubtitle('');
    setShowNewDoc(false);
    playChime('success');
  };

  const handleAddItem = (e) => {
    e.preventDefault();
    if (!selectedPersonalDoc || !itemEn.trim()) return;
    const updated = {
      ...selectedPersonalDoc,
      updatedAt: todayIso,
      items: [
        ...selectedPersonalDoc.items,
        {
          id: `it-${Date.now()}`,
          en: itemEn.trim(),
          pronunciation: itemPron.trim(),
          km: itemKm.trim(),
          example: itemEx.trim(),
          checked: false
        }
      ]
    };
    onUpdatePrintableDoc(updated);
    setItemEn('');
    setItemPron('');
    setItemKm('');
    setItemEx('');
  };

  const handleDeleteItem = (itemId) => {
    if (!selectedPersonalDoc) return;
    onUpdatePrintableDoc({
      ...selectedPersonalDoc,
      items: selectedPersonalDoc.items.filter((i) => i.id !== itemId)
    });
  };

  const handleChangeLayout = (layout) => {
    if (!selectedPersonalDoc) return;
    onUpdatePrintableDoc({ ...selectedPersonalDoc, layout });
  };

  const sizeClass =
    fontSize === 'compact'
      ? 'text-[11px] leading-snug'
      : fontSize === 'large'
      ? 'text-[15px] leading-relaxed'
      : 'text-[13px] leading-normal';

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
      {/* LEFT PANEL: Library & Editor (hidden on print) */}
      <div className="xl:col-span-4 space-y-4 no-print">
        {/* Print Action & Options Card */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">ស្ទូឌីយោឯកសារ Print A4</h2>
              <p className="text-xs text-slate-500">រៀបចំស្អាតសម្រាប់បោះពុម្ពមើលពេលឆ្ងាយពីកុំព្យូទ័រ</p>
            </div>
            <Printer className="w-5 h-5 text-blue-600" />
          </div>

          <button
            onClick={() => window.print()}
            className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-sm shadow-blue-600/20 transition flex items-center justify-center gap-2 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            បោះពុម្ពឥឡូវនេះ / Save PDF (A4)
          </button>

          {/* Font Size & Ink Saver Controls */}
          <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-slate-100">
            <div>
              <label className="text-[11px] font-semibold text-slate-500 flex items-center gap-1 mb-1">
                <Type className="w-3 h-3" /> ទំហំអក្សរក្រដាស
              </label>
              <select
                value={fontSize}
                onChange={(e) => setFontSize(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold bg-slate-50"
              >
                <option value="compact">តូច (ដាក់បានច្រើន)</option>
                <option value="normal">មធ្យម (ស្តង់ដារ A4)</option>
                <option value="large">ធំ (ងាយអាន)</option>
              </select>
            </div>
            <div>
              <label className="text-[11px] font-semibold text-slate-500 flex items-center gap-1 mb-1">
                <Droplets className="w-3 h-3" /> ទម្រង់ទឹកថ្នាំ
              </label>
              <button
                onClick={() => setInkSaver((v) => !v)}
                className={`w-full px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition cursor-pointer ${
                  inkSaver
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {inkSaver ? 'សន្សំទឹកថ្នាំ (ស-ខ្មៅ)' : 'ពណ៌ស្តង់ដារ'}
              </button>
            </div>
          </div>
        </div>

        {/* Built-in Smart Templates (cleanly filtered by active language!) */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-xs space-y-2">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider px-1">
            {activeLang === 'zh'
              ? 'ឯកសារស្វ័យប្រវត្តិ ភាសាចិន (Chinese A4)'
              : 'ឯកសារស្វ័យប្រវត្តិ ភាសាអង់គ្លេស (English A4)'}
          </div>
          {(activeLang === 'zh'
            ? [
                {
                  id: 'zh-pinyin',
                  title: 'តារាងភីនអ៊ីនពេញលេញ (23 + 36 + 16 + ច្បាប់ប្ដូរសំឡេង)',
                  desc: '4 សំឡេង, 23 ព្យញ្ជនៈ, 36 ស្រៈ, 16 ព្យាង្គរួម, Tone Sandhi & ក្បួនសរសេរ',
                  icon: BookOpen
                },
                {
                  id: 'zh-phrases',
                  title: `ឃ្លានិយាយចិនប្រចាំថ្ងៃ (${ZH_DAILY_PHRASES.length} ឃ្លា)`,
                  desc: 'អក្សរចិន + Pinyin + ខ្មែរ + ឆ្លើយតបគូ (ព្រីនតាមប្រភេទ)',
                  icon: MessageCircle
                },
                {
                  id: 'zh-hsk-vocab',
                  title: 'សង្ខេបវេយ្យាករណ៍ & ពាក្យ HSK 1–6',
                  desc: `រូបមន្តស្នូលទាំង ${CHINESE_LESSONS.length} មេរៀន + វាក្យសព្ទ HSK 1–6`,
                  icon: Table2
                },
                {
                  id: 'sys-schedule-qr',
                  title: 'កាលវិភាគរៀន + QR បិទលើតុ',
                  desc: 'តារាងធីកវត្តមានប្រចាំសប្ដាហ៍ និង QR ស្គេន',
                  icon: CalendarCheck
                },
                {
                  id: 'sys-mistakes',
                  title: `បញ្ជីកំហុសប្រឡងត្រូវរំឭក (${state.mistakeBank.length})`,
                  desc: 'ទាញយកស្វ័យប្រវត្តិពីសំណួរដែលធ្លាប់ធ្វើខុស',
                  icon: AlertTriangle
                }
              ]
            : [
                {
                  id: 'sys-schedule-qr',
                  title: 'កាលវិភាគរៀន + QR បិទលើតុ',
                  desc: 'មានតារាងធីកវត្តមានប្រចាំសប្ដាហ៍ និង QR ស្គេន',
                  icon: CalendarCheck
                },
                {
                  id: 'sys-phrases',
                  title: `ឃ្លានិយាយប្រចាំថ្ងៃ (${DAILY_SPOKEN_PHRASES.length} ឃ្លា)`,
                  desc: 'អាចជ្រើសព្រីនតាមស្ថានភាព ឬទាំងអស់សម្រាប់ទន្ទេញខាងក្រៅ',
                  icon: MessageCircle
                },
                {
                  id: 'sys-grammar',
                  title: 'តារាងទាំង ១២ កាលពេញលេញ (12 Tenses)',
                  desc: 'រូបមន្ត (+ / - / ?) ការប្រើប្រាស់ ពាក្យសម្គាល់ & ឧទាហរណ៍',
                  icon: BookOpen
                },
                {
                  id: 'sys-verbs',
                  title: `តារាងកិរិយាស័ព្ទ V1–V2–V3 (${VERBS_V1_V2_V3.length} ពាក្យ)`,
                  desc: 'បែងចែកតាមក្រុម A-A-A, A-B-B, A-B-C + ច្បាប់ -ed',
                  icon: Table2
                },
                {
                  id: 'sys-foundations',
                  title: 'សន្លឹកមូលដ្ឋានគ្រឹះ (Pronouns & Rules)',
                  desc: 'សព្វនាម ៥ ទម្រង់, ពាក្យសួរ ១២, លំដាប់ពាក្យ, Articles & If',
                  icon: Compass
                },
                {
                  id: 'sys-mistakes',
                  title: `បញ្ជីកំហុសប្រឡងត្រូវរំឭក (${state.mistakeBank.length})`,
                  desc: 'ទាញយកស្វ័យប្រវត្តិពីសំណួរដែលធ្លាប់ធ្វើខុស',
                  icon: AlertTriangle
                }
              ]
          ).map((tpl) => {
            const Icon = tpl.icon;
            const active = selectedDocId === tpl.id;
            return (
              <button
                key={tpl.id}
                onClick={() => setSelectedDocId(tpl.id)}
                className={`w-full text-left p-3 rounded-xl border transition flex items-start gap-3 cursor-pointer ${
                  active
                    ? 'bg-blue-50 border-blue-500 ring-1 ring-blue-500'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    active ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">{tpl.title}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{tpl.desc}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Category Picker when Printable Phrases Sheet is selected */}
        {selectedDocId === 'sys-phrases' && (
          <div className="bg-white rounded-2xl border border-blue-200 p-4 shadow-xs space-y-2">
            <label className="block text-xs font-bold text-slate-800">
              ជ្រើសក្រុមឃ្លានិយាយសម្រាប់បោះពុម្ពលើក្រដាស A4៖
            </label>
            <select
              value={printPhraseCat}
              onChange={(e) => setPrintPhraseCat(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-slate-50"
            >
              <option value="ALL">ទាំងអស់ ({DAILY_SPOKEN_PHRASES.length} ឃ្លា — គ្រប់ស្ថានភាព)</option>
              {PHRASE_CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label} ({DAILY_SPOKEN_PHRASES.filter((p) => p.category === c.id).length} ឃ្លា)
                </option>
              ))}
            </select>
            <p className="text-[11px] text-slate-500">
              💡 ណែនាំ៖ ព្រីន ១ ក្រុម/សប្ដាហ៍ (១២–១៦ ឃ្លា) ល្មមស្អាតលើក្រដាស A4 តែ ១ សន្លឹក ងាយកាន់មើល និងឆាប់ចាំ!
            </p>
          </div>
        )}

        {/* Category Picker for Chinese Printable Phrases */}
        {selectedDocId === 'zh-phrases' && (
          <div className="bg-white rounded-2xl border border-red-200 p-4 shadow-xs space-y-2">
            <label className="block text-xs font-bold text-slate-800">
              ជ្រើសក្រុមឃ្លានិយាយចិនសម្រាប់ព្រីនលើក្រដាស A4៖
            </label>
            <select
              value={printZhPhraseCat}
              onChange={(e) => setPrintZhPhraseCat(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-slate-50"
            >
              <option value="ALL">ទាំងអស់ ({ZH_DAILY_PHRASES.length} ឃ្លា — គ្រប់ស្ថានភាព)</option>
              {ZH_PHRASE_CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label} ({ZH_DAILY_PHRASES.filter((p) => p.category === c.id).length} ឃ្លា)
                </option>
              ))}
            </select>
          </div>
        )}

        {/* HSK Level Picker for Chinese Grammar & Vocab Print Sheet */}
        {selectedDocId === 'zh-hsk-vocab' && (
          <div className="bg-white rounded-2xl border border-red-200 p-4 shadow-xs space-y-2">
            <label className="block text-xs font-bold text-slate-800">
              ជ្រើសកម្រិត HSK សម្រាប់ព្រីនលើក្រដាស A4៖
            </label>
            <select
              value={printHskLevel}
              onChange={(e) => setPrintHskLevel(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-slate-50"
            >
              <option value="ALL">ទាំងអស់ HSK 1–6 ({CHINESE_LESSONS.length} មេរៀន)</option>
              {['HSK 1', 'HSK 2', 'HSK 3', 'HSK 4', 'HSK 5', 'HSK 6'].map((lv) => (
                <option key={lv} value={lv}>
                  {lv} ({CHINESE_LESSONS.filter((l) => l.level === lv).length} មេរៀន)
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Personal Custom Documents */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-xs space-y-2.5">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              ឯកសារផ្ទាល់ខ្លួន ({state.printableDocs.length})
            </span>
            <button
              onClick={() => setShowNewDoc((s) => !s)}
              className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> បង្កើតថ្មី
            </button>
          </div>

          {showNewDoc && (
            <form onSubmit={handleCreateDoc} className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
              <input
                type="text"
                required
                placeholder="ចំណងជើងឯកសារ (ឧ. ពាក្យ Tech សប្ដាហ៍ទី២)"
                value={newDocTitle}
                onChange={(e) => setNewDocTitle(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs"
              />
              <input
                type="text"
                placeholder="ចំណងជើងរង / គោលបំណង..."
                value={newDocSubtitle}
                onChange={(e) => setNewDocSubtitle(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs"
              />
              <select
                value={newDocLayout}
                onChange={(e) => setNewDocLayout(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs"
              >
                <option value="table">ទម្រង់តារាងពាក្យ & ប្រយោគ (A4 Table)</option>
                <option value="flashcards">ទម្រង់បណ្ណពាក្យកាត់បាន (Cut-out Flashcards)</option>
                <option value="notes">ទម្រង់កំណត់ត្រាអាន (Study Notes)</option>
              </select>
              <div className="flex justify-end gap-1.5">
                <button
                  type="button"
                  onClick={() => setShowNewDoc(false)}
                  className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs text-slate-600 cursor-pointer"
                >
                  បោះបង់
                </button>
                <button
                  type="submit"
                  className="px-3 py-1 rounded-lg bg-blue-600 text-white text-xs font-bold cursor-pointer"
                >
                  បង្កើត
                </button>
              </div>
            </form>
          )}

          <div className="space-y-2">
            {state.printableDocs.map((doc) => {
              const active = selectedDocId === doc.id;
              return (
                <div
                  key={doc.id}
                  onClick={() => setSelectedDocId(doc.id)}
                  className={`p-3 rounded-xl border transition flex items-start justify-between gap-2 cursor-pointer ${
                    active
                      ? 'bg-blue-50 border-blue-500 ring-1 ring-blue-500'
                      : 'bg-white border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        active ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {doc.layout === 'flashcards' ? (
                        <Scissors className="w-4 h-4" />
                      ) : (
                        <FileText className="w-4 h-4" />
                      )}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900">{doc.title}</div>
                      <div className="text-[11px] text-slate-500">
                        {doc.items.length} ចំណុច •{' '}
                        {doc.layout === 'flashcards'
                          ? 'បណ្ណកាត់'
                          : doc.layout === 'notes'
                          ? 'កំណត់ត្រា'
                          : 'តារាងពាក្យ'}
                      </div>
                    </div>
                  </div>
                  {state.printableDocs.length > 1 && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeletePrintableDoc(doc.id);
                        if (active) setSelectedDocId('sys-schedule-qr');
                      }}
                      className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                      title="លុបឯកសារ"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Inline Editor when a Personal Doc is selected */}
        {selectedPersonalDoc && (
          <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800">បន្ថែមពាក្យ / ប្រយោគចូលក្រដាសនេះ</span>
              <div className="flex gap-1">
                {[
                  { id: 'table', label: 'តារាង' },
                  { id: 'flashcards', label: 'បណ្ណកាត់' },
                  { id: 'notes', label: 'Notes' }
                ].map((ly) => (
                  <button
                    key={ly.id}
                    onClick={() => handleChangeLayout(ly.id)}
                    className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${
                      selectedPersonalDoc.layout === ly.id
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {ly.label}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleAddItem} className="space-y-2">
              <input
                type="text"
                required
                placeholder="ពាក្យ ឬប្រយោគអង់គ្លេស (ឧ. breakthrough)"
                value={itemEn}
                onChange={(e) => setItemEn(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-blue-500"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="ការអាន / ប្រភេទ (Optional)"
                  value={itemPron}
                  onChange={(e) => setItemPron(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs"
                />
                <input
                  type="text"
                  required
                  placeholder="បកប្រែភាសាខ្មែរ"
                  value={itemKm}
                  onChange={(e) => setItemKm(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs"
                />
              </div>
              <input
                type="text"
                placeholder="ប្រយោគឧទាហរណ៍អង់គ្លេស (Example sentence)"
                value={itemEx}
                onChange={(e) => setItemEx(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
              />
              <button
                type="submit"
                className="w-full py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> បន្ថែមចូលក្រដាស A4
              </button>
            </form>
          </div>
        )}
      </div>

      {/* RIGHT PANEL: LIVE A4 PRINTABLE PREVIEW SHEET */}
      <div className="xl:col-span-8">
        <div
          className={`print-sheet-wrapper bg-white rounded-2xl border border-slate-200 shadow-lg p-7 sm:p-10 mx-auto max-w-[215mm] min-h-[260mm] ${sizeClass} ${
            inkSaver ? 'ink-saver' : ''
          }`}
        >
          {/* A4 Document Header */}
          <div className="border-b-2 border-slate-900 pb-4 mb-5 flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-blue-700 mb-1">
                EnglishTrack Pro • Offline Study Document (A4)
              </div>
              <h1 className="text-xl font-extrabold text-slate-900 leading-tight">
                {selectedDocId === 'sys-schedule-qr'
                  ? 'កាលវិភាគរៀន & បណ្ណស្គេន QR បិទលើតុ'
                  : selectedDocId === 'zh-pinyin'
                  ? 'តារាងភីនអ៊ីនភាសាចិនពេញលេញ (23 ព្យញ្ជនៈ + 36 ស្រៈ + 16 ព្យាង្គរួម)'
                  : selectedDocId === 'zh-phrases'
                  ? 'ឃ្លានិយាយភាសាចិនប្រចាំថ្ងៃ (Everyday Spoken Mandarin)'
                  : selectedDocId === 'zh-hsk-vocab'
                  ? `សង្ខេបវេយ្យាករណ៍ & វាក្យសព្ទ ${printHskLevel === 'ALL' ? 'HSK 1–6' : printHskLevel} (汉字 + Pinyin + ខ្មែរ)`
                  : selectedDocId === 'sys-phrases'
                  ? 'សន្លឹកឃ្លានិយាយអង់គ្លេសប្រចាំថ្ងៃ (Everyday Spoken Phrases)'
                  : selectedDocId === 'sys-grammar'
                  ? 'តារាងទាំង ១២ កាលក្នុងភាសាអង់គ្លេស (Complete 12 Tenses)'
                  : selectedDocId === 'sys-verbs'
                  ? 'តារាងកិរិយាស័ព្ទមិនទៀងទាត់ V1 – V2 – V3 – V-ing'
                  : selectedDocId === 'sys-foundations'
                  ? 'សន្លឹកមូលដ្ឋានគ្រឹះអង់គ្លេស (Pronouns, Wh-Words & Core Rules)'
                  : selectedDocId === 'sys-mistakes'
                  ? 'បញ្ជីកំហុសប្រឡងត្រូវរំឭកឡើងវិញ (Exam Mistake Review Sheet)'
                  : selectedPersonalDoc?.title}
              </h1>
              <p className="text-xs text-slate-600 mt-1">
                {selectedDocId === 'sys-schedule-qr'
                  ? 'បោះពុម្ពបិទលើតុ ឬជញ្ជាំង — ស្គេន QR មុនម៉ោងរៀន និងធីកវត្តមានប្រចាំសប្ដាហ៍ដោយដៃ'
                  : selectedDocId === 'zh-pinyin'
                  ? 'សំឡេងទាំង ៤ + Tone Sandhi, ព្យញ្ជនៈ ២៣, ស្រៈពេញលេញ ៣៦, ព្យាង្គរួម ១៦, ក្បួនសរសេរ និងគូសំឡេង ១៦'
                  : selectedDocId === 'zh-phrases'
                  ? 'ហាត់និយាយ ៥ ឃ្លាចិនក្នុង ១ ថ្ងៃពេលនៅឆ្ងាយពីកុំព្យូទ័រ រួចធីកប្រអប់ ☐ ពេលចាំមាត់!'
                  : selectedDocId === 'zh-hsk-vocab'
                  ? `រូបមន្តប្រយោគស្នូល ${printHskLevel === 'ALL' ? 'HSK 1 → HSK 6' : printHskLevel} និងតារាងពាក្យសំខាន់សម្រាប់រំឭកលើក្រដាស`
                  : selectedDocId === 'sys-phrases'
                  ? 'ហាត់អានឮៗ ៥ ឃ្លាក្នុង ១ ថ្ងៃពេលនៅឆ្ងាយពីកុំព្យូទ័រ រួចធីកប្រអប់ ☐ ពេលចាំមាត់!'
                  : selectedDocId === 'sys-grammar'
                  ? 'រូបមន្តពេញលេញ (+ / - / ?) ការប្រើប្រាស់ ពាក្យសម្គាល់ និងឧទាហរណ៍សម្រាប់ព្រីនមើលខាងក្រៅ'
                  : selectedDocId === 'sys-verbs'
                  ? `${VERBS_V1_V2_V3.length} កិរិយាស័ព្ទសំខាន់បំផុតបែងចែកតាមក្រុមលំនាំ (A-A-A, A-B-B, A-B-C, A-B-A) + ច្បាប់ -ed`
                  : selectedDocId === 'sys-foundations'
                  ? 'តារាងសព្វនាម ៥ ទម្រង់, ពាក្យសួរ ១២ ពាក្យ, អន្ទាក់លំដាប់ពាក្យខ្មែរ–អង់គ្លេស, Articles, Passive & If-Clauses'
                  : selectedDocId === 'sys-mistakes'
                  ? 'អានរំឭកកំហុសទាំងនេះមុនពេលប្រឡងលើកក្រោយ ដើម្បីកុំឱ្យភ្លាត់ម្ដងទៀត!'
                  : selectedPersonalDoc?.subtitle}
              </p>
            </div>
            <div className="text-right text-[11px] text-slate-600 space-y-0.5 shrink-0">
              <div className="font-bold text-slate-900">{state.profile.name}</div>
              <div>
                កម្រិតបច្ចុប្បន្ន៖ <strong>{stats.estimatedLevel}</strong> → គោលដៅ៖{' '}
                <strong>{state.profile.targetLevel}</strong>
              </div>
              <div className="font-mono-num">ថ្ងៃបោះពុម្ព៖ {todayIso}</div>
            </div>
          </div>

          {/* TEMPLATE 1: WEEKLY SCHEDULE + DESK QR CODE */}
          {selectedDocId === 'sys-schedule-qr' && (
            <div className="space-y-6">
              {/* Desk QR Code Banner */}
              <div className="print-avoid-break rounded-xl border-2 border-dashed border-slate-400 p-4 flex flex-col sm:flex-row items-center gap-5 bg-slate-50/70">
                {deskQrUrl && (
                  <img
                    src={deskQrUrl}
                    alt="Desk Check-in QR"
                    className="w-32 h-32 rounded-lg border border-slate-300 bg-white p-1 shrink-0"
                  />
                )}
                <div className="space-y-1.5">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-blue-700">
                    DESK CHECK-IN QR CODE • បិទនៅតុរៀនរបស់អ្នក
                  </div>
                  <h2 className="text-base font-bold text-slate-900">
                    ស្គេនកូដនេះរាល់ថ្ងៃមុនចាប់ផ្ដើមម៉ោងរៀនអង់គ្លេស!
                  </h2>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    ពេលដល់ម៉ោងកំណត់ សូមបើកផ្ទាំង <strong>វត្តមាន & ស្គេនចូល</strong> លើកុំព្យូទ័រ រួចលើកក្រដាសនេះបង្ហាញកាមេរ៉ា Webcam ដើម្បីចុះវត្តមានដោយស្វ័យប្រវត្តិ។ អនុគ្រោះយឺត៖{' '}
                    <strong>{state.profile.gracePeriodMinutes} នាទី</strong>។
                  </p>
                  <div className="text-[11px] font-mono-num text-slate-500">
                    TOKEN: {state.profile.qrSecretToken} | CURRENT RANK: #{stats.yourRank} ({stats.totalXp} XP)
                  </div>
                </div>
              </div>

              {/* Strict Weekly Schedule Table with Paper Checkboxes */}
              <div className="print-avoid-break">
                <h3 className="text-sm font-extrabold text-slate-900 mb-2">
                  ១. កាលវិភាគរៀនប្រចាំសប្ដាហ៍ & តារាងធីកវត្តមានដោយដៃ
                </h3>
                <table className="w-full border-collapse border border-slate-400">
                  <thead>
                    <tr className="bg-slate-100 text-slate-900">
                      <th className="border border-slate-400 py-2 px-2.5 text-left font-bold">ថ្ងៃ</th>
                      <th className="border border-slate-400 py-2 px-2.5 text-left font-bold">ម៉ោងកំណត់</th>
                      <th className="border border-slate-400 py-2 px-2.5 text-center font-bold">នាទី</th>
                      <th className="border border-slate-400 py-2 px-2.5 text-left font-bold">ប្រធានបទផ្ដោត</th>
                      <th className="border border-slate-400 py-2 px-2.5 text-center font-bold">ធីកវត្តមាន (Paper)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {state.schedule.map((slot) => {
                      const d = DAY_LABELS_KM.find((x) => x.key === slot.day);
                      return (
                        <tr key={slot.day} className={slot.enabled ? '' : 'bg-slate-50 text-slate-500'}>
                          <td className="border border-slate-400 py-2 px-2.5 font-bold whitespace-nowrap">
                            {d.full} ({d.en})
                          </td>
                          <td className="border border-slate-400 py-2 px-2.5 font-mono-num whitespace-nowrap">
                            {slot.enabled ? `${slot.startTime} – ${slot.endTime}` : 'ថ្ងៃសម្រាក'}
                          </td>
                          <td className="border border-slate-400 py-2 px-2.5 text-center font-mono-num font-bold">
                            {slot.enabled ? `${slot.targetMinutes}m` : '—'}
                          </td>
                          <td className="border border-slate-400 py-2 px-2.5">{slot.focus}</td>
                          <td className="border border-slate-400 py-2 px-2.5 text-center whitespace-nowrap text-[11px]">
                            ☐ ទាន់ម៉ោង &nbsp; ☐ យឺត &nbsp; ☐ អវត្តមាន
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Active External Goals Checklist for Paper Motivation */}
              <div className="print-avoid-break">
                <h3 className="text-sm font-extrabold text-slate-900 mb-2">
                  ២. គោលដៅខាងក្រៅដែលត្រូវតាមឱ្យទាន់ (Active Catch-Up Goals)
                </h3>
                <div className="space-y-2">
                  {state.goals.map((g, i) => (
                    <div key={g.id} className="border border-slate-300 rounded-lg p-3">
                      <div className="flex justify-between font-bold text-slate-900">
                        <span>
                          {i + 1}. {g.title}
                        </span>
                        <span className="font-mono-num text-xs">
                          {g.currentValue}/{g.targetValue} {g.unit} • Deadline: {g.deadline}
                        </span>
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-700">
                        {g.milestones.map((m) => (
                          <span key={m.id}>
                            {m.done ? '☑' : '☐'} {m.text}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Handwritten Weekly Reflection Box */}
              <div className="print-avoid-break border border-slate-400 rounded-lg p-4">
                <div className="font-bold text-slate-900 text-xs mb-3">
                  ៣. កំណត់ត្រាដោយដៃប្រចាំសប្ដាហ៍ (ពាក្យថ្មី ឬចំណុចដែលត្រូវសួរបន្ថែម)៖
                </div>
                <div className="space-y-5">
                  <div className="border-b border-dotted border-slate-400 h-3" />
                  <div className="border-b border-dotted border-slate-400 h-3" />
                  <div className="border-b border-dotted border-slate-400 h-3" />
                </div>
              </div>
            </div>
          )}

          {/* CHINESE TEMPLATE A: COMPLETE PINYIN MASTER SHEET */}
          {selectedDocId === 'zh-pinyin' && (
            <div className="space-y-4 text-[10.5px]">
              <div className="print-avoid-break">
                <h3 className="text-xs font-extrabold text-slate-900 mb-1.5">
                  ១. សូរសំឡេងទាំង ៤ + សំឡេងស្រាល (4 Tones / 声调)
                </h3>
                <table className="w-full border-collapse border border-slate-400">
                  <thead>
                    <tr className="bg-slate-100">
                      <th className="border border-slate-400 py-1 px-2 text-left">សំឡេង</th>
                      <th className="border border-slate-400 py-1 px-2 text-left">សញ្ញា & លំនាំ</th>
                      <th className="border border-slate-400 py-1 px-2 text-left">របៀបអាន</th>
                      <th className="border border-slate-400 py-1 px-2 text-left">ឧទាហរណ៍</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CHINESE_TONES.map((t) => (
                      <tr key={t.id}>
                        <td className="border border-slate-400 py-1 px-2 font-bold">{t.num}</td>
                        <td className="border border-slate-400 py-1 px-2 font-mono-num">
                          {t.mark} ({t.contour})
                        </td>
                        <td className="border border-slate-400 py-1 px-2">{t.kmDesc}</td>
                        <td className="border border-slate-400 py-1 px-2 font-bold">
                          {t.sampleHanzi} ({t.samplePinyin}) = {t.sampleKm}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="print-avoid-break">
                <h3 className="text-xs font-extrabold text-slate-900 mb-1.5">
                  ២. ច្បាប់ប្ដូរសំឡេងពេលនិយាយជាប់គ្នា (Tone Sandhi / 变调)
                </h3>
                <div className="grid grid-cols-2 gap-1.5">
                  {TONE_SANDHI_RULES.map((r) => (
                    <div key={r.id} className="border border-slate-400 rounded p-2 space-y-1">
                      <div className="font-bold text-slate-900">{r.title}</div>
                      <div className="text-[10px] text-slate-700">{r.rule}</div>
                      <div className="text-[10px] font-mono-num text-red-700 font-bold">
                        {r.examples.map((ex) => `${ex.hanzi}(${ex.written}→${ex.spoken})`).join(' • ')}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="print-avoid-break">
                <h3 className="text-xs font-extrabold text-slate-900 mb-1.5">
                  ៣. ព្យញ្ជនៈដើមទាំង ២៣ តួ (23 Initials / 声母)
                </h3>
                <div className="grid grid-cols-3 gap-1.5">
                  {PINYIN_INITIALS.map((i) => (
                    <div key={i.sym} className="border border-slate-400 rounded p-1.5">
                      <strong className="font-mono-num text-red-700 text-xs">{i.sym}</strong> — {i.kmSound} •{' '}
                      <strong>{i.hanzi}</strong> ({i.pinyin}) {i.km}
                    </div>
                  ))}
                </div>
              </div>

              <div className="print-avoid-break">
                <h3 className="text-xs font-extrabold text-slate-900 mb-1.5">
                  ៤. ស្រៈពេញលេញទាំង {PINYIN_ALL_FINALS.length} តួ (Complete Finals / 韵母)
                </h3>
                <div className="grid grid-cols-3 gap-1.5">
                  {PINYIN_ALL_FINALS.map((f) => (
                    <div key={f.sym} className="border border-slate-400 rounded p-1.5">
                      <strong className="font-mono-num text-red-700 text-xs">{f.sym}</strong> — {f.kmSound} •{' '}
                      <strong>{f.hanzi}</strong> ({f.pinyin}) {f.km}
                    </div>
                  ))}
                </div>
              </div>

              <div className="print-avoid-break">
                <h3 className="text-xs font-extrabold text-slate-900 mb-1.5">
                  ៥. ព្យាង្គអានរួមទាំង ១៦ (整体认读音节) — អានផ្ទាល់កុំបំបែក!
                </h3>
                <div className="grid grid-cols-4 gap-1.5">
                  {WHOLE_SYLLABLES.map((w) => (
                    <div key={w.syl} className="border border-slate-400 rounded p-1.5">
                      <strong className="font-mono-num text-red-700">{w.syl}</strong> →{' '}
                      <strong>{w.hanzi}</strong> ({w.pinyin}) {w.km}
                    </div>
                  ))}
                </div>
              </div>

              <div className="print-avoid-break">
                <h3 className="text-xs font-extrabold text-slate-900 mb-1.5">
                  ៦. ក្បួនសរសេរ & ដាក់សញ្ញាសំឡេង Pinyin ទាំង ៤
                </h3>
                <div className="grid grid-cols-2 gap-1.5">
                  {PINYIN_SPELLING_RULES.map((sr) => (
                    <div key={sr.id} className="border border-slate-400 rounded p-2 space-y-0.5">
                      <div className="font-bold text-slate-900">{sr.title}</div>
                      <div className="font-mono-num font-bold text-red-700 text-[10px]">{sr.formula}</div>
                      <div className="text-[10px] text-slate-700">{sr.examples.join(' • ')}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="print-avoid-break">
                <h3 className="text-xs font-extrabold text-slate-900 mb-1.5">
                  ៧. តារាងគូសំឡេងទាំង ១៦ (4×4 Tone Pairs)
                </h3>
                <div className="grid grid-cols-4 gap-1.5">
                  {TONE_PAIR_MATRIX.map((tp) => (
                    <div key={tp.pair} className="border border-slate-400 rounded p-1.5">
                      <span className="font-mono-num font-bold text-red-700">[{tp.pair}]</span>{' '}
                      <strong>{tp.hanzi}</strong> ({tp.pinyin}) — {tp.km}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* CHINESE TEMPLATE B: EVERYDAY SPOKEN PHRASES A4 */}
          {selectedDocId === 'zh-phrases' && (
            <div className="space-y-4">
              {ZH_PHRASE_CATEGORIES.filter(
                (cat) => printZhPhraseCat === 'ALL' || cat.id === printZhPhraseCat
              ).map((cat) => {
                const list = ZH_DAILY_PHRASES.filter((p) => p.category === cat.id);
                return (
                  <div key={cat.id} className="space-y-1.5">
                    <h3 className="text-xs font-extrabold text-slate-900 bg-slate-100 border border-slate-400 px-2.5 py-1 rounded">
                      {cat.label} — {cat.zh} ({list.length} ឃ្លា)
                    </h3>
                    <table className="w-full border-collapse border border-slate-400 text-[11px]">
                      <thead>
                        <tr className="bg-slate-50 text-slate-800">
                          <th className="border border-slate-400 py-1 px-1 text-center w-7">#</th>
                          <th className="border border-slate-400 py-1 px-2 text-left">អក្សរចិន & Pinyin</th>
                          <th className="border border-slate-400 py-1 px-2 text-left">ន័យខ្មែរ</th>
                          <th className="border border-slate-400 py-1 px-2 text-left">ឆ្លើយតបគូ (Reply)</th>
                          <th className="border border-slate-400 py-1 px-1 text-center w-8">ចាំ</th>
                        </tr>
                      </thead>
                      <tbody>
                        {list.map((p, idx) => (
                          <tr key={p.id} className="print-avoid-break">
                            <td className="border border-slate-400 py-1 px-1 text-center font-mono-num font-bold">
                              {idx + 1}
                            </td>
                            <td className="border border-slate-400 py-1 px-2 align-top">
                              <div className="font-bold text-slate-900">{p.hanzi}</div>
                              <div className="font-mono-num text-[10px] text-red-700">{p.pinyin}</div>
                            </td>
                            <td className="border border-slate-400 py-1 px-2 align-top font-semibold text-slate-800">
                              {p.km}
                            </td>
                            <td className="border border-slate-400 py-1 px-2 align-top text-slate-700">
                              <div>{p.replyHanzi}</div>
                              <div className="font-mono-num text-[10px] text-slate-500">{p.replyPinyin}</div>
                            </td>
                            <td className="border border-slate-400 py-1 px-1 text-center">☐</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              })}
            </div>
          )}

          {/* CHINESE TEMPLATE C: HSK 1-6 GRAMMAR & CORE VOCABULARY */}
          {selectedDocId === 'zh-hsk-vocab' && (() => {
            const hskLessonsToPrint =
              printHskLevel === 'ALL'
                ? CHINESE_LESSONS
                : CHINESE_LESSONS.filter((l) => l.level === printHskLevel);
            const hskLabel = printHskLevel === 'ALL' ? 'HSK 1 → HSK 6' : printHskLevel;
            return (
              <div className="space-y-4 text-[11px]">
                <div className="print-avoid-break">
                  <h3 className="text-xs font-extrabold text-slate-900 mb-1.5">
                    ១. រូបមន្តវេយ្យាករណ៍ស្នូល {hskLabel}
                  </h3>
                  <table className="w-full border-collapse border border-slate-400">
                    <thead>
                      <tr className="bg-slate-100">
                        <th className="border border-slate-400 py-1 px-2 text-left">កម្រិត</th>
                        <th className="border border-slate-400 py-1 px-2 text-left">ប្រធានបទ</th>
                        <th className="border border-slate-400 py-1 px-2 text-left">រូបមន្តគន្លឹះ</th>
                      </tr>
                    </thead>
                    <tbody>
                      {hskLessonsToPrint.map((l) => (
                        <tr key={l.id} className="print-avoid-break">
                          <td className="border border-slate-400 py-1 px-2 font-bold whitespace-nowrap">{l.level}</td>
                          <td className="border border-slate-400 py-1 px-2 font-semibold">{l.title}</td>
                          <td className="border border-slate-400 py-1 px-2 font-mono-num text-red-800 font-bold">
                            {l.formula}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div>
                  <h3 className="text-xs font-extrabold text-slate-900 mb-1.5">
                    ២. តារាងវាក្យសព្ទគន្លឹះ {hskLabel} ({hskLessonsToPrint.reduce((a, l) => a + l.vocab.length, 0)} ពាក្យ)
                  </h3>
                  <table className="w-full border-collapse border border-slate-400">
                    <thead>
                      <tr className="bg-slate-100">
                        <th className="border border-slate-400 py-1 px-2 text-left">កម្រិត</th>
                        <th className="border border-slate-400 py-1 px-2 text-left">អក្សរចិន (汉字)</th>
                        <th className="border border-slate-400 py-1 px-2 text-left">Pinyin</th>
                        <th className="border border-slate-400 py-1 px-2 text-left">ន័យខ្មែរ</th>
                        <th className="border border-slate-400 py-1 px-2 text-left">ឧទាហរណ៍</th>
                        <th className="border border-slate-400 py-1 px-1 text-center w-8">ចាំ</th>
                      </tr>
                    </thead>
                    <tbody>
                      {hskLessonsToPrint.flatMap((l) =>
                        l.vocab.map((v, i) => (
                          <tr key={`${l.id}-${i}`} className="print-avoid-break">
                            <td className="border border-slate-400 py-1 px-2 font-bold whitespace-nowrap">{l.level}</td>
                            <td className="border border-slate-400 py-1 px-2 font-extrabold text-sm">{v.hanzi}</td>
                            <td className="border border-slate-400 py-1 px-2 font-mono-num text-red-700 font-bold">
                              {v.pinyin}
                            </td>
                            <td className="border border-slate-400 py-1 px-2 font-semibold">{v.km}</td>
                            <td className="border border-slate-400 py-1 px-2 text-slate-700">{v.example}</td>
                            <td className="border border-slate-400 py-1 px-1 text-center">☐</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })()}

          {/* TEMPLATE 1B: EVERYDAY SPOKEN PHRASES A4 POCKET SHEET */}
          {selectedDocId === 'sys-phrases' && (
            <div className="space-y-4">
              {PHRASE_CATEGORIES.filter(
                (cat) => printPhraseCat === 'ALL' || cat.id === printPhraseCat
              ).map((cat) => {
                const list = DAILY_SPOKEN_PHRASES.filter((p) => p.category === cat.id);
                return (
                  <div key={cat.id} className="space-y-1.5">
                    <h3 className="text-xs font-extrabold text-slate-900 bg-slate-100 border border-slate-400 px-2.5 py-1 rounded">
                      {cat.label} — {cat.en} ({list.length} ឃ្លា)
                    </h3>
                    <table className="w-full border-collapse border border-slate-400 text-[11px]">
                      <thead>
                        <tr className="bg-slate-50 text-slate-800">
                          <th className="border border-slate-400 py-1 px-1.5 text-center w-7">#</th>
                          <th className="border border-slate-400 py-1 px-2 text-left">ឃ្លានិយាយអង់គ្លេស</th>
                          <th className="border border-slate-400 py-1 px-2 text-left">ន័យខ្មែរ & គន្លឹះ</th>
                          <th className="border border-slate-400 py-1 px-2 text-left">ឆ្លើយតបធម្មជាតិ (Reply)</th>
                          <th className="border border-slate-400 py-1 px-1 text-center w-9">ចាំ</th>
                        </tr>
                      </thead>
                      <tbody>
                        {list.map((p, idx) => (
                          <tr key={p.id} className="print-avoid-break">
                            <td className="border border-slate-400 py-1 px-1.5 text-center font-mono-num font-bold">
                              {idx + 1}
                            </td>
                            <td className="border border-slate-400 py-1 px-2 font-bold text-slate-900 align-top">
                              {p.en}
                            </td>
                            <td className="border border-slate-400 py-1 px-2 align-top">
                              <div className="font-semibold text-blue-900">{p.km}</div>
                              <div className="text-[10px] text-slate-600">{p.tip}</div>
                            </td>
                            <td className="border border-slate-400 py-1 px-2 italic text-slate-700 align-top">
                              “{p.reply}”
                            </td>
                            <td className="border border-slate-400 py-1 px-1 text-center">☐</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              })}
            </div>
          )}

          {/* TEMPLATE 2: COMPLETE 12 ENGLISH TENSES A4 SHEET */}
          {selectedDocId === 'sys-grammar' && (
            <div className="space-y-4">
              <table className="w-full border-collapse border border-slate-400 text-[11px]">
                <thead>
                  <tr className="bg-slate-100 text-slate-900">
                    <th className="border border-slate-400 py-1.5 px-2 text-left font-bold">កាល (12 Tenses)</th>
                    <th className="border border-slate-400 py-1.5 px-2 text-left font-bold">រូបមន្ត (+ / - / ?)</th>
                    <th className="border border-slate-400 py-1.5 px-2 text-left font-bold">ការប្រើប្រាស់ & សម្គាល់</th>
                    <th className="border border-slate-400 py-1.5 px-2 text-left font-bold">ឧទាហរណ៍</th>
                  </tr>
                </thead>
                <tbody>
                  {ALL_12_TENSES.map((row) => (
                    <tr key={row.id} className="print-avoid-break">
                      <td className="border border-slate-400 py-1.5 px-2 align-top">
                        <div className="font-bold text-slate-900">
                          {row.name} {row.core ? '★' : ''}
                        </div>
                        <div className="text-[10px] text-slate-600">{row.khmer}</div>
                      </td>
                      <td className="border border-slate-400 py-1.5 px-2 align-top font-mono-num">
                        <div className="font-bold text-blue-900">+ {row.positive}</div>
                        <div className="text-slate-600">- {row.negative}</div>
                        <div className="text-slate-600">? {row.question}</div>
                      </td>
                      <td className="border border-slate-400 py-1.5 px-2 align-top">
                        <div>{row.usageKm}</div>
                        <div className="text-[10px] text-slate-600 mt-0.5">
                          <strong>សម្គាល់៖</strong> {row.signals}
                        </div>
                      </td>
                      <td className="border border-slate-400 py-1.5 px-2 align-top">
                        <div className="italic text-slate-900">“{row.examples.pos}”</div>
                        <div className="text-[10px] text-slate-600 mt-0.5">{row.examples.km}</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="print-avoid-break rounded-xl border border-slate-400 p-3.5 bg-slate-50/70 text-xs">
                <div className="font-extrabold text-slate-900 mb-1.5">
                  ★ កាលមានផ្កាយ ៦ ជាកាលសំខាន់បំផុតដែលប្រើប្រមាណ 90% ក្នុងជីវិតប្រចាំថ្ងៃ!
                </div>
                <ul className="list-disc pl-5 space-y-0.5 text-slate-800">
                  <li>
                    <strong>didn’t / doesn’t / will + V1 ជានិច្ច៖</strong> <em>I didn’t go</em>, <em>She doesn’t work</em>, <em>I will study</em>។
                  </li>
                  <li>
                    <strong>Present Perfect (have/has + V3):</strong> <strong>for</strong> + រយៈពេល (for 2 months) • <strong>since</strong> + ចំណុចចាប់ផ្ដើម (since January)។
                  </li>
                  <li>
                    <strong>at / on / in:</strong> <strong>at</strong> + ម៉ោង (at 7:30 PM) • <strong>on</strong> + ថ្ងៃ (on Monday) • <strong>in</strong> + ខែ/ឆ្នាំ/ពេលព្រឹក។
                  </li>
                </ul>
              </div>
            </div>
          )}

          {/* TEMPLATE 2B: COMPLETE V1 - V2 - V3 IRREGULAR VERBS A4 SHEET */}
          {selectedDocId === 'sys-verbs' && (
            <div className="space-y-4">
              {Object.entries(VERB_PATTERNS).map(([patternKey, meta]) => {
                const verbsInGroup = VERBS_V1_V2_V3.filter((v) => v.pattern === patternKey);
                return (
                  <div key={patternKey} className="space-y-1.5">
                    <h3 className="text-xs font-extrabold text-slate-900 bg-slate-100 border border-slate-400 px-2.5 py-1 rounded">
                      {meta.label} ({verbsInGroup.length} ពាក្យ)
                    </h3>
                    <table className="w-full border-collapse border border-slate-400 text-[11px]">
                      <thead>
                        <tr className="bg-slate-50 text-slate-800">
                          <th className="border border-slate-400 py-1 px-2 text-left font-bold">V1 (ដើម)</th>
                          <th className="border border-slate-400 py-1 px-2 text-left font-bold">V2 (Past)</th>
                          <th className="border border-slate-400 py-1 px-2 text-left font-bold">V3 (Participle)</th>
                          <th className="border border-slate-400 py-1 px-2 text-left font-bold">V-ing</th>
                          <th className="border border-slate-400 py-1 px-2 text-left font-bold">ន័យខ្មែរ</th>
                          <th className="border border-slate-400 py-1 px-1.5 text-center font-bold w-10">ចាំ</th>
                        </tr>
                      </thead>
                      <tbody>
                        {verbsInGroup.map((v) => (
                          <tr key={v.id} className="print-avoid-break">
                            <td className="border border-slate-400 py-1 px-2 font-mono-num font-bold text-slate-900">
                              {v.v1}
                            </td>
                            <td className="border border-slate-400 py-1 px-2 font-mono-num font-bold text-blue-800">
                              {v.v2}
                            </td>
                            <td className="border border-slate-400 py-1 px-2 font-mono-num font-bold text-violet-800">
                              {v.v3}
                            </td>
                            <td className="border border-slate-400 py-1 px-2 font-mono-num text-slate-600">
                              {v.ving}
                            </td>
                            <td className="border border-slate-400 py-1 px-2 text-slate-800">{v.km}</td>
                            <td className="border border-slate-400 py-1 px-1.5 text-center">☐</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              })}

              {/* Regular -ed rules footer box */}
              <div className="print-avoid-break rounded-xl border border-slate-400 p-3 bg-slate-50/70 text-[11px]">
                <div className="font-extrabold text-slate-900 mb-1">
                  ច្បាប់បន្ថែម -ed សម្រាប់កិរិយាស័ព្ទទៀងទាត់ (Regular Verbs: V2 = V3 = V1 + ed)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {REGULAR_ED_RULES.map((r, i) => (
                    <div key={i}>
                      <strong>{i + 1}. {r.rule}:</strong> <span className="font-mono-num">{r.example}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TEMPLATE 2C: CORE FOUNDATIONS A4 CHEAT SHEET */}
          {selectedDocId === 'sys-foundations' && (
            <div className="space-y-4 text-[11px]">
              {/* 1. Pronouns */}
              <div className="print-avoid-break">
                <h3 className="text-xs font-extrabold text-slate-900 mb-1.5">
                  ១. តារាងសព្វនាមទាំង ៥ ទម្រង់ (Pronouns)
                </h3>
                <table className="w-full border-collapse border border-slate-400">
                  <thead>
                    <tr className="bg-slate-100">
                      <th className="border border-slate-400 py-1 px-2 text-left">Subject</th>
                      <th className="border border-slate-400 py-1 px-2 text-left">Object</th>
                      <th className="border border-slate-400 py-1 px-2 text-left">Possessive Adj</th>
                      <th className="border border-slate-400 py-1 px-2 text-left">Possessive Pron</th>
                      <th className="border border-slate-400 py-1 px-2 text-left">Reflexive</th>
                      <th className="border border-slate-400 py-1 px-2 text-left">ខ្មែរ</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PRONOUNS_TABLE.map((p) => (
                      <tr key={p.subject}>
                        <td className="border border-slate-400 py-1 px-2 font-mono-num font-bold">{p.subject}</td>
                        <td className="border border-slate-400 py-1 px-2 font-mono-num">{p.object}</td>
                        <td className="border border-slate-400 py-1 px-2 font-mono-num font-bold text-blue-900">{p.possAdj}</td>
                        <td className="border border-slate-400 py-1 px-2 font-mono-num">{p.possPron}</td>
                        <td className="border border-slate-400 py-1 px-2 font-mono-num">{p.reflexive}</td>
                        <td className="border border-slate-400 py-1 px-2">{p.km}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* 2. Word Order Traps */}
              <div className="print-avoid-break">
                <h3 className="text-xs font-extrabold text-slate-900 mb-1.5">
                  ២. អន្ទាក់លំដាប់ពាក្យ «ខ្មែរ vs អង់គ្លេស» (ត្រូវចាំ ៥ ក្បួននេះ!)
                </h3>
                <div className="space-y-1.5">
                  {WORD_ORDER_TRAPS.map((t, i) => (
                    <div key={i} className="border border-slate-400 rounded p-2">
                      <strong>{i + 1}. {t.title}:</strong>{' '}
                      <span className="line-through text-rose-700">{t.wrong}</span> →{' '}
                      <strong className="text-emerald-800">{t.right}</strong>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3. Wh-Questions */}
              <div className="print-avoid-break">
                <h3 className="text-xs font-extrabold text-slate-900 mb-1.5">
                  ៣. ពាក្យសួរទាំង ១២ (Wh-Questions & How...)
                </h3>
                <div className="grid grid-cols-2 gap-1.5">
                  {WH_QUESTIONS_TABLE.map((w) => (
                    <div key={w.word} className="border border-slate-400 rounded p-1.5">
                      <strong className="font-mono-num text-blue-900">{w.word}</strong> ({w.km}) —{' '}
                      <span className="italic">{w.example}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4. Articles, Countable, Conditionals, Passive */}
              <div className="print-avoid-break">
                <h3 className="text-xs font-extrabold text-slate-900 mb-1.5">
                  ៤. ច្បាប់ Articles, Countable, If-Conditionals & Passive Voice
                </h3>
                <div className="space-y-1.5">
                  {ARTICLES_AND_EXTRA_RULES.map((r, i) => (
                    <div key={i} className="border border-slate-400 rounded p-2 bg-slate-50/70">
                      <div className="font-bold text-slate-900">{r.topic}</div>
                      <div className="font-mono-num text-blue-900 font-semibold">{r.formula}</div>
                      <div className="text-slate-700">{r.km}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TEMPLATE 3: EXAM MISTAKE REVIEW SHEET */}
          {selectedDocId === 'sys-mistakes' && (
            <div className="space-y-4">
              {state.mistakeBank.length === 0 ? (
                <div className="p-8 text-center border border-dashed border-slate-300 rounded-xl text-slate-500">
                  មិនទាន់មានកំហុសប្រឡងទេ — សូមសាកល្បងធ្វើតេស្តក្នុងផ្នែក «ការប្រឡង»!
                </div>
              ) : (
                <div className="space-y-3">
                  {state.mistakeBank.map((m, idx) => (
                    <div
                      key={m.id}
                      className="print-avoid-break border border-slate-400 rounded-xl p-3.5 space-y-1.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="font-bold text-slate-900">
                          {idx + 1}. {m.prompt}
                        </div>
                        <span className="text-xs whitespace-nowrap font-semibold text-slate-600">
                          {m.mastered ? '☑ ចាំហើយ' : '☐ ត្រូវរំឭក'}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-4 text-xs">
                        <span className="text-rose-700">
                          ធ្លាប់ឆ្លើយខុស៖ <span className="line-through font-bold">{m.yourAnswer}</span>
                        </span>
                        <span className="text-emerald-800 font-bold">
                          ចម្លើយត្រឹមត្រូវ៖ {m.correctAnswer}
                        </span>
                      </div>
                      <div className="text-xs text-slate-700 bg-slate-50 p-2 rounded border border-slate-200">
                        <strong>ពន្យល់៖</strong> {m.explanationKm}
                        {m.example && (
                          <span className="block mt-0.5 text-blue-800">
                            <strong>ឧទាហរណ៍៖</strong> “{m.example}”
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TEMPLATE 4: PERSONAL DOCUMENT (TABLE / FLASHCARDS / NOTES) */}
          {selectedPersonalDoc && (
            <div>
              {selectedPersonalDoc.items.length === 0 ? (
                <div className="p-10 text-center border-2 border-dashed border-slate-300 rounded-xl text-slate-500">
                  មិនទាន់មានពាក្យ ឬកំណត់ត្រាក្នុងឯកសារនេះនៅឡើយទេ។ សូមបន្ថែមនៅផ្នែកខាងឆ្វេង!
                </div>
              ) : selectedPersonalDoc.layout === 'flashcards' ? (
                /* CUT-OUT FLASHCARDS A4 GRID */
                <div>
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500 mb-3">
                    <Scissors className="w-3.5 h-3.5" />
                    កាត់តាមបន្ទាត់ដាច់ៗដើម្បីដាក់តាមហោប៉ៅ យកទៅមើលពេលនៅឆ្ងាយពីកុំព្យូទ័រ!
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {selectedPersonalDoc.items.map((item, idx) => (
                      <div
                        key={item.id}
                        className="print-avoid-break border-2 border-dashed border-slate-400 rounded-xl p-3.5 flex flex-col justify-between min-h-[125px] relative group"
                      >
                        <button
                          onClick={() => handleDeleteItem(item.id)}
                          className="no-print absolute top-2 right-2 p-1 rounded bg-rose-50 text-rose-500 opacity-0 group-hover:opacity-100 transition cursor-pointer"
                          title="លុបបណ្ណនេះ"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                        <div>
                          <div className="flex items-center justify-between text-[10px] text-slate-500 mb-1">
                            <span className="font-mono-num font-bold">CARD #{idx + 1}</span>
                            <span>{item.pronunciation}</span>
                          </div>
                          <div className="font-extrabold text-slate-900 text-base leading-snug flex items-center gap-1.5">
                            <span>{item.en}</span>
                            <button
                              type="button"
                              onClick={() => speakEnglish(item.en, 0.9)}
                              className="no-print text-blue-500 hover:text-blue-700 cursor-pointer"
                              title="ស្តាប់សំឡេង"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                        <div className="mt-2 pt-2 border-t border-slate-200">
                          <div className="font-semibold text-blue-900">{item.km}</div>
                          {item.example && (
                            <div className="text-[11px] text-slate-600 italic mt-0.5">{item.example}</div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : selectedPersonalDoc.layout === 'notes' ? (
                /* STUDY NOTES SHEET */
                <div className="space-y-3">
                  {selectedPersonalDoc.items.map((item, idx) => (
                    <div
                      key={item.id}
                      className="print-avoid-break border-l-4 border-blue-600 bg-slate-50/70 border border-slate-200 rounded-r-xl p-3.5 relative group"
                    >
                      <button
                        onClick={() => handleDeleteItem(item.id)}
                        className="no-print absolute top-2 right-2 p-1 rounded bg-rose-50 text-rose-500 opacity-0 group-hover:opacity-100 transition cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                      <div className="flex items-baseline justify-between gap-2">
                        <div className="font-extrabold text-slate-900">
                          {idx + 1}. {item.en}{' '}
                          {item.pronunciation && (
                            <span className="font-normal text-slate-500 text-xs">{item.pronunciation}</span>
                          )}
                        </div>
                        <span className="text-xs text-slate-500">☐ ចាំហើយ</span>
                      </div>
                      <div className="text-blue-900 font-semibold mt-1">{item.km}</div>
                      {item.example && (
                        <div className="text-slate-600 italic mt-1">ឧទាហរណ៍៖ “{item.example}”</div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                /* STANDARD A4 VOCAB & PHRASE TABLE */
                <table className="w-full border-collapse border border-slate-400">
                  <thead>
                    <tr className="bg-slate-100 text-slate-900">
                      <th className="border border-slate-400 py-2 px-2 text-center font-bold w-8">#</th>
                      <th className="border border-slate-400 py-2 px-2.5 text-left font-bold">
                        ពាក្យ / ឃ្លាអង់គ្លេស
                      </th>
                      <th className="border border-slate-400 py-2 px-2.5 text-left font-bold">ន័យភាសាខ្មែរ</th>
                      <th className="border border-slate-400 py-2 px-2.5 text-left font-bold">ប្រយោគឧទាហរណ៍</th>
                      <th className="border border-slate-400 py-2 px-2 text-center font-bold w-14">ធីក</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedPersonalDoc.items.map((item, idx) => (
                      <tr key={item.id} className="print-avoid-break group">
                        <td className="border border-slate-400 py-2 px-2 text-center font-mono-num font-bold">
                          {idx + 1}
                        </td>
                        <td className="border border-slate-400 py-2 px-2.5 align-top">
                          <div className="font-bold text-slate-900 flex items-center gap-1.5">
                            <span>{item.en}</span>
                            <button
                              type="button"
                              onClick={() => speakEnglish(item.en, 0.9)}
                              className="no-print text-blue-500 hover:text-blue-700 cursor-pointer"
                              title="ស្តាប់សំឡេង"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          {item.pronunciation && (
                            <div className="text-[11px] font-mono-num text-slate-500">{item.pronunciation}</div>
                          )}
                        </td>
                        <td className="border border-slate-400 py-2 px-2.5 align-top font-medium text-slate-800">
                          {item.km}
                        </td>
                        <td className="border border-slate-400 py-2 px-2.5 align-top italic text-slate-700">
                          {item.example}
                        </td>
                        <td className="border border-slate-400 py-2 px-2 text-center align-top">
                          <span className="text-base leading-none">☐</span>
                          <button
                            onClick={() => handleDeleteItem(item.id)}
                            className="no-print block mx-auto mt-1 text-slate-300 hover:text-rose-600 cursor-pointer"
                            title="លុបជួរនេះ"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}

          {/* A4 Footer */}
          <div className="mt-8 pt-3 border-t border-slate-300 flex items-center justify-between text-[10px] text-slate-500">
            <span>
              «វិន័យរៀន ១៥–៦០ នាទីរាល់ថ្ងៃ ឈ្នះទេពកោសល្យដែលមិនខំប្រឹង» — EnglishTrack Pro
            </span>
            <span className="font-mono-num">A4 Study Sheet</span>
          </div>
        </div>
      </div>
    </div>
  );
}
