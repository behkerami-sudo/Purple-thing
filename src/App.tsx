import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Battery,
  BatteryCharging,
  CloudSun,
  Code2,
  Eye,
  Layers,
  Mic,
  MoreVertical,
  Monitor,
  Search,
  Tablet,
  Volume2,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react';
import {
  ALL_APPS_MAP,
  ASSETS,
  DOCK_APPS,
  PLAYLIST,
  TABLET_DOCK_APPS,
  TABLET_PAGES,
  type ShellAppId,
} from './data/shellData';
import { AppIcon, AppIconLabel } from './components/AppIcons';
import {
  ActivityDotsCard,
  AlbumPlayerCard,
  AvatarCard,
  EarbudsConnectCard,
  FlightCard,
  Folder2x2Card,
  ScreenTimeCard,
  ShortcutPill,
  StepsCard,
  Weather7DayCard,
  WeeklyDotChartCard,
} from './components/BentoWidgets';
import { QuickSettingsPanel, type QuickSettingsState } from './components/QuickSettingsPanel';
import { LauncherPanel } from './components/LauncherPanel';
import { FloatingWindow, type OpenWindow } from './components/FloatingWindow';
import { QmlBlueprintDrawer } from './components/QmlBlueprintDrawer';

type ShellMode = 'pc' | 'tablet';

export default function App() {
  const [mode, setMode] = useState<ShellMode>('pc');
  const [launcherOpen, setLauncherOpen] = useState(true);
  const [quickOpen, setQuickOpen] = useState(true);
  const [tabletQuickOpen, setTabletQuickOpen] = useState(false);
  const [qmlOpen, setQmlOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [compareOpacity, setCompareOpacity] = useState(0.5);
  const [clockMode, setClockMode] = useState<'blueprint' | 'live'>('blueprint');
  const [now, setNow] = useState(() => new Date());

  const [tabletPage, setTabletPage] = useState(0);
  const [tabletSearch, setTabletSearch] = useState('');
  const [barSearch, setBarSearch] = useState('');
  const [notificationsCount, setNotificationsCount] = useState(2);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const [trackIndex, setTrackIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  const [quickState, setQuickState] = useState<QuickSettingsState>({
    wifi: true,
    bluetooth: false,
    airplane: false,
    darkMode: true,
    dnd: false,
    cameraEnabled: true,
    shieldEnabled: true,
    volume: 62,
    brightness: 96,
    battery: 78,
    earbudsConnected: false,
  });

  const [windows, setWindows] = useState<OpenWindow[]>([]);
  const zCounterRef = useRef(40);

  useEffect(() => {
    const t = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', quickState.darkMode);
  }, [quickState.darkMode]);

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2200);
  };

  const patchQuick = (patch: Partial<QuickSettingsState>) => {
    setQuickState((prev) => ({ ...prev, ...patch }));
  };

  const launchApp = (appId: ShellAppId) => {
    const existing = windows.find((w) => w.appId === appId);
    if (existing) {
      zCounterRef.current += 1;
      setWindows((prev) => prev.map((w) => (w.uid === existing.uid ? { ...w, z: zCounterRef.current } : w)));
      return;
    }
    zCounterRef.current += 1;
    const offset = (windows.length % 5) * 28;
    const isCalc = appId === 'calculator';
    setWindows((prev) => [
      ...prev,
      {
        uid: `${appId}-${Date.now()}`,
        appId,
        x: Math.min(window.innerWidth - 400, 320 + offset),
        y: Math.min(window.innerHeight - 360, 110 + offset),
        w: isCalc ? 320 : 520,
        h: isCalc ? 440 : 410,
        z: zCounterRef.current,
      },
    ]);
  };

  const focusWindow = (uid: string) => {
    zCounterRef.current += 1;
    setWindows((prev) => prev.map((w) => (w.uid === uid ? { ...w, z: zCounterRef.current } : w)));
  };

  const closeWindow = (uid: string) => {
    setWindows((prev) => prev.filter((w) => w.uid !== uid));
  };

  const updateWindow = (uid: string, patch: Partial<OpenWindow>) => {
    setWindows((prev) => prev.map((w) => (w.uid === uid ? { ...w, ...patch } : w)));
  };

  const timeLabel =
    clockMode === 'blueprint'
      ? '10:10'
      : now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });

  const datePillLabel =
    clockMode === 'blueprint'
      ? 'Wednesday, Dec 08'
      : now.toLocaleDateString([], { weekday: 'long', month: 'short', day: '2-digit' });

  const statusDateLabel =
    clockMode === 'blueprint'
      ? 'Dec 08'
      : now.toLocaleDateString([], { month: 'short', day: '2-digit' });

  const visibleTabletApps = useMemo(() => {
    const q = tabletSearch.trim().toLowerCase();
    if (!q) return TABLET_PAGES[tabletPage] || [];
    return TABLET_PAGES.flat().filter(
      (a) => a.name.toLowerCase().includes(q) || a.category.toLowerCase().includes(q)
    );
  }, [tabletPage, tabletSearch]);

  const activeTrack = PLAYLIST[trackIndex];

  const handleBarSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = barSearch.trim().toLowerCase();
    if (!q) {
      if (mode === 'pc') setLauncherOpen(true);
      return;
    }
    const found = Object.values(ALL_APPS_MAP).find((a) => a.name.toLowerCase().includes(q));
    if (found) {
      launchApp(found.id);
      setBarSearch('');
    } else {
      showToast(`No app matching "${barSearch.trim()}"`);
    }
  };

  const switchMode = (next: ShellMode) => {
    setMode(next);
    setTabletQuickOpen(false);
    if (next === 'pc') {
      setLauncherOpen(true);
      setQuickOpen(true);
    }
  };

  return (
    <div
      style={{ filter: `brightness(${Math.max(0.45, quickState.brightness / 100)})` }}
      className="relative w-screen h-screen overflow-hidden bg-[#dedede] text-[#18181c] transition-[filter] duration-150"
    >
      {/* Background Wallpaper Layer */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <img
          src={ASSETS.wallpaper}
          alt="Minimalist fluted glass purple anemone wallpaper"
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover object-center transition-all duration-300 ${
            mode === 'tablet'
              ? 'scale-110 blur-[26px] saturate-[0.72] brightness-[0.86]'
              : quickState.darkMode
              ? 'brightness-[0.94]'
              : 'brightness-[1.0]'
          }`}
        />
        {/* Crisp vertical pinstripes on PC Mode, calm matte tint on Tablet Mode */}
        {mode === 'pc' ? (
          <div className={`absolute inset-0 ${quickState.darkMode ? 'fluted-stripes opacity-75' : 'fluted-stripes opacity-90'}`} />
        ) : (
          <div className="absolute inset-0 bg-[#9b9a9f]/35" />
        )}
      </div>

      {/* Subtle top-left Workbench Mode Switcher (PC / Tablet / Compare / QML) */}
      <div className="fixed top-3 left-3 z-[80] flex items-center gap-1 p-1 rounded-full bg-[#1C1C21]/90 text-white shadow-lg border border-white/10">
        <button
          type="button"
          onClick={() => switchMode('pc')}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
            mode === 'pc' ? 'bg-[#7B52D1] text-white' : 'text-white/70 hover:text-white'
          }`}
        >
          <Monitor size={12} />
          PC
        </button>
        <button
          type="button"
          onClick={() => switchMode('tablet')}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
            mode === 'tablet' ? 'bg-[#7B52D1] text-white' : 'text-white/70 hover:text-white'
          }`}
        >
          <Tablet size={12} />
          Tablet
        </button>
        <button
          type="button"
          onClick={() => setCompareOpen((v) => !v)}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
            compareOpen ? 'bg-white text-[#18181c]' : 'text-white/70 hover:text-white'
          }`}
          title="Overlay reference screenshot for pixel comparison"
        >
          <Eye size={12} />
          Compare
        </button>
        <button
          type="button"
          onClick={() => setQmlOpen(true)}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium text-white/70 hover:text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          title="Open Qt/QML export blueprint for tablet-shell"
        >
          <Code2 size={12} />
          QML
        </button>
      </div>

      {/* Reference Comparison Controls */}
      {compareOpen && (
        <>
          <img
            src={ASSETS.reference}
            alt="Reference overlay"
            referrerPolicy="no-referrer"
            style={{ opacity: compareOpacity }}
            className={`fixed inset-0 w-full h-full pointer-events-none z-[75] ${
              mode === 'pc' ? 'object-cover object-top' : 'object-cover object-bottom'
            }`}
          />
          <div className="fixed top-3 right-3 z-[85] flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-[#1C1C21]/92 text-white border border-white/10 shadow-lg">
            <span className="text-[10.5px] font-medium whitespace-nowrap">Ref opacity</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={compareOpacity}
              onChange={(e) => setCompareOpacity(Number(e.target.value))}
              className="w-24 accent-[#7B52D1]"
            />
            <span className="text-[10.5px] tabular-nums w-8 text-right">{Math.round(compareOpacity * 100)}%</span>
            <button
              type="button"
              onClick={() => setCompareOpen(false)}
              className="w-5 h-5 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
            >
              <X size={12} />
            </button>
          </div>
        </>
      )}

      {/* ==================== PC MODE ==================== */}
      {mode === 'pc' && (
        <div className="relative z-10 w-full h-full flex flex-col">
          {/* Top Centered Dot-Matrix Clock + Date/Weather Capsule */}
          <header className="pt-8 md:pt-10 flex flex-col items-center gap-3 pointer-events-none">
            <button
              type="button"
              onClick={() => setClockMode((m) => (m === 'blueprint' ? 'live' : 'blueprint'))}
              title="Click to toggle 10:10 reference / live time"
              className="pointer-events-auto font-dot text-[46px] md:text-[54px] font-bold leading-none tracking-[0.06em] text-[#17171B] cursor-pointer hover:opacity-85 transition-opacity tabular-nums"
            >
              {timeLabel}
            </button>
            <div className="pointer-events-auto flex items-center gap-2.5 h-[38px] pl-4 pr-1.5 rounded-full bg-[#3A3A40]/92 text-[#F2F1F5] shadow-[0_8px_24px_rgba(0,0,0,0.16)] border border-white/10">
              <span className="text-[12.5px] font-medium tracking-tight">{datePillLabel}</span>
              <button
                type="button"
                onClick={() => launchApp('calendar')}
                className="text-white/65 hover:text-white cursor-pointer"
                title="Open Calendar"
              >
                <MoreVertical size={13} />
              </button>
              <button
                type="button"
                onClick={() => launchApp('weather')}
                className="h-[28px] px-2.5 rounded-full bg-[#7B52D1] hover:bg-[#6d45c2] text-white flex items-center gap-1.5 text-[11px] font-semibold cursor-pointer transition-colors"
                title="Open Weather"
              >
                <CloudSun size={13} />
                <span className="tabular-nums">30°</span>
              </button>
            </div>
          </header>

          {/* Main Floating Panels (Launcher on left, Quick Settings on right) */}
          <div className="relative flex-1 px-3 md:px-4 pb-[66px] flex items-end justify-between gap-4 overflow-hidden">
            {launcherOpen ? (
              <LauncherPanel
                onLaunchApp={launchApp}
                playing={playing}
                onTogglePlay={() => setPlaying((p) => !p)}
                className="hidden sm:grid mb-1"
              />
            ) : (
              <div />
            )}

            {quickOpen && (
              <QuickSettingsPanel
                state={quickState}
                onChange={patchQuick}
                track={activeTrack}
                playing={playing}
                onTogglePlay={() => setPlaying((p) => !p)}
                onPrevTrack={() => setTrackIndex((i) => (i - 1 + PLAYLIST.length) % PLAYLIST.length)}
                onNextTrack={() => setTrackIndex((i) => (i + 1) % PLAYLIST.length)}
                onOpenCustomize={() => launchApp('settings')}
                onLogout={() => showToast('Session lock ready for KDE logind')}
                onPower={() => showToast('Power menu ready for systemd/tabletd')}
                className="mb-1 shrink-0"
              />
            )}
          </div>

          {/* PC Mode Split Bottom Floating Pills */}
          <footer className="fixed bottom-2.5 left-3 right-3 z-[60] flex items-center justify-between gap-3 pointer-events-none">
            {/* Left pill: Launcher button + Search pill + Pinned Dock icons */}
            <div className="pointer-events-auto flex items-center gap-2 h-[42px] px-2 rounded-full bg-[#242429]/94 text-white shadow-[0_10px_28px_rgba(0,0,0,0.28)] border border-white/10 max-w-full overflow-x-auto no-scrollbar">
              <button
                type="button"
                onClick={() => setLauncherOpen((v) => !v)}
                className={`w-7 h-7 rounded-full border-2 flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                  launcherOpen ? 'border-[#9F7AEA] bg-[#7B52D1]/30' : 'border-white/75 hover:border-white'
                }`}
                title="Toggle App Launcher"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-white/85" />
              </button>

              <form
                onSubmit={handleBarSearchSubmit}
                className="hidden md:flex items-center gap-1.5 h-[28px] w-[178px] px-2.5 rounded-full bg-[#17171B] border border-white/8 focus-within:border-[#7B52D1]"
              >
                <Search size={12} className="text-[#9F7AEA] shrink-0" />
                <input
                  type="text"
                  value={barSearch}
                  onChange={(e) => setBarSearch(e.target.value)}
                  placeholder="Search apps"
                  className="bg-transparent text-[11px] text-white placeholder:text-white/50 outline-none flex-1 min-w-0"
                />
                <Mic size={11} className="text-white/55 shrink-0" />
              </form>

              <div className="flex items-center gap-1.5 pl-1 pr-1 shrink-0">
                {DOCK_APPS.map((id) => {
                  const isOpen = windows.some((w) => w.appId === id);
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => launchApp(id)}
                      className="relative group hover:-translate-y-0.5 transition-transform duration-150 cursor-pointer"
                      title={ALL_APPS_MAP[id].name}
                    >
                      <AppIcon id={id} size={26} variant="dock" />
                      {isOpen && (
                        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-0.5 rounded-full bg-[#A988F5]" />
                      )}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => showToast(`${windows.length} open window${windows.length === 1 ? '' : 's'}`)}
                  className="w-7 h-7 rounded-full hover:bg-white/10 flex items-center justify-center text-white/80 cursor-pointer shrink-0"
                  title="Window switcher"
                >
                  <Layers size={14} />
                </button>
              </div>
            </div>

            {/* Right Status Capsule */}
            <button
              type="button"
              onClick={() => setQuickOpen((v) => !v)}
              className="pointer-events-auto flex items-center gap-2.5 h-[42px] pl-3.5 pr-1.5 rounded-full bg-[#242429]/94 text-white shadow-[0_10px_28px_rgba(0,0,0,0.28)] border border-white/10 cursor-pointer hover:bg-[#2B2B31] transition-colors shrink-0"
              title="Toggle Quick Settings"
            >
              {quickState.wifi && !quickState.airplane ? (
                <Wifi size={13} className="text-white/90" />
              ) : (
                <WifiOff size={13} className="text-white/50" />
              )}
              <Volume2 size={13} className="text-white/85 hidden sm:block" />
              <BatteryCharging size={14} className="text-white/90 hidden sm:block" />
              <span className="text-[11px] font-medium text-white/80 tabular-nums whitespace-nowrap">
                {statusDateLabel} <span className="text-white font-semibold ml-0.5">{timeLabel}</span>
              </span>
              <span
                onClick={(e) => {
                  e.stopPropagation();
                  setNotificationsCount((c) => (c > 0 ? 0 : 2));
                }}
                className="w-7 h-7 rounded-full bg-[#7B52D1] text-white text-[11px] font-bold flex items-center justify-center tabular-nums"
                title="Notifications"
              >
                {notificationsCount}
              </span>
            </button>
          </footer>
        </div>
      )}

      {/* ==================== TABLET MODE ==================== */}
      {mode === 'tablet' && (
        <div className="relative z-10 w-full h-full flex flex-col justify-between pt-9 md:pt-12 pb-[70px] px-4 md:px-10 overflow-y-auto no-scrollbar">
          {/* Top Centered Dot-Matrix Clock + Compact Dark Search Apps Pill */}
          <div className="flex flex-col items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setClockMode((m) => (m === 'blueprint' ? 'live' : 'blueprint'))}
              className="font-dot text-[48px] md:text-[56px] font-bold leading-none tracking-[0.06em] text-[#17171B] cursor-pointer tabular-nums"
            >
              {timeLabel}
            </button>
            <label className="flex items-center gap-2 h-[34px] w-[205px] px-3.5 rounded-full bg-[#1C1C21]/92 text-white shadow-sm border border-white/10 focus-within:ring-2 focus-within:ring-[#7B52D1]">
              <Search size={12} className="text-white/65 shrink-0" />
              <input
                type="text"
                value={tabletSearch}
                onChange={(e) => setTabletSearch(e.target.value)}
                placeholder="Search Apps"
                className="bg-transparent text-[11px] text-white placeholder:text-white/55 outline-none flex-1 min-w-0"
              />
            </label>
          </div>

          {/* Balanced 3-Column Bento Tablet Composition */}
          <div className="w-full max-w-[1160px] mx-auto my-auto py-4 grid grid-cols-1 lg:grid-cols-[270px_1fr_360px] gap-6 lg:gap-7 items-center">
            {/* Left Widget Cluster */}
            <div className="flex flex-col gap-3">
              <Weather7DayCard onClick={() => launchApp('weather')} />
              <div className="grid grid-cols-[108px_1fr] gap-3 items-center">
                <AvatarCard onClick={() => launchApp('contacts')} className="w-[108px] h-[108px]" />
                <div className="flex flex-col gap-2.5">
                  <ShortcutPill kind="calculator" onClick={() => launchApp('calculator')} />
                  <ShortcutPill kind="home" onClick={() => launchApp('home-controls')} />
                </div>
              </div>
              <div className="grid grid-cols-[108px_1fr] gap-3 h-[104px]">
                <ActivityDotsCard onClick={() => launchApp('settings')} />
                <WeeklyDotChartCard onClick={() => launchApp('settings')} />
              </div>
            </div>

            {/* Center 4×3 App Icon Grid */}
            <div className="flex flex-col items-center justify-center min-h-[290px]">
              <div className="grid grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-5 w-full max-w-[390px] place-items-center">
                {visibleTabletApps.map((app) => (
                  <AppIconLabel
                    key={`${tabletPage}-${app.id}`}
                    id={app.id}
                    label={app.name}
                    size={54}
                    onClick={() => launchApp(app.id)}
                  />
                ))}
                {visibleTabletApps.length === 0 && (
                  <div className="col-span-4 py-12 text-center text-sm text-white/80">No matching apps</div>
                )}
              </div>
            </div>

            {/* Right Widget Cluster */}
            <div className="flex flex-col gap-3">
              <div className="grid grid-cols-2 gap-3 h-[108px]">
                <StepsCard onClick={() => launchApp('clock')} />
                <ScreenTimeCard onClick={() => launchApp('settings')} />
              </div>
              <FlightCard onClick={() => launchApp('calendar')} />
              <div className="grid grid-cols-3 gap-3 h-[108px]">
                <AlbumPlayerCard playing={playing} onTogglePlay={() => setPlaying((p) => !p)} className="w-full h-full" />
                <EarbudsConnectCard
                  connected={quickState.earbudsConnected}
                  onToggle={() => {
                    const next = !quickState.earbudsConnected;
                    patchQuick({ earbudsConnected: next, bluetooth: true });
                    showToast(next ? 'Earbuds connected' : 'Earbuds disconnected');
                  }}
                  className="w-full h-full"
                />
                <Folder2x2Card onLaunchApp={launchApp} className="w-full h-full" />
              </div>
            </div>
          </div>

          {/* Pagination Indicator (Pill + Dots) */}
          <div className="flex items-center justify-center gap-2 shrink-0 pb-1">
            {TABLET_PAGES.map((_, idx) => {
              const active = idx === tabletPage;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setTabletSearch('');
                    setTabletPage(idx);
                  }}
                  aria-label={`Page ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                    active ? 'w-6 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'
                  }`}
                />
              );
            })}
          </div>

          {/* Tablet Mode Floating 3-Pill Bottom Bar */}
          <footer className="fixed bottom-3 left-3 right-3 z-[60] flex items-center justify-between gap-3 pointer-events-none">
            <label className="pointer-events-auto hidden sm:flex items-center gap-2 h-[42px] w-[198px] px-3.5 rounded-full bg-[#1E1E24]/92 text-white shadow-lg border border-white/10">
              <Search size={13} className="text-[#9F7AEA] shrink-0" />
              <input
                type="text"
                value={tabletSearch}
                onChange={(e) => setTabletSearch(e.target.value)}
                placeholder="Search apps"
                className="bg-transparent text-[11px] text-white placeholder:text-white/55 outline-none flex-1 min-w-0"
              />
              <Mic size={12} className="text-white/55 shrink-0" />
            </label>

            <div className="pointer-events-auto mx-auto flex items-center gap-2 h-[48px] px-3 rounded-full bg-[#242429]/82 backdrop-blur-md shadow-[0_12px_32px_rgba(0,0,0,0.28)] border border-white/14 overflow-x-auto no-scrollbar max-w-full">
              {TABLET_DOCK_APPS.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => launchApp(id)}
                  className="hover:-translate-y-0.5 active:scale-95 transition-transform duration-150 cursor-pointer shrink-0"
                  title={ALL_APPS_MAP[id].name}
                >
                  <AppIcon id={id} size={30} variant="dock" />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setTabletQuickOpen((v) => !v)}
              className="pointer-events-auto flex items-center gap-2.5 h-[42px] pl-3.5 pr-1.5 rounded-full bg-[#1E1E24]/92 text-white shadow-lg border border-white/10 cursor-pointer hover:bg-[#27272E] transition-colors shrink-0"
            >
              {quickState.wifi && !quickState.airplane ? <Wifi size={13} /> : <WifiOff size={13} className="text-white/50" />}
              <Volume2 size={13} className="hidden md:block" />
              <Battery size={14} className="hidden md:block" />
              <span className="text-[11px] font-medium text-white/80 tabular-nums whitespace-nowrap">
                {statusDateLabel} <span className="text-white font-semibold ml-0.5">{timeLabel}</span>
              </span>
              <span className="w-7 h-7 rounded-full bg-[#7B52D1] text-white text-[11px] font-bold flex items-center justify-center tabular-nums">
                {notificationsCount}
              </span>
            </button>
          </footer>

          {/* Expandable Quick Settings Overlay in Tablet Mode */}
          {tabletQuickOpen && (
            <div className="fixed inset-0 z-[70] bg-black/25 flex items-end justify-end p-4 pb-[68px]" onClick={() => setTabletQuickOpen(false)}>
              <div onClick={(e) => e.stopPropagation()}>
                <QuickSettingsPanel
                  state={quickState}
                  onChange={patchQuick}
                  track={activeTrack}
                  playing={playing}
                  onTogglePlay={() => setPlaying((p) => !p)}
                  onPrevTrack={() => setTrackIndex((i) => (i - 1 + PLAYLIST.length) % PLAYLIST.length)}
                  onNextTrack={() => setTrackIndex((i) => (i + 1) % PLAYLIST.length)}
                  onOpenCustomize={() => {
                    setTabletQuickOpen(false);
                    launchApp('settings');
                  }}
                  onLogout={() => showToast('Session lock ready for KDE logind')}
                  onPower={() => showToast('Power menu ready for systemd/tabletd')}
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* Draggable / Resizable App Windows (PC Mode) & Sheets (Tablet Mode) */}
      {windows.map((win) => (
        <FloatingWindow
          key={win.uid}
          win={win}
          tabletMode={mode === 'tablet'}
          onFocus={focusWindow}
          onClose={closeWindow}
          onUpdate={updateWindow}
          quickState={quickState}
          onQuickChange={patchQuick}
          track={activeTrack}
          playing={playing}
          onTogglePlay={() => setPlaying((p) => !p)}
          onSelectTrack={(idx) => {
            setTrackIndex(idx);
            setPlaying(true);
          }}
          trackIndex={trackIndex}
          clockMode={clockMode}
          onClockModeChange={setClockMode}
        />
      ))}

      {/* Toast Feedback */}
      {toast && (
        <div className="fixed bottom-16 left-1/2 -translate-x-1/2 z-[100] px-4 py-2 rounded-full bg-[#19191E]/95 text-white text-xs font-medium border border-white/10 shadow-xl">
          {toast}
        </div>
      )}

      {/* Qt/QML Blueprint Drawer */}
      <QmlBlueprintDrawer open={qmlOpen} onClose={() => setQmlOpen(false)} />
    </div>
  );
}
