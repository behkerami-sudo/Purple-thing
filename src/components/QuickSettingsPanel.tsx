import React from 'react';
import {
  BatteryCharging,
  Bluetooth,
  Camera,
  ChevronLeft,
  ChevronRight,
  Moon,
  Pause,
  Plane,
  Play,
  Power,
  Shield,
  Sun,
  Volume2,
  Wifi,
} from 'lucide-react';
import { ASSETS, type Track } from '../data/shellData';

export interface QuickSettingsState {
  wifi: boolean;
  bluetooth: boolean;
  airplane: boolean;
  darkMode: boolean;
  dnd: boolean;
  cameraEnabled: boolean;
  shieldEnabled: boolean;
  volume: number;
  brightness: number;
  battery: number;
  earbudsConnected: boolean;
}

interface QuickSettingsPanelProps {
  state: QuickSettingsState;
  onChange: (patch: Partial<QuickSettingsState>) => void;
  track: Track;
  playing: boolean;
  onTogglePlay: () => void;
  onPrevTrack: () => void;
  onNextTrack: () => void;
  onOpenCustomize: () => void;
  onLogout: () => void;
  onPower: () => void;
  className?: string;
}

export const QuickSettingsPanel: React.FC<QuickSettingsPanelProps> = ({
  state,
  onChange,
  track,
  playing,
  onTogglePlay,
  onPrevTrack,
  onNextTrack,
  onOpenCustomize,
  onLogout,
  onPower,
  className = '',
}) => {
  return (
    <aside
      aria-label="Quick Settings"
      className={`w-[258px] rounded-[28px] bg-[#242429]/95 text-[#FAF8FC] p-3.5 shadow-[0_18px_48px_rgba(0,0,0,0.28)] border border-white/8 flex flex-col gap-2.5 ${className}`}
    >
      {/* Profile header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 bg-[#1B1B1F] rounded-full pl-1 pr-2.5 py-1 flex-1 min-w-0">
          <div className="w-7 h-7 rounded-full overflow-hidden bg-[#7B52D1] shrink-0 flex items-center justify-center text-[11px] font-bold">
            <img
              src={ASSETS.avatar}
              alt="Markus profile"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-[11px] font-medium truncate">Markus</span>
          <button
            type="button"
            onClick={onLogout}
            className="ml-auto text-[9.5px] text-white/65 hover:text-white bg-[#2A2A30] hover:bg-[#34343C] px-2 py-0.5 rounded-full transition-colors cursor-pointer shrink-0"
          >
            Logout
          </button>
        </div>
        <button
          type="button"
          onClick={onPower}
          title="Power options"
          className="w-9 h-9 rounded-full bg-[#1B1B1F] hover:bg-[#33333A] flex items-center justify-center transition-colors cursor-pointer shrink-0"
        >
          <Power size={14} className="text-white/85" />
        </button>
      </div>

      {/* WiFi & Bluetooth */}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => onChange({ wifi: !state.wifi, airplane: state.wifi ? state.airplane : false })}
          className={`h-[44px] rounded-full px-3 flex items-center gap-2 transition-colors duration-150 cursor-pointer ${
            state.wifi && !state.airplane ? 'bg-[#7B52D1] text-white' : 'bg-[#18181C] text-white/75 hover:bg-[#1E1E24]'
          }`}
        >
          <Wifi size={14} className="shrink-0" />
          <span className="text-[11px] font-medium truncate">WiFi</span>
        </button>
        <button
          type="button"
          onClick={() => onChange({ bluetooth: !state.bluetooth, airplane: state.bluetooth ? state.airplane : false })}
          className={`h-[44px] rounded-full px-3 flex items-center gap-2 transition-colors duration-150 cursor-pointer ${
            state.bluetooth && !state.airplane ? 'bg-[#7B52D1] text-white' : 'bg-[#18181C] text-white/75 hover:bg-[#1E1E24]'
          }`}
        >
          <Bluetooth size={14} className="shrink-0" />
          <span className="text-[11px] font-medium truncate">Bluetooth</span>
        </button>
      </div>

      {/* Airplane, Dark mode, DND */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() =>
            onChange({
              airplane: !state.airplane,
              wifi: state.airplane ? true : false,
              bluetooth: state.airplane ? true : false,
            })
          }
          title="Airplane mode"
          className={`w-[42px] h-[42px] rounded-full flex items-center justify-center transition-colors duration-150 cursor-pointer shrink-0 ${
            state.airplane ? 'bg-[#7B52D1] text-white' : 'bg-[#18181C] text-white/80 hover:bg-[#1E1E24]'
          }`}
        >
          <Plane size={14} />
        </button>
        <button
          type="button"
          onClick={() => onChange({ darkMode: !state.darkMode })}
          className={`flex-1 h-[42px] rounded-full px-3 flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer ${
            state.darkMode ? 'bg-[#7B52D1] text-white' : 'bg-[#18181C] text-white/80 hover:bg-[#1E1E24]'
          }`}
        >
          <span className="w-5 h-5 rounded-full bg-white/15 flex items-center justify-center">
            <Moon size={11} className={state.darkMode ? 'fill-white text-white' : 'text-white/80'} />
          </span>
          <span className="text-[10.5px] font-medium whitespace-nowrap">Dark mode</span>
        </button>
        <button
          type="button"
          onClick={() => onChange({ dnd: !state.dnd })}
          title="Do not disturb"
          className={`w-[42px] h-[42px] rounded-full flex items-center justify-center transition-colors duration-150 cursor-pointer shrink-0 ${
            state.dnd ? 'bg-[#7B52D1] text-white' : 'bg-[#18181C] text-white/80 hover:bg-[#1E1E24]'
          }`}
        >
          <Moon size={14} />
        </button>
      </div>

      {/* Bento row: Mini player + 2 small toggles + vertical purple battery bar */}
      <div className="grid grid-cols-[1fr_42px_42px] gap-2 h-[108px]">
        {/* Mini Media Player */}
        <div className="rounded-[20px] bg-[#18181C] p-2.5 flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div className="w-10 h-10 rounded-[10px] overflow-hidden bg-[#2A2A30] shrink-0">
              <img
                src={ASSETS.album}
                alt={track.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex items-center gap-0.5 text-white/60">
              <button type="button" onClick={onPrevTrack} className="p-0.5 hover:text-white cursor-pointer" title="Previous">
                <ChevronLeft size={12} />
              </button>
              <button type="button" onClick={onTogglePlay} className="p-0.5 hover:text-white cursor-pointer" title={playing ? 'Pause' : 'Play'}>
                {playing ? <Pause size={12} className="fill-white" /> : <Play size={12} className="fill-white" />}
              </button>
              <button type="button" onClick={onNextTrack} className="p-0.5 hover:text-white cursor-pointer" title="Next">
                <ChevronRight size={12} />
              </button>
            </div>
          </div>
          <div className="min-w-0">
            <div className="text-[10px] font-medium text-white truncate leading-tight">
              {track.artist} - {track.title}
            </div>
            <div className="h-[2px] w-full rounded-full bg-white/15 mt-1.5 overflow-hidden">
              <div className={`h-full bg-white/85 rounded-full transition-all duration-300 ${playing ? 'w-[62%]' : 'w-[38%]'}`} />
            </div>
          </div>
        </div>

        {/* Camera & Shield vertical pair */}
        <div className="flex flex-col justify-between gap-2">
          <button
            type="button"
            onClick={() => onChange({ cameraEnabled: !state.cameraEnabled })}
            title="Camera privacy"
            className={`flex-1 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              state.cameraEnabled ? 'bg-[#18181C] text-white/90 hover:bg-[#2E2E35]' : 'bg-[#7B52D1] text-white'
            }`}
          >
            <Camera size={14} />
          </button>
          <button
            type="button"
            onClick={() => onChange({ shieldEnabled: !state.shieldEnabled })}
            title="Security shield"
            className={`flex-1 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              state.shieldEnabled ? 'bg-[#18181C] text-white/90 hover:bg-[#2E2E35]' : 'bg-[#7B52D1] text-white'
            }`}
          >
            <Shield size={14} />
          </button>
        </div>

        {/* Tall vertical purple battery pill */}
        <div className="relative rounded-full bg-[#18181C] overflow-hidden flex flex-col items-center justify-between py-2.5">
          <div
            style={{ height: `${state.battery}%` }}
            className="absolute bottom-0 left-0 right-0 bg-[#7B52D1] rounded-t-[18px] transition-all duration-300"
          />
          <div className="relative z-10 text-center leading-none">
            <div className="font-dot text-[11px] font-bold tabular-nums">{state.battery}</div>
            <div className="text-[8px] text-white/80">%</div>
          </div>
          <BatteryCharging size={12} className="relative z-10 text-white/90" />
        </div>
      </div>

      {/* Volume Slider */}
      <label className="relative h-[24px] rounded-full bg-[#18181C] overflow-hidden flex items-center cursor-pointer">
        <div
          style={{ width: `${Math.max(10, state.volume)}%` }}
          className="absolute inset-y-0 left-0 bg-[#7B52D1] rounded-full transition-all duration-75"
        />
        <Volume2 size={12} className="relative z-10 ml-2.5 text-white pointer-events-none" />
        <input
          type="range"
          min={0}
          max={100}
          value={state.volume}
          onChange={(e) => onChange({ volume: Number(e.target.value) })}
          aria-label="Volume"
          className="nothing-slider absolute inset-0 w-full h-full z-20"
        />
      </label>

      {/* Brightness Slider */}
      <label className="relative h-[24px] rounded-full bg-[#18181C] overflow-hidden flex items-center cursor-pointer">
        <div
          style={{ width: `${Math.max(10, state.brightness)}%` }}
          className="absolute inset-y-0 left-0 bg-[#7B52D1] rounded-full transition-all duration-75"
        />
        <Sun size={12} className="relative z-10 ml-2.5 text-white pointer-events-none" />
        <input
          type="range"
          min={35}
          max={100}
          value={state.brightness}
          onChange={(e) => onChange({ brightness: Number(e.target.value) })}
          aria-label="Brightness"
          className="nothing-slider absolute inset-0 w-full h-full z-20"
        />
      </label>

      {/* Customize */}
      <button
        type="button"
        onClick={onOpenCustomize}
        className="w-full h-[28px] rounded-full bg-[#18181C] hover:bg-[#2F2F37] text-[10.5px] font-medium text-white/85 transition-colors cursor-pointer"
      >
        Customize
      </button>
    </aside>
  );
};
