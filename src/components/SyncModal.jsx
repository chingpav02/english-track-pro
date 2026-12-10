import React, { useState, useEffect } from 'react';
import QRCode from 'qrcode';
import {
  X,
  Cloud,
  QrCode,
  Copy,
  CheckCircle2,
  RefreshCw,
  Smartphone,
  UploadCloud,
  DownloadCloud,
  Link2,
  AlertCircle
} from 'lucide-react';
import { encodeStateToSyncToken, decodeSyncToken } from '../utils/sync';
import { playChime } from '../utils/analytics';

export default function SyncModal({
  isOpen,
  onClose,
  state,
  syncCode,
  cloudStatus,
  onSaveSyncCode,
  onCloudPush,
  onCloudPull,
  onMergeIncomingState
}) {
  const [tab, setTab] = useState('instant'); // 'instant' | 'cloud'
  const [syncUrl, setSyncUrl] = useState('');
  const [qrImg, setQrImg] = useState('');
  const [qrTooBig, setQrTooBig] = useState(false);
  const [copied, setCopied] = useState(false);
  const [pasteInput, setPasteInput] = useState('');
  const [importFeedback, setImportFeedback] = useState(null);
  const [draftCode, setDraftCode] = useState(syncCode || '');

  useEffect(() => {
    setDraftCode(syncCode || '');
  }, [syncCode]);

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    (async () => {
      const origin =
        window.location.hostname === 'localhost'
          ? 'https://english-track-pro.vercel.app'
          : window.location.origin;

      const compactToken = await encodeStateToSyncToken(state, true);
      const fullToken = await encodeStateToSyncToken(state, false);
      const fullLink = `${origin}/#sync=${fullToken}`;
      const qrLink = `${origin}/#sync=${compactToken}`;

      if (cancelled) return;
      setSyncUrl(fullLink);

      if (qrLink.length <= 2100) {
        setQrTooBig(false);
        QRCode.toDataURL(qrLink, { width: 240, margin: 1, errorCorrectionLevel: 'L' })
          .then((url) => {
            if (!cancelled) setQrImg(url);
          })
          .catch(() => setQrTooBig(true));
      } else {
        setQrTooBig(true);
        setQrImg('');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [isOpen, state]);

  if (!isOpen) return null;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(syncUrl);
      setCopied(true);
      playChime('success');
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setImportFeedback({ type: 'error', text: 'មិនអាច Copy អូតូបានទេ — សូម Copy ពីប្រអប់ខាងក្រោម។' });
    }
  };

  const handleImportLink = async (e) => {
    e.preventDefault();
    setImportFeedback(null);
    const decoded = await decodeSyncToken(pasteInput);
    if (!decoded) {
      setImportFeedback({
        type: 'error',
        text: 'Link ឬកូដ Sync មិនត្រឹមត្រូវទេ — សូម Copy Link ទាំងមូលពីឧបករណ៍ផ្សេង!'
      });
      return;
    }
    onMergeIncomingState(decoded);
    setPasteInput('');
    playChime('success');
    setImportFeedback({
      type: 'success',
      text: '✓ បញ្ចូល & បូកទិន្នន័យជោគជ័យ! មេរៀន វត្តមាន ពិន្ទុ និងកន្លែងរៀនចុងក្រោយត្រូវបាន Sync ស្មើគ្នាហើយ។'
    });
  };

  return (
    <div className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-5 sm:p-6 space-y-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Cloud className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-slate-900">
                Sync ទិន្នន័យ កុំព្យូទ័រ ⇄ ទូរសព្ទ
              </h2>
              <p className="text-xs text-slate-500">
                រក្សាមេរៀន វត្តមាន ពិន្ទុប្រឡង និងកន្លែងរៀនចុងក្រោយកុំឱ្យបាត់!
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Tabs */}
        <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-xl">
          <button
            onClick={() => setTab('instant')}
            className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
              tab === 'instant' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600'
            }`}
          >
            <QrCode className="w-4 h-4" /> QR / Link រហ័ស (ប្រើបានភ្លាម)
          </button>
          <button
            onClick={() => setTab('cloud')}
            className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
              tab === 'cloud' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600'
            }`}
          >
            <Cloud className="w-4 h-4" /> Auto Cloud Sync
          </button>
        </div>

        {/* TAB 1: INSTANT QR & LINK SYNC */}
        {tab === 'instant' && (
          <div className="space-y-4">
            {/* QR Box */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col items-center text-center space-y-3">
              <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Smartphone className="w-4 h-4 text-blue-600" />
                យកកាមេរ៉ាទូរសព្ទស្គេន QR នេះ ដើម្បីផ្ទេរទិន្នន័យចូលទូរសព្ទភ្លាម!
              </div>
              {qrImg && !qrTooBig ? (
                <img
                  src={qrImg}
                  alt="Sync Progress QR Code"
                  className="w-48 h-48 rounded-xl border border-slate-200 bg-white p-2 shadow-xs"
                />
              ) : (
                <div className="text-xs text-slate-500 p-4 rounded-xl bg-white border border-dashed border-slate-300">
                  ទិន្នន័យរបស់អ្នកច្រើនហើយ — សូមប្រើប៊ូតុង «Copy Link ទិន្នន័យ» ខាងក្រោមដើម្បីផ្ញើតាម Telegram/Messenger!
                </div>
              )}

              <button
                onClick={handleCopyLink}
                className="w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
              >
                {copied ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" /> បាន Copy Link រួចហើយ! ផ្ញើចូល Telegram ហើយចុចបើកលើទូរសព្ទ!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" /> Copy Link ទិន្នន័យ (ផ្ញើតាម Telegram ⇄ កុំព្យូទ័រ/ទូរសព្ទ)
                  </>
                )}
              </button>
            </div>

            {/* Paste Incoming Sync Link */}
            <form onSubmit={handleImportLink} className="space-y-2 pt-2 border-t border-slate-100">
              <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Link2 className="w-4 h-4 text-emerald-600" />
                ឬ Paste Link Sync ដែល Copy មកពីទូរសព្ទ / កុំព្យូទ័រផ្សេង៖
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={pasteInput}
                  onChange={(e) => setPasteInput(e.target.value)}
                  placeholder="Paste Link https://english-track-pro.vercel.app/#sync=..."
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-blue-500"
                />
                <button
                  type="submit"
                  disabled={!pasteInput.trim()}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white text-xs font-bold shrink-0 cursor-pointer"
                >
                  បញ្ចូល
                </button>
              </div>
              {importFeedback && (
                <div
                  className={`p-2.5 rounded-xl text-xs font-medium ${
                    importFeedback.type === 'success'
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-rose-50 text-rose-800 border border-rose-200'
                  }`}
                >
                  {importFeedback.text}
                </div>
              )}
            </form>
          </div>
        )}

        {/* TAB 2: AUTO CLOUD SYNC (VERCEL UPSTASH REDIS) */}
        {tab === 'cloud' && (
          <div className="space-y-4">
            <div
              className={`p-3.5 rounded-xl border text-xs flex items-start gap-2.5 ${
                cloudStatus.configured
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-amber-50 border-amber-200 text-amber-950'
              }`}
            >
              {cloudStatus.configured ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              )}
              <div>
                <div className="font-bold">
                  {cloudStatus.configured
                    ? '🟢 Cloud Sync ស្វ័យប្រវត្តិបានភ្ជាប់រួចរាល់!'
                    : 'មិនទាន់ភ្ជាប់ Free Cloud Storage លើ Vercel នៅឡើយទេ'}
                </div>
                <div className="mt-0.5 leading-relaxed opacity-90">
                  {cloudStatus.configured
                    ? cloudStatus.lastSyncedAt
                      ? `បាន Sync ចុងក្រោយ៖ ${new Date(cloudStatus.lastSyncedAt).toLocaleTimeString()}`
                      : 'ដាក់លេខកូដ Sync ដូចគ្នាទាំងលើកុំព្យូទ័រ និងទូរសព្ទ វានឹង Sync អូតូរាល់ពេលអ្នករៀន!'
                    : 'ដើម្បីឱ្យ Sync អូតូ ១០០% ដោយមិនបាច់ស្គេន QR៖ ចូល Vercel → english-track-pro → Storage → Create Database → ជ្រើស Upstash Redis (Free) → Connect → Redeploy! (ឥឡូវអ្នកអាចប្រើ Tab «QR / Link រហ័ស» បានភ្លាមៗ)'}
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-800">
                លេខកូដ Sync ផ្ទាល់ខ្លួន (ដាក់ដូចគ្នាទាំងកុំព្យូទ័រ និងទូរសព្ទ យ៉ាងតិច ៤ តួ)៖
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={draftCode}
                  onChange={(e) => setDraftCode(e.target.value)}
                  placeholder="ឧ. ching-study-2026"
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono-num focus:outline-none focus:border-blue-500"
                />
                <button
                  onClick={() => onSaveSyncCode(draftCode)}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
                >
                  រក្សាទុកកូដ
                </button>
              </div>
            </div>

            {cloudStatus.configured && syncCode && (
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <button
                  onClick={onCloudPush}
                  disabled={cloudStatus.syncing}
                  className="py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <UploadCloud className="w-4 h-4" /> រុញឡើង Cloud ឥឡូវ
                </button>
                <button
                  onClick={onCloudPull}
                  disabled={cloudStatus.syncing}
                  className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <DownloadCloud className="w-4 h-4" /> ទាញពី Cloud ឥឡូវ
                </button>
              </div>
            )}

            {cloudStatus.syncing && (
              <div className="text-xs text-blue-600 font-semibold flex items-center gap-1.5">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" /> កំពុង Sync ទិន្នន័យជាមួយ Cloud...
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
