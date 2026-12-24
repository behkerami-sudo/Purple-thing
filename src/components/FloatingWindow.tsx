import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  FolderOpen,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Sun,
  Volume2,
  X,
} from 'lucide-react';
import {
  ALL_APPS_MAP,
  ASSETS,
  PLAYLIST,
  TORONTO_FORECAST,
  type ShellAppId,
  type Track,
} from '../data/shellData';
import { AppIcon } from './AppIcons';
import type { QuickSettingsState } from './QuickSettingsPanel';

export interface OpenWindow {
  uid: string;
  appId: ShellAppId;
  x: number;
  y: number;
  w: number;
  h: number;
  z: number;
  maximized?: boolean;
}

interface FloatingWindowProps {
  win: OpenWindow;
  tabletMode: boolean;
  onFocus: (uid: string) => void;
  onClose: (uid: string) => void;
  onUpdate: (uid: string, patch: Partial<OpenWindow>) => void;
  quickState: QuickSettingsState;
  onQuickChange: (patch: Partial<QuickSettingsState>) => void;
  track: Track;
  playing: boolean;
  onTogglePlay: () => void;
  onSelectTrack: (idx: number) => void;
  trackIndex: number;
  clockMode: 'blueprint' | 'live';
  onClockModeChange: (m: 'blueprint' | 'live') => void;
}

const MiniCalculator: React.FC = () => {
  const [expr, setExpr] = useState('0');

  const press = (key: string) => {
    if (key === 'C') {
      setExpr('0');
      return;
    }
    if (key === '⌫') {
      setExpr((v) => (v.length <= 1 ? '0' : v.slice(0, -1)));
      return;
    }
    if (key === '=') {
      try {
        const sanitized = expr.replace(/×/g, '*').replace(/÷/g, '/');
        if (/^[0-9+\-*/. ()]+$/.test(sanitized)) {
          const result = Function(`"use strict"; return (${sanitized})`)();
          setExpr(String(Number.isFinite(result) ? +Number(result).toFixed(8) : 'Error'));
        }
      } catch {
        setExpr('Error');
      }
      return;
    }
    setExpr((v) => (v === '0' || v === 'Error' ? key : v + key));
  };

  const keys = ['C', '÷', '×', '⌫', '7', '8', '9', '-', '4', '5', '6', '+', '1', '2', '3', '=', '0', '.', '(', ')'];

  return (
    <div className="h-full flex flex-col gap-3">
      <div className="rounded-2xl bg-[#141418] p-4 text-right font-dot text-[32px] font-bold text-white tracking-wider tabular-nums overflow-x-auto no-scrollbar">
        {expr}
      </div>
      <div className="grid grid-cols-4 gap-2 flex-1">
        {keys.map((k) => {
          const isOp = ['÷', '×', '-', '+'].includes(k);
          const isEq = k === '=';
          return (
            <button
              key={k}
              type="button"
              onClick={() => press(k)}
              className={`rounded-2xl text-sm font-semibold transition-transform active:scale-95 cursor-pointer ${
                isEq
                  ? 'bg-[#7B52D1] text-white'
                  : isOp
                  ? 'bg-[#2C2C34] text-[#C8B2FF]'
                  : k === 'C'
                  ? 'bg-[#2A2A31] text-[#FF8A8A]'
                  : 'bg-[#1D1D22] text-white/90 hover:bg-[#282830]'
              }`}
            >
              {k}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const FloatingWindow: React.FC<FloatingWindowProps> = ({
  win,
  tabletMode,
  onFocus,
  onClose,
  onUpdate,
  quickState,
  onQuickChange,
  track,
  playing,
  onTogglePlay,
  onSelectTrack,
  trackIndex,
  clockMode,
  onClockModeChange,
}) => {
  const app = ALL_APPS_MAP[win.appId];
  const dragRef = useRef<{ dx: number; dy: number } | null>(null);
  const resizeRef = useRef<{ sx: number; sy: number; sw: number; sh: number } | null>(null);
  const [noteText, setNoteText] = useState(
    'Tablet Shell — Nothing OS Notes\n\n• Font: Doto (dot-matrix clock)\n• Accent: #7B52D1\n• Card Dark: #1E1E23 / #242429\n• Mali GPU: Zero live blur'
  );
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const t = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (dragRef.current) {
        onUpdate(win.uid, {
          x: Math.max(8, Math.min(window.innerWidth - 120, e.clientX - dragRef.current.dx)),
          y: Math.max(8, Math.min(window.innerHeight - 100, e.clientY - dragRef.current.dy)),
        });
      }
      if (resizeRef.current) {
        onUpdate(win.uid, {
          w: Math.max(280, resizeRef.current.sw + (e.clientX - resizeRef.current.sx)),
          h: Math.max(240, resizeRef.current.sh + (e.clientY - resizeRef.current.sy)),
        });
      }
    };
    const onUp = () => {
      dragRef.current = null;
      resizeRef.current = null;
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [onUpdate, win.uid]);

  const isFull = tabletMode || win.maximized;

  return (
    <div
      onPointerDown={() => onFocus(win.uid)}
      style={
        isFull
          ? { inset: tabletMode ? '20px 20px 76px 20px' : '12px 12px 66px 12px', zIndex: win.z }
          : { left: win.x, top: win.y, width: win.w, height: win.h, zIndex: win.z }
      }
      className="fixed rounded-[26px] bg-[#202026]/98 text-[#FAF8FC] border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.42)] flex flex-col overflow-hidden"
    >
      {/* Window Title Bar */}
      <div
        onPointerDown={(e) => {
          if (isFull || (e.target as HTMLElement).closest('button')) return;
          dragRef.current = { dx: e.clientX - win.x, dy: e.clientY - win.y };
        }}
        className={`h-11 px-3.5 bg-[#19191E] border-b border-white/6 flex items-center justify-between gap-2 shrink-0 ${
          isFull ? '' : 'cursor-grab active:cursor-grabbing'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <AppIcon id={win.appId} size={22} />
          <span className="text-[12.5px] font-medium truncate">{app.name}</span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          {!tabletMode && (
            <button
              type="button"
              onClick={() => onUpdate(win.uid, { maximized: !win.maximized })}
              className="w-7 h-7 rounded-full hover:bg-white/10 flex items-center justify-center text-white/75 cursor-pointer"
              title={win.maximized ? 'Restore' : 'Maximize'}
            >
              {win.maximized ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
            </button>
          )}
          <button
            type="button"
            onClick={() => onClose(win.uid)}
            className="w-7 h-7 rounded-full bg-white/8 hover:bg-[#7B52D1] flex items-center justify-center text-white cursor-pointer transition-colors"
            title="Close"
          >
            <X size={13} />
          </button>
        </div>
      </div>

      {/* Window Content */}
      <div className="flex-1 p-4 overflow-y-auto no-scrollbar">
        {win.appId === 'calculator' ? (
          <MiniCalculator />
        ) : win.appId === 'settings' ? (
          <div className="space-y-4">
            <div className="rounded-2xl bg-[#18181C] p-4 flex items-center justify-between gap-4">
              <div>
                <div className="text-sm font-semibold">Clock Reference Mode</div>
                <div className="text-xs text-white/55 mt-0.5">Lock clock to 10:10 to match blueprint or use live time</div>
              </div>
              <div className="flex items-center gap-1 bg-[#25252C] p-1 rounded-xl">
                {(['blueprint', 'live'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => onClockModeChange(m)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                      clockMode === m ? 'bg-[#7B52D1] text-white' : 'text-white/65 hover:text-white'
                    }`}
                  >
                    {m === 'blueprint' ? '10:10' : 'Live'}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#18181C] p-4 space-y-3">
              <div className="text-sm font-semibold">Display & Audio</div>
              <label className="flex items-center gap-3 text-xs text-white/75">
                <Sun size={14} className="text-[#A988F5]" />
                <span className="w-20">Brightness</span>
                <input
                  type="range"
                  min={35}
                  max={100}
                  value={quickState.brightness}
                  onChange={(e) => onQuickChange({ brightness: Number(e.target.value) })}
                  className="flex-1 accent-[#7B52D1]"
                />
                <span className="w-9 text-right tabular-nums">{quickState.brightness}%</span>
              </label>
              <label className="flex items-center gap-3 text-xs text-white/75">
                <Volume2 size={14} className="text-[#A988F5]" />
                <span className="w-20">Volume</span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={quickState.volume}
                  onChange={(e) => onQuickChange({ volume: Number(e.target.value) })}
                  className="flex-1 accent-[#7B52D1]"
                />
                <span className="w-9 text-right tabular-nums">{quickState.volume}%</span>
              </label>
            </div>

            <div className="rounded-2xl bg-[#18181C] p-4 flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold">Dark Mode Wallpaper</div>
                <div className="text-xs text-white/55 mt-0.5">Tint ribbed glass surface for evening use</div>
              </div>
              <button
                type="button"
                onClick={() => onQuickChange({ darkMode: !quickState.darkMode })}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                  quickState.darkMode ? 'bg-[#7B52D1] text-white' : 'bg-[#2B2B33] text-white/80'
                }`}
              >
                {quickState.darkMode ? 'On' : 'Off'}
              </button>
            </div>
          </div>
        ) : win.appId === 'music' || win.appId === 'nothing-x' || win.appId === 'podcasts' ? (
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4 rounded-2xl bg-[#18181C] p-3.5">
              <img
                src={ASSETS.album}
                alt={track.title}
                referrerPolicy="no-referrer"
                className="w-20 h-20 rounded-xl object-cover shrink-0"
              />
              <div className="min-w-0 flex-1">
                <div className="text-base font-semibold truncate">{track.title}</div>
                <div className="text-xs text-white/60 mt-0.5">{track.artist} · {track.album}</div>
                <div className="flex items-center gap-2 mt-3">
                  <button
                    type="button"
                    onClick={() => onSelectTrack((trackIndex - 1 + PLAYLIST.length) % PLAYLIST.length)}
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={onTogglePlay}
                    className="px-4 h-8 rounded-full bg-[#7B52D1] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    {playing ? <Pause size={13} /> : <Play size={13} />}
                    {playing ? 'Pause' : 'Play'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectTrack((trackIndex + 1) % PLAYLIST.length)}
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            </div>
            <div className="space-y-1.5">
              {PLAYLIST.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onSelectTrack(idx)}
                  className={`w-full px-3.5 py-2.5 rounded-xl flex items-center justify-between text-left text-xs transition-colors cursor-pointer ${
                    idx === trackIndex ? 'bg-[#7B52D1]/25 text-white border border-[#7B52D1]/50' : 'bg-[#18181C] text-white/75 hover:bg-[#26262E]'
                  }`}
                >
                  <span className="font-medium">{t.artist} — {t.title}</span>
                  <span className="tabular-nums text-white/50">
                    {Math.floor(t.durationSec / 60)}:{String(t.durationSec % 60).padStart(2, '0')}
                  </span>
                </button>
              ))}
            </div>
          </div>
        ) : win.appId === 'weather' ? (
          <div className="space-y-4">
            <div className="rounded-2xl bg-[#18181C] p-5 flex items-center justify-between">
              <div>
                <div className="text-xs text-white/55">Toronto</div>
                <div className="font-dot text-5xl font-bold mt-1">30°</div>
                <div className="text-xs text-white/70 mt-1">Partly Cloudy · H 35° · L 16°</div>
              </div>
              <div className="w-14 h-14 rounded-full bg-[#7B52D1]/25 flex items-center justify-center">
                <Sun size={28} className="text-[#F5C542]" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {TORONTO_FORECAST.map((d) => (
                <div key={d.day} className="rounded-xl bg-[#18181C] p-3 text-center">
                  <div className="text-[10px] font-semibold text-white/55">{d.day}</div>
                  <div className="font-dot text-lg font-bold mt-1">{d.high}</div>
                  <div className="text-[10px] text-white/45">Low {d.low}</div>
                </div>
              ))}
            </div>
          </div>
        ) : win.appId === 'clock' ? (
          <div className="h-full flex flex-col items-center justify-center gap-3 text-center">
            <div className="font-dot text-6xl font-bold tracking-widest tabular-nums">
              {now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })}
            </div>
            <div className="text-xs text-white/60">
              {now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })}
            </div>
          </div>
        ) : win.appId === 'notes' || win.appId === 'docs' ? (
          <textarea
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            className="w-full h-full min-h-[200px] rounded-2xl bg-[#16161B] p-4 text-sm text-white/90 outline-none resize-none leading-relaxed font-mono-ui"
          />
        ) : win.appId === 'files' || win.appId === 'drive' ? (
          <div className="grid grid-cols-2 gap-2.5">
            {['tablet-shell/src', 'tablet-shell/shell', 'Wallpapers/Nothing', 'Fonts/Doto'].map((folder) => (
              <div key={folder} className="rounded-2xl bg-[#18181C] p-3.5 flex items-center gap-3">
                <FolderOpen size={20} className="text-[#A988F5] shrink-0" />
                <span className="text-xs font-medium truncate">{folder}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center gap-3 text-center px-6">
            <AppIcon id={win.appId} size={56} />
            <div className="text-lg font-semibold">{app.name}</div>
            <div className="text-xs text-white/60 max-w-xs">{app.description}. Ready to bind to your native Linux desktop application via KDE Launch / .desktop entry in Tablet Shell.</div>
          </div>
        )}
      </div>

      {/* Bottom-right resize handle in PC Mode */}
      {!isFull && (
        <div
          onPointerDown={(e) => {
            e.stopPropagation();
            resizeRef.current = { sx: e.clientX, sy: e.clientY, sw: win.w, sh: win.h };
          }}
          className="absolute bottom-1 right-1 w-4 h-4 cursor-nwse-resize"
          title="Resize window"
        />
      )}
    </div>
  );
};
