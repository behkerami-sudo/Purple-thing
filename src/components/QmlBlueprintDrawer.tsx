import React, { useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { QML_BLUEPRINT_SNIPPETS } from '../data/shellData';

interface QmlBlueprintDrawerProps {
  open: boolean;
  onClose: () => void;
}

const TABS = [
  { key: 'install', label: 'Install Steps' },
  { key: 'tokens', label: 'Theme Tokens' },
  { key: 'clock', label: 'Clock QML' },
  { key: 'controlCenter', label: 'Control Center' },
] as const;

export const QmlBlueprintDrawer: React.FC<QmlBlueprintDrawerProps> = ({ open, onClose }) => {
  const [tab, setTab] = useState<keyof typeof QML_BLUEPRINT_SNIPPETS>('install');
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const code = QML_BLUEPRINT_SNIPPETS[tab];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[120] bg-black/45 flex justify-end" onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-[540px] max-w-[95vw] h-full bg-[#18181D] text-[#FAF8FC] border-l border-white/10 shadow-2xl flex flex-col"
      >
        <div className="p-4 border-b border-white/8 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold">Qt / QML Export Blueprint</h2>
            <p className="text-xs text-white/55 mt-0.5">
              Optimized for Vorsente/tablet-shell on ARM64 Mali GPU (zero live blur)
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/8 hover:bg-white/15 flex items-center justify-center cursor-pointer"
          >
            <X size={15} />
          </button>
        </div>

        <div className="px-4 pt-3 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                tab === t.key ? 'bg-[#7B52D1] text-white' : 'bg-[#24242B] text-white/70 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex-1 p-4 overflow-hidden flex flex-col gap-3">
          <div className="relative flex-1 rounded-2xl bg-[#111115] border border-white/8 overflow-hidden flex flex-col">
            <div className="px-3.5 py-2 border-b border-white/6 flex items-center justify-between">
              <span className="text-[11px] text-white/55 font-mono-ui">{tab === 'install' ? 'shell.sh' : `${tab}.qml`}</span>
              <button
                type="button"
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#25252D] hover:bg-[#31313B] text-[11px] font-medium cursor-pointer"
              >
                {copied ? <Check size={12} className="text-[#6DD58C]" /> : <Copy size={12} />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
            <pre className="flex-1 p-4 overflow-auto text-[12px] leading-relaxed font-mono-ui text-[#E7E3EF]">
              {code}
            </pre>
          </div>
          <p className="text-[11px] text-white/55 leading-relaxed">
            This studio runs in the browser and cannot edit files directly on your Arch Linux tablet. Use the scripts above inside <span className="font-mono-ui text-white/80">~/tablet-shell</span> to apply the exact Nothing OS layout, Doto dot-matrix font, and opaque Mali-friendly theme.
          </p>
        </div>
      </div>
    </div>
  );
};
