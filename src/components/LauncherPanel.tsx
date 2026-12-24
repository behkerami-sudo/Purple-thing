import React, { useMemo, useState } from 'react';
import { List, Search } from 'lucide-react';
import { LAUNCHER_APPS, type ShellAppId } from '../data/shellData';
import { AppIcon } from './AppIcons';
import {
  AlbumPlayerCard,
  AvatarCard,
  Folder2x2Card,
  ScreenTimeCard,
  ShortcutPill,
  StepsCard,
} from './BentoWidgets';

interface LauncherPanelProps {
  onLaunchApp: (id: ShellAppId) => void;
  playing: boolean;
  onTogglePlay: () => void;
  className?: string;
}

export const LauncherPanel: React.FC<LauncherPanelProps> = ({
  onLaunchApp,
  playing,
  onTogglePlay,
  className = '',
}) => {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return LAUNCHER_APPS;
    return LAUNCHER_APPS.filter((a) => a.name.toLowerCase().includes(q) || a.category.toLowerCase().includes(q));
  }, [query]);

  return (
    <section
      aria-label="Application Launcher"
      className={`w-[560px] max-w-[92vw] rounded-[28px] bg-[#26262B]/95 text-[#FAF8FC] p-3.5 shadow-[0_20px_54px_rgba(0,0,0,0.3)] border border-white/8 grid grid-cols-[1.02fr_1fr] gap-3 ${className}`}
    >
      {/* Left column: 4x5 circular app grid + purple Search Apps bar */}
      <div className="flex flex-col justify-between bg-[#1D1D22] rounded-[22px] p-3 min-h-[372px]">
        <div className="grid grid-cols-4 gap-x-2 gap-y-3 content-start overflow-y-auto no-scrollbar max-h-[304px]">
          {filtered.map((app) => (
            <button
              key={app.id}
              type="button"
              onClick={() => onLaunchApp(app.id)}
              className="group flex flex-col items-center gap-1 focus:outline-none cursor-pointer transition-transform duration-150 active:scale-95"
            >
              <div className="group-hover:scale-105 transition-transform duration-150">
                <AppIcon id={app.id} size={34} />
              </div>
              <span className="text-[9px] text-white/85 truncate max-w-[54px]">{app.name}</span>
            </button>
          ))}
          {filtered.length === 0 && (
            <div className="col-span-4 py-12 text-center text-[11px] text-white/50">No matching apps</div>
          )}
        </div>

        <label className="mt-2.5 h-[36px] rounded-full bg-[#7B52D1] px-3 flex items-center gap-2 focus-within:ring-2 focus-within:ring-white/40">
          <Search size={13} className="text-white/90 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Apps"
            className="bg-transparent text-[11px] text-white placeholder:text-white/80 outline-none flex-1 min-w-0"
          />
          <List size={13} className="text-white/85 shrink-0" />
        </label>
      </div>

      {/* Right column: Asymmetric Bento Widget stack */}
      <div className="grid grid-cols-2 grid-rows-[108px_108px_1fr] gap-2.5">
        <AvatarCard onClick={() => onLaunchApp('contacts')} className="w-full h-full aspect-square justify-self-center" />
        <StepsCard onClick={() => onLaunchApp('clock')} compact />

        <ScreenTimeCard onClick={() => onLaunchApp('settings')} compact />
        <AlbumPlayerCard playing={playing} onTogglePlay={onTogglePlay} className="w-full h-full" />

        <div className="flex flex-col justify-between gap-2">
          <ShortcutPill kind="calculator" compact onClick={() => onLaunchApp('calculator')} />
          <ShortcutPill kind="home" compact onClick={() => onLaunchApp('home-controls')} />
        </div>
        <Folder2x2Card onLaunchApp={onLaunchApp} className="w-full h-full" />
      </div>
    </section>
  );
};
