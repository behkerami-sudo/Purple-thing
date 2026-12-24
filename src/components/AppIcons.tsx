import React from 'react';
import {
  Calculator,
  Camera,
  Calendar,
  CloudSun,
  Disc3,
  FileSpreadsheet,
  FileText,
  Folder,
  Gamepad2,
  Headphones,
  Image as ImageIcon,
  Mail,
  MessageCircle,
  Mic,
  Newspaper,
  Podcast,
  Scan,
  Search,
  Settings,
  SlidersHorizontal,
  User,
  Video,
  Clock as ClockIcon,
  Play,
  HardDrive,
} from 'lucide-react';
import type { ShellAppId } from '../data/shellData';

interface AppIconProps {
  id: ShellAppId;
  size?: number;
  variant?: 'circle' | 'plain' | 'dock';
  className?: string;
}

export const AppIcon: React.FC<AppIconProps> = ({ id, size = 40, variant = 'circle', className = '' }) => {
  const s = size;
  const inner = Math.round(s * 0.54);

  if (id === 'clock') {
    return (
      <div
        style={{ width: s, height: s }}
        className={`relative rounded-full bg-[#7A4CC9] flex items-center justify-center shadow-sm shrink-0 ${className}`}
      >
        <svg viewBox="0 0 36 36" className="w-[74%] h-[74%]">
          <circle cx="18" cy="18" r="15" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="2" />
          <line x1="18" y1="18" x2="12" y2="12" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="18" y1="18" x2="25" y2="11" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <circle cx="18" cy="18" r="2.2" fill="#FFFFFF" />
        </svg>
      </div>
    );
  }

  if (id === 'settings') {
    return (
      <div
        style={{ width: s, height: s }}
        className={`rounded-full bg-[#7B52D1] flex items-center justify-center shadow-sm shrink-0 ${className}`}
      >
        <Settings size={Math.round(s * 0.58)} className="text-white" strokeWidth={1.9} />
      </div>
    );
  }

  if (id === 'contacts') {
    return (
      <div
        style={{ width: s, height: s }}
        className={`rounded-full bg-white flex items-center justify-center shadow-sm shrink-0 ${className}`}
      >
        <div className="w-[64%] h-[64%] rounded-full bg-[#2F75F0] flex items-center justify-center">
          <User size={Math.round(s * 0.4)} className="text-white fill-white" strokeWidth={1.6} />
        </div>
      </div>
    );
  }

  if (id === 'messages') {
    return (
      <div
        style={{ width: s, height: s }}
        className={`rounded-full bg-white flex items-center justify-center shadow-sm shrink-0 ${className}`}
      >
        <div className="w-[66%] h-[66%] rounded-full bg-[#3A7DF5] flex items-center justify-center">
          <MessageCircle size={Math.round(s * 0.36)} className="text-white fill-white" strokeWidth={1.6} />
        </div>
      </div>
    );
  }

  if (id === 'calendar') {
    return (
      <div
        style={{ width: s, height: s }}
        className={`rounded-full bg-white flex items-center justify-center shadow-sm shrink-0 ${className}`}
      >
        <div className="w-[58%] h-[58%] rounded-[6px] border-2 border-[#34A853] bg-white overflow-hidden flex flex-col">
          <div className="h-[28%] bg-[#4285F4] flex items-center justify-center" />
          <div className="flex-1 flex items-center justify-center font-bold text-[#1a73e8] leading-none" style={{ fontSize: Math.max(8, Math.round(s * 0.25)) }}>
            8
          </div>
        </div>
      </div>
    );
  }

  if (id === 'chrome') {
    return (
      <div
        style={{ width: s, height: s }}
        className={`rounded-full bg-white flex items-center justify-center shadow-sm shrink-0 ${className}`}
      >
        <svg viewBox="0 0 36 36" className="w-[72%] h-[72%]">
          <circle cx="18" cy="18" r="16" fill="#4285F4" />
          <path d="M18 2 A16 16 0 0 1 32 10 H18 Z" fill="#EA4335" />
          <path d="M4.1 10 A16 16 0 0 1 18 2 L18 11 L11 22 Z" fill="#EA4335" />
          <path d="M32 10 A16 16 0 0 1 18 34 L24 22 L18 11 Z" fill="#FBBC05" />
          <path d="M4.1 10 L11 22 L18 34 A16 16 0 0 1 4.1 10 Z" fill="#34A853" />
          <circle cx="18" cy="18" r="7.5" fill="#FFFFFF" />
          <circle cx="18" cy="18" r="5.6" fill="#4285F4" />
        </svg>
      </div>
    );
  }

  if (id === 'gmail') {
    return (
      <div
        style={{ width: s, height: s }}
        className={`rounded-full bg-white flex items-center justify-center shadow-sm shrink-0 ${className}`}
      >
        <svg viewBox="0 0 32 32" className="w-[62%] h-[62%]">
          <path d="M4 9v14h4V14.5l8 6 8-6V23h4V9l-12 9z" fill="#EA4335" />
          <path d="M4 9l4 3v11H4z" fill="#4285F4" />
          <path d="M28 9l-4 3v11h4z" fill="#34A853" />
          <path d="M4 9l12 9 12-9-2-2-10 7.5L6 7z" fill="#FBBC05" opacity="0.9" />
        </svg>
      </div>
    );
  }

  if (id === 'gallery') {
    return (
      <div
        style={{ width: s, height: s }}
        className={`rounded-full bg-white flex items-center justify-center shadow-sm shrink-0 ${className}`}
      >
        <svg viewBox="0 0 32 32" className="w-[60%] h-[60%]">
          <rect x="4" y="4" width="24" height="24" rx="5" fill="#E8F0FE" />
          <path d="M4 22l7-8 6 7 4-4 7 6v5H4z" fill="#4285F4" />
          <circle cx="22" cy="11" r="3" fill="#FBBC05" />
        </svg>
      </div>
    );
  }

  if (id === 'weather') {
    return (
      <div
        style={{ width: s, height: s }}
        className={`rounded-full bg-white flex items-center justify-center shadow-sm shrink-0 ${className}`}
      >
        <svg viewBox="0 0 36 36" className="w-[68%] h-[68%]">
          <circle cx="22" cy="13" r="6" fill="#FBC02D" />
          <path d="M10 26h14a5 5 0 0 0 1-9.9 7 7 0 0 0-13.5-1.6A5 5 0 0 0 10 26z" fill="#1F1F24" />
        </svg>
      </div>
    );
  }

  if (id === 'recorder') {
    return (
      <div
        style={{ width: s, height: s }}
        className={`rounded-full bg-white flex items-center justify-center shadow-sm shrink-0 ${className}`}
      >
        <div className="flex items-center gap-[10%] px-[18%] py-[12%] rounded-full bg-[#1C1C20]">
          <span style={{ width: s * 0.14, height: s * 0.14 }} className="rounded-full bg-white inline-block" />
          <span style={{ width: s * 0.14, height: s * 0.14 }} className="rounded-full bg-white inline-block" />
        </div>
      </div>
    );
  }

  if (id === 'nothing-x') {
    return (
      <div
        style={{ width: s, height: s }}
        className={`rounded-full bg-white flex items-center justify-center shadow-sm shrink-0 ${className}`}
      >
        <div
          style={{ width: s * 0.56, height: s * 0.28 }}
          className="rounded-full bg-[#1B1B1F] -rotate-45 flex items-center justify-end pr-[10%]"
        >
          <span style={{ width: s * 0.12, height: s * 0.12 }} className="rounded-full bg-white/80 inline-block" />
        </div>
      </div>
    );
  }

  if (id === 'play-store') {
    return (
      <div
        style={{ width: s, height: s }}
        className={`rounded-full bg-white flex items-center justify-center shadow-sm shrink-0 ${className}`}
      >
        <svg viewBox="0 0 32 32" className="w-[58%] h-[58%]">
          <path d="M6 4l13 12L6 28z" fill="#4285F4" />
          <path d="M6 4l16 9-3 3z" fill="#34A853" />
          <path d="M6 28l16-9-3-3z" fill="#EA4335" />
          <path d="M22 13l5 3-5 3-3-3z" fill="#FBBC05" />
        </svg>
      </div>
    );
  }

  if (id === 'camera') {
    return (
      <div
        style={{ width: s, height: s }}
        className={`rounded-full bg-white flex items-center justify-center shadow-sm shrink-0 ${className}`}
      >
        <Camera size={Math.round(s * 0.54)} className="text-[#1C1C20] fill-[#1C1C20]" strokeWidth={1.6} />
      </div>
    );
  }

  if (id === 'calculator') {
    return (
      <div
        style={{ width: s, height: s }}
        className={`rounded-full bg-[#1A1A1E] flex items-center justify-center shadow-sm shrink-0 ${className}`}
      >
        <Calculator size={inner} className="text-white" strokeWidth={1.9} />
      </div>
    );
  }

  if (id === 'docs') {
    return (
      <div
        style={{ width: s, height: s }}
        className={`rounded-full bg-white flex items-center justify-center shadow-sm shrink-0 ${className}`}
      >
        <div className="w-[56%] h-[62%] rounded-[4px] bg-[#3B82F6] flex flex-col justify-center gap-[10%] px-[12%]">
          <div className="h-[2px] bg-white rounded-full" />
          <div className="h-[2px] bg-white rounded-full" />
          <div className="h-[2px] w-[70%] bg-white rounded-full" />
        </div>
      </div>
    );
  }

  if (id === 'sheets') {
    return (
      <div
        style={{ width: s, height: s }}
        className={`rounded-full bg-white flex items-center justify-center shadow-sm shrink-0 ${className}`}
      >
        <div className="w-[56%] h-[62%] rounded-[4px] bg-[#16A34A] flex items-center justify-center">
          <FileSpreadsheet size={Math.round(s * 0.34)} className="text-white" />
        </div>
      </div>
    );
  }

  if (id === 'notes') {
    return (
      <div
        style={{ width: s, height: s }}
        className={`rounded-full bg-white flex items-center justify-center shadow-sm shrink-0 ${className}`}
      >
        <div className="w-[56%] h-[62%] rounded-[4px] bg-[#F59E0B] flex items-center justify-center">
          <FileText size={Math.round(s * 0.34)} className="text-white" />
        </div>
      </div>
    );
  }

  if (id === 'files') {
    return (
      <div
        style={{ width: s, height: s }}
        className={`rounded-full bg-white flex items-center justify-center shadow-sm shrink-0 ${className}`}
      >
        <div className="w-[58%] h-[58%] rounded-[4px] bg-[#7B52D1] flex items-center justify-center">
          <Folder size={Math.round(s * 0.32)} className="text-white" />
        </div>
      </div>
    );
  }

  const iconConfigs: Partial<Record<ShellAppId, { bg: string; color: string; Icon: React.ElementType }>> = {
    drive: { bg: '#FFFFFF', color: '#2563EB', Icon: HardDrive },
    google: { bg: '#FFFFFF', color: '#4285F4', Icon: Search },
    lens: { bg: '#FFFFFF', color: '#7B52D1', Icon: Scan },
    meet: { bg: '#FFFFFF', color: '#059669', Icon: Video },
    one: { bg: '#FFFFFF', color: '#EA4335', Icon: HardDrive },
    'pixel-buds': { bg: '#FFFFFF', color: '#3B82F6', Icon: Headphones },
    'play-games': { bg: '#FFFFFF', color: '#16A34A', Icon: Gamepad2 },
    podcasts: { bg: '#FFFFFF', color: '#7B52D1', Icon: Podcast },
    news: { bg: '#FFFFFF', color: '#2563EB', Icon: Newspaper },
    'home-controls': { bg: '#FFFFFF', color: '#1C1C20', Icon: SlidersHorizontal },
    music: { bg: '#1B1B1F', color: '#FFFFFF', Icon: Disc3 },
  };

  const cfg = iconConfigs[id] || { bg: '#FFFFFF', color: '#1C1C20', Icon: variant === 'dock' ? Play : Calendar };
  const IconComp = cfg.Icon;

  return (
    <div
      style={{ width: s, height: s, backgroundColor: cfg.bg }}
      className={`rounded-full flex items-center justify-center shadow-sm shrink-0 ${className}`}
    >
      <IconComp size={inner} style={{ color: cfg.color }} strokeWidth={2} />
    </div>
  );
};

export const AppIconLabel: React.FC<{ id: ShellAppId; label: string; size?: number; onClick?: () => void; labelClass?: string }> = ({
  id,
  label,
  size = 54,
  onClick,
  labelClass = 'text-white/95',
}) => (
  <button
    type="button"
    onClick={onClick}
    className="group flex flex-col items-center gap-1.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7B52D1] rounded-2xl p-1 transition-transform duration-150 active:scale-95"
  >
    <div className="transition-transform duration-150 group-hover:scale-105">
      <AppIcon id={id} size={size} />
    </div>
    <span className={`text-[11px] font-medium tracking-tight truncate max-w-[72px] leading-tight ${labelClass}`}>
      {label}
    </span>
  </button>
);

export { ClockIcon, ImageIcon, Mail, Mic };
