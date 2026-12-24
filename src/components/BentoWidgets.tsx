import React from 'react';
import {
  Calculator,
  Cloud,
  CloudSnow,
  CloudSun,
  Home,
  Pause,
  Play,
  Sun,
} from 'lucide-react';
import {
  ASSETS,
  FOLDER_APPS,
  TORONTO_FORECAST,
  WEEKLY_DOT_DATA,
  type ShellAppId,
} from '../data/shellData';
import { AppIcon } from './AppIcons';

export const StepsCard: React.FC<{ onClick?: () => void; compact?: boolean }> = ({ onClick, compact }) => (
  <button
    type="button"
    onClick={onClick}
    className={`w-full h-full text-left rounded-[22px] bg-white text-[#16161A] ${
      compact ? 'p-3' : 'p-3.5'
    } flex flex-col justify-between shadow-sm hover:scale-[1.01] transition-transform duration-150 cursor-pointer`}
  >
    <div>
      <div className="text-[8px] font-semibold tracking-wider text-[#66656E] uppercase">Total Steps</div>
      <div className={`font-dot font-bold leading-none mt-1 tracking-tight tabular-nums ${compact ? 'text-[18px]' : 'text-[22px]'}`}>
        5,543
      </div>
    </div>
    <div>
      <div className="text-[8px] font-semibold tracking-wider text-[#66656E] uppercase">Streak</div>
      <div className={`font-dot font-bold leading-none mt-1 tabular-nums ${compact ? 'text-[14px]' : 'text-[17px]'}`}>
        3 DAYS
      </div>
    </div>
  </button>
);

export const ScreenTimeCard: React.FC<{ onClick?: () => void; compact?: boolean }> = ({ onClick, compact }) => (
  <button
    type="button"
    onClick={onClick}
    className={`w-full h-full text-left rounded-[22px] bg-[#7B52D1] text-white ${
      compact ? 'p-3' : 'p-3.5'
    } flex flex-col justify-between shadow-sm hover:brightness-105 transition-all duration-150 cursor-pointer`}
  >
    <div>
      <div className={`font-medium leading-none ${compact ? 'text-[13px]' : 'text-[15px]'}`}>30m</div>
      <div className="text-[7.5px] font-medium tracking-wider text-white/75 uppercase mt-1">Over Limit</div>
    </div>
    <div className={`font-dot font-bold leading-none tabular-nums ${compact ? 'text-[15px]' : 'text-[18px]'}`}>
      16H 32M
    </div>
  </button>
);

export const AvatarCard: React.FC<{ onClick?: () => void; className?: string }> = ({ onClick, className = '' }) => (
  <button
    type="button"
    onClick={onClick}
    className={`relative rounded-full overflow-hidden shadow-sm border border-white/25 cursor-pointer hover:scale-[1.02] transition-transform duration-150 bg-[#d3cfd8] ${className}`}
    title="Profile"
  >
    <img
      src={ASSETS.avatar}
      alt="Portrait behind vertical glass"
      referrerPolicy="no-referrer"
      className="w-full h-full object-cover object-top"
    />
  </button>
);

export const AlbumPlayerCard: React.FC<{
  playing: boolean;
  onTogglePlay: () => void;
  className?: string;
}> = ({ playing, onTogglePlay, className = '' }) => (
  <button
    type="button"
    onClick={onTogglePlay}
    className={`relative overflow-hidden rounded-[22px] bg-[#16161A] shadow-sm group cursor-pointer ${className}`}
    title={playing ? 'Pause track' : 'Play track'}
  >
    <img
      src={ASSETS.album}
      alt="Monochrome halftone album artwork"
      referrerPolicy="no-referrer"
      className="w-full h-full object-cover opacity-90 transition-transform duration-300 group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-black/20" />
    {/* Minimal audio source dot glyph */}
    <span className="absolute top-2.5 right-2.5 w-4 h-4 rounded-full bg-white/90 text-[#16161A] flex items-center justify-center">
      <svg viewBox="0 0 16 16" className="w-2.5 h-2.5">
        <path d="M3 6.2c3.2-1 6.8-.7 9.8.8" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M3.8 8.8c2.6-.7 5.6-.5 8 .7" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M4.6 11.2c2-.5 4.2-.3 6 .6" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      </svg>
    </span>
    {/* Dotted play/pause glyph in center */}
    <span className="absolute inset-0 flex items-center justify-center">
      <span className="w-10 h-10 rounded-full bg-black/35 flex items-center justify-center text-white transition-transform duration-150 group-hover:scale-110">
        {playing ? <Pause size={18} className="fill-white" /> : <Play size={18} className="fill-white ml-0.5" />}
      </span>
    </span>
  </button>
);

export const ShortcutPill: React.FC<{
  kind: 'calculator' | 'home';
  onClick?: () => void;
  compact?: boolean;
}> = ({ kind, onClick, compact }) => {
  const isCalc = kind === 'calculator';
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full flex items-center gap-2 rounded-full transition-transform duration-150 active:scale-95 hover:scale-[1.01] cursor-pointer shadow-sm ${
        compact ? 'px-3 py-2.5' : 'px-3.5 py-3'
      } ${isCalc ? 'bg-[#1D1D22] text-white' : 'bg-white text-[#16161A]'}`}
    >
      {isCalc ? (
        <Calculator size={compact ? 14 : 15} className="text-white/90 shrink-0" />
      ) : (
        <Home size={compact ? 14 : 15} className="text-[#16161A] shrink-0" />
      )}
      <span className={`font-medium truncate ${compact ? 'text-[10.5px]' : 'text-[11px]'}`}>
        {isCalc ? 'Calculator' : 'Home Controls'}
      </span>
    </button>
  );
};

export const Folder2x2Card: React.FC<{
  onLaunchApp: (id: ShellAppId) => void;
  className?: string;
}> = ({ onLaunchApp, className = '' }) => (
  <div className={`rounded-[22px] bg-[#1C1C21] p-2.5 grid grid-cols-2 grid-rows-2 gap-2 place-items-center shadow-sm ${className}`}>
    {FOLDER_APPS.map((id) => (
      <button
        key={id}
        type="button"
        onClick={() => onLaunchApp(id)}
        className="hover:scale-110 transition-transform duration-150 cursor-pointer focus:outline-none"
        title={id}
      >
        <AppIcon id={id} size={28} />
      </button>
    ))}
  </div>
);

const ForecastGlyph: React.FC<{ condition: string; size?: number }> = ({ condition, size = 14 }) => {
  if (condition === 'sun') return <Sun size={size} className="text-white/85" />;
  if (condition === 'snow') return <CloudSnow size={size} className="text-white/85" />;
  if (condition === 'partly') return <CloudSun size={size} className="text-white/85" />;
  return <Cloud size={size} className="text-white/85" />;
};

export const Weather7DayCard: React.FC<{ onClick?: () => void }> = ({ onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="w-full text-left rounded-[22px] bg-[#1C1C20] text-white p-3.5 shadow-sm hover:brightness-105 transition-all duration-150 cursor-pointer"
  >
    <div className="flex items-start justify-between gap-2">
      <div className="flex items-center gap-2">
        <CloudSun size={24} className="text-[#F5C542]" />
        <div className="font-dot text-[24px] font-bold leading-none tabular-nums">30°</div>
        <div className="text-[8.5px] leading-tight text-white/60 tabular-nums">
          <div>H 35°</div>
          <div>L 16°</div>
        </div>
      </div>
      <div className="text-right leading-tight">
        <div className="text-[10px] font-medium text-white/90">Toronto</div>
        <div className="text-[8.5px] text-white/55">Partly Cloudy</div>
      </div>
    </div>
    <div className="grid grid-cols-6 gap-1 mt-3 pt-2 border-t border-white/8 text-center">
      {TORONTO_FORECAST.map((d) => (
        <div key={d.day} className="flex flex-col items-center gap-1">
          <span className="text-[7px] font-semibold tracking-wide text-white/55">{d.day}</span>
          <ForecastGlyph condition={d.condition} size={13} />
          <span className="text-[8px] font-medium text-white/85 tabular-nums leading-none">{d.high}</span>
          <span className="text-[7.5px] text-white/45 tabular-nums leading-none">{d.low}</span>
        </div>
      ))}
    </div>
  </button>
);

export const ActivityDotsCard: React.FC<{ onClick?: () => void }> = ({ onClick }) => {
  const dots = Array.from({ length: 30 }, (_, i) => i);
  const bright = new Set([5, 11, 12, 16, 17, 18, 23]);
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full h-full text-left rounded-[22px] bg-[#19191E] text-white p-3.5 flex flex-col justify-between shadow-sm hover:brightness-105 transition-all cursor-pointer"
    >
      <div className="flex items-start justify-between">
        <span className="font-dot text-[15px] font-bold leading-none tabular-nums">43,465</span>
        <span className="w-2 h-2 rounded-full bg-white" />
      </div>
      <div className="grid grid-cols-6 gap-1.5 mt-2">
        {dots.map((idx) => (
          <span
            key={idx}
            className={`w-1.5 h-1.5 rounded-full ${
              bright.has(idx) ? 'bg-white/65' : idx % 4 === 0 ? 'bg-white/25' : 'bg-white/10'
            }`}
          />
        ))}
      </div>
    </button>
  );
};

export const WeeklyDotChartCard: React.FC<{ onClick?: () => void }> = ({ onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="w-full h-full text-left rounded-[22px] bg-white text-[#16161A] p-3.5 flex flex-col justify-between shadow-sm hover:scale-[1.01] transition-transform cursor-pointer"
  >
    <div className="grid grid-cols-7 gap-1 items-end h-[46px] pt-1">
      {WEEKLY_DOT_DATA.map((d) => {
        const isPurple = d.level >= 3;
        return (
          <div key={d.day} className="flex flex-col items-center justify-end h-full">
            <div
              style={{ marginBottom: (d.level - 1) * 9 }}
              className="flex items-center gap-[2px]"
            >
              {[0, 1, 2].map((dot) => (
                <span
                  key={dot}
                  className={`w-1.5 h-1.5 rounded-full ${isPurple ? 'bg-[#7B52D1]' : 'bg-[#1D1D22]'}`}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
    <div className="grid grid-cols-7 gap-1 text-center mt-2">
      {WEEKLY_DOT_DATA.map((d) => (
        <div key={d.day} className="leading-tight">
          <div className="text-[7px] font-semibold text-[#7A7A85]">{d.day}</div>
          <div className="text-[7.5px] font-medium text-[#1D1D22] tabular-nums">{d.time}</div>
        </div>
      ))}
    </div>
  </button>
);

export const FlightCard: React.FC<{ onClick?: () => void }> = ({ onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="w-full text-left rounded-[22px] bg-[#1C1C20] text-white p-3.5 shadow-sm hover:brightness-105 transition-all cursor-pointer"
  >
    <div className="font-mono-ui text-[10px] tracking-[0.06em] leading-[1.35] text-white/90 uppercase">
      <div>Stansted Airport</div>
      <div>Ryanair Flight</div>
      <div>LDN to BER</div>
      <div className="text-white/65">In 19 min</div>
    </div>
    <div className="mt-2.5 pt-2 border-t border-white/8 flex items-center justify-between text-[8.5px] text-white/55 tabular-nums">
      <span>Stansted Airport</span>
      <span>16:45 - 20:15</span>
    </div>
  </button>
);

export const EarbudsConnectCard: React.FC<{
  connected: boolean;
  onToggle: () => void;
  className?: string;
}> = ({ connected, onToggle, className = '' }) => (
  <button
    type="button"
    onClick={onToggle}
    className={`relative rounded-[22px] bg-[#1B1B20] overflow-hidden shadow-sm flex flex-col items-center justify-between p-2 cursor-pointer hover:brightness-105 transition-all ${className}`}
  >
    <img
      src={ASSETS.earbuds}
      alt="Wireless earbuds"
      referrerPolicy="no-referrer"
      className="w-full h-[74%] object-cover object-center rounded-[14px]"
    />
    <span className={`font-dot text-[9px] tracking-[0.14em] uppercase pb-0.5 ${connected ? 'text-[#A988F5]' : 'text-white/85'}`}>
      {connected ? 'Connected' : 'Connect'}
    </span>
  </button>
);
