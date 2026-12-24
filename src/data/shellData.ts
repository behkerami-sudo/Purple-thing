export type ShellAppId =
  | 'calculator'
  | 'chrome'
  | 'clock'
  | 'contacts'
  | 'drive'
  | 'docs'
  | 'gallery'
  | 'gmail'
  | 'google'
  | 'lens'
  | 'meet'
  | 'nothing-x'
  | 'one'
  | 'pixel-buds'
  | 'play-games'
  | 'play-store'
  | 'podcasts'
  | 'settings'
  | 'sheets'
  | 'weather'
  | 'calendar'
  | 'messages'
  | 'recorder'
  | 'news'
  | 'camera'
  | 'notes'
  | 'home-controls'
  | 'music'
  | 'files';

export interface ShellApp {
  id: ShellAppId;
  name: string;
  category: 'utility' | 'media' | 'communication' | 'productivity' | 'system';
  description: string;
}

export const ASSETS = {
  wallpaper: '/src/assets/images/anemone_wallpaper_1798021102222.jpg',
  avatar: '/src/assets/images/portrait_avatar_1798021116386.jpg',
  album: '/src/assets/images/album_halftone_1798021104632.jpg',
  earbuds: '/src/assets/images/earbuds_product_1798021104864.jpg',
  reference: '/assets/aistudio/original-9439c81ced58c597d7453a930cefe001_8923e80d.jpg',
};

export const LAUNCHER_APPS: ShellApp[] = [
  { id: 'calculator', name: 'Calculator', category: 'utility', description: 'Standard & quick math' },
  { id: 'chrome', name: 'Chrome', category: 'utility', description: 'Web browser' },
  { id: 'clock', name: 'Clock', category: 'utility', description: 'World clock & alarms' },
  { id: 'contacts', name: 'Contacts', category: 'communication', description: 'People & groups' },
  { id: 'drive', name: 'Drive', category: 'productivity', description: 'Cloud documents' },
  { id: 'docs', name: 'Docs', category: 'productivity', description: 'Rich text notes' },
  { id: 'gallery', name: 'Gallery', category: 'media', description: 'Photos & wallpapers' },
  { id: 'gmail', name: 'Gmail', category: 'communication', description: 'Inbox & messages' },
  { id: 'google', name: 'Search', category: 'utility', description: 'Quick web lookup' },
  { id: 'lens', name: 'Lens', category: 'utility', description: 'Visual scanner' },
  { id: 'meet', name: 'Meet', category: 'communication', description: 'Video calls' },
  { id: 'nothing-x', name: 'Audio X', category: 'system', description: 'Earbuds & EQ control' },
  { id: 'one', name: 'Storage', category: 'system', description: 'Disk & backup usage' },
  { id: 'pixel-buds', name: 'Buds', category: 'system', description: 'Bluetooth audio' },
  { id: 'play-games', name: 'Games', category: 'media', description: 'Installed titles' },
  { id: 'play-store', name: 'Apps', category: 'system', description: 'Package browser' },
  { id: 'podcasts', name: 'Podcasts', category: 'media', description: 'Saved episodes' },
  { id: 'settings', name: 'Settings', category: 'system', description: 'Shell & system prefs' },
  { id: 'sheets', name: 'Sheets', category: 'productivity', description: 'Spreadsheets' },
  { id: 'weather', name: 'Weather', category: 'utility', description: 'Toronto forecast' },
];

export const TABLET_PAGES: ShellApp[][] = [
  [
    { id: 'clock', name: 'Clock', category: 'utility', description: 'World clock & alarms' },
    { id: 'calendar', name: 'Calendar', category: 'productivity', description: 'Schedule & events' },
    { id: 'contacts', name: 'Contacts', category: 'communication', description: 'People & groups' },
    { id: 'messages', name: 'Messages', category: 'communication', description: 'SMS & chat' },
    { id: 'weather', name: 'Weather', category: 'utility', description: 'Toronto forecast' },
    { id: 'recorder', name: 'Recorder', category: 'media', description: 'Voice memos' },
    { id: 'news', name: 'News', category: 'media', description: 'Daily headlines' },
    { id: 'settings', name: 'Settings', category: 'system', description: 'Shell & system prefs' },
    { id: 'play-store', name: 'Play Store', category: 'system', description: 'Apps & packages' },
    { id: 'camera', name: 'Camera', category: 'media', description: 'Capture photo' },
  ],
  [
    { id: 'calculator', name: 'Calculator', category: 'utility', description: 'Quick math' },
    { id: 'chrome', name: 'Chrome', category: 'utility', description: 'Web browser' },
    { id: 'docs', name: 'Docs', category: 'productivity', description: 'Text editor' },
    { id: 'sheets', name: 'Sheets', category: 'productivity', description: 'Spreadsheets' },
    { id: 'gallery', name: 'Gallery', category: 'media', description: 'Photos & wallpapers' },
    { id: 'gmail', name: 'Gmail', category: 'communication', description: 'Inbox' },
    { id: 'podcasts', name: 'Podcasts', category: 'media', description: 'Episodes' },
    { id: 'drive', name: 'Drive', category: 'productivity', description: 'Files' },
    { id: 'nothing-x', name: 'Audio X', category: 'system', description: 'Earbuds EQ' },
    { id: 'meet', name: 'Meet', category: 'communication', description: 'Video calls' },
  ],
  [
    { id: 'home-controls', name: 'Home', category: 'system', description: 'Room lighting & scenes' },
    { id: 'music', name: 'Music', category: 'media', description: 'Local & stream audio' },
    { id: 'files', name: 'Files', category: 'utility', description: 'Local file manager' },
    { id: 'play-games', name: 'Games', category: 'media', description: 'Installed titles' },
    { id: 'lens', name: 'Lens', category: 'utility', description: 'Visual scanner' },
    { id: 'one', name: 'Storage', category: 'system', description: 'Disk usage' },
    { id: 'pixel-buds', name: 'Buds', category: 'system', description: 'Bluetooth audio' },
    { id: 'google', name: 'Search', category: 'utility', description: 'Quick lookup' },
  ],
];

export const DOCK_APPS: ShellAppId[] = [
  'chrome',
  'gmail',
  'gallery',
  'docs',
  'play-store',
  'meet',
  'play-games',
  'settings',
  'nothing-x',
];

export const TABLET_DOCK_APPS: ShellAppId[] = [
  'chrome',
  'gmail',
  'gallery',
  'docs',
  'play-store',
  'meet',
  'play-games',
  'settings',
  'nothing-x',
];

export const FOLDER_APPS: ShellAppId[] = ['docs', 'sheets', 'notes', 'files'];

export const ALL_APPS_MAP: Record<ShellAppId, ShellApp> = (() => {
  const map: Partial<Record<ShellAppId, ShellApp>> = {};
  for (const list of [LAUNCHER_APPS, ...TABLET_PAGES]) {
    for (const app of list) {
      map[app.id] = app;
    }
  }
  map['notes'] = { id: 'notes', name: 'Notes', category: 'productivity', description: 'Quick scratchpad' };
  map['home-controls'] = { id: 'home-controls', name: 'Home Controls', category: 'system', description: 'Lighting & scenes' };
  map['music'] = { id: 'music', name: 'Music', category: 'media', description: 'Audio player' };
  map['files'] = { id: 'files', name: 'Files', category: 'utility', description: 'Local storage' };
  return map as Record<ShellAppId, ShellApp>;
})();

export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  durationSec: number;
}

export const PLAYLIST: Track[] = [
  { id: '1', title: 'Concierto', artist: 'Jim Hall', album: 'Concierto (CTI)', durationSec: 268 },
  { id: '2', title: 'Midnight Glass', artist: 'Rival Consoles', album: 'Now Is', durationSec: 242 },
  { id: '3', title: 'Ribbed Light', artist: 'Nils Frahm', album: 'Spaces', durationSec: 315 },
];

export interface ForecastDay {
  day: string;
  high: string;
  low: string;
  condition: 'sun' | 'cloud' | 'partly' | 'snow' | 'rain';
}

export const TORONTO_FORECAST: ForecastDay[] = [
  { day: 'WED', high: '-3°', low: '-6°', condition: 'cloud' },
  { day: 'THU', high: '-1°', low: '-9°', condition: 'partly' },
  { day: 'FRI', high: '-9°', low: '-10°', condition: 'snow' },
  { day: 'SAT', high: '-4°', low: '-6°', condition: 'snow' },
  { day: 'SUN', high: '-4°', low: '-6°', condition: 'partly' },
  { day: 'MON', high: '-6°', low: '-6°', condition: 'cloud' },
];

export const WEEKLY_DOT_DATA = [
  { day: 'SUN', time: '9H26', level: 4 },
  { day: 'MON', time: '9H14', level: 2 },
  { day: 'TUE', time: '5H35', level: 2 },
  { day: 'WED', time: '5H16', level: 2 },
  { day: 'THU', time: '8H11', level: 3 },
  { day: 'FRI', time: '6H34', level: 4 },
  { day: 'SAT', time: '9H34', level: 3 },
];

export const QML_BLUEPRINT_SNIPPETS = {
  install: `#!/usr/bin/env bash
# Run inside ~/tablet-shell on duet@krane (ARM64 Mali GPU)
mkdir -p ~/.local/share/fonts ~/.local/share/wallpapers/Nothing-Anemone/contents/images
curl -fsSL "https://github.com/google/fonts/raw/main/ofl/doto/Doto%5BROND%2Cwght%5D.ttf" \\
  -o ~/.local/share/fonts/Doto.ttf
fc-cache -fv

python3 scripts/build-nothing-theme.py
python3 scripts/build-nothing-laf.py
./build.sh
./install.sh --no-themes --update-only
~/.local/bin/app-icons-refresh
~/.local/bin/shell-style nothing`,
  tokens: `// Shared Nothing OS tokens for QML (zero blur, Mali-friendly opaque fills)
pragma Singleton
import QtQuick

QtObject {
    readonly property color bgLight: "#E8E8EA"
    readonly property color cardDark: "#222227"
    readonly property color cardDeep: "#18181C"
    readonly property color cardWhite: "#FFFFFF"
    readonly property color accentPurple: "#7B52D1"
    readonly property color accentPurpleDark: "#6A42C0"
    readonly property color inkLight: "#FAF8FC"
    readonly property color inkMuted: "#A5A1AD"
    readonly property color inkDark: "#16161A"
    readonly property string dotFont: Qt.fontFamilies().indexOf("Doto") >= 0
                                      ? "Doto" : "JetBrains Mono"
    readonly property int panelRadius: 28
    readonly property int cardRadius: 20
    readonly property int pillRadius: 999
}`,
  clock: `// Centered Dot-Matrix clock + date/weather capsule (low GPU cost, no blur shader)
Item {
    anchors.top: parent.top
    anchors.horizontalCenter: parent.horizontalCenter
    Column {
        spacing: 12
        Text {
            anchors.horizontalCenter: parent.horizontalCenter
            text: Qt.formatTime(homeData.now, "HH:mm")
            color: dark ? "#FAF8FC" : "#1C1C20"
            font.family: NothingTheme.dotFont
            font.pixelSize: 56
            font.weight: Font.Bold
            font.letterSpacing: 4
        }
        Rectangle {
            anchors.horizontalCenter: parent.horizontalCenter
            height: 36; radius: 18
            width: dateRow.implicitWidth + 24
            color: "#3A3A40"
            Row {
                id: dateRow; anchors.centerIn: parent; spacing: 10
                Text { text: Qt.formatDate(homeData.now, "dddd, MMM dd"); color: "#EFEFF2"; font.pixelSize: 13 }
                Rectangle {
                    height: 24; width: 46; radius: 12; color: "#7B52D1"
                    Text { anchors.centerIn: parent; text: Math.round(homeData.temp) + "°"; color: "#FFFFFF"; font.pixelSize: 11; font.weight: Font.Bold }
                }
            }
        }
    }
}`,
  controlCenter: `// Mali-optimized Quick Settings panel (opaque #222227, no live Gaussian blur)
Rectangle {
    width: 248; radius: 28
    color: "#222227"
    border.width: 1
    border.color: Qt.rgba(1, 1, 1, 0.08)

    // Row 1: WiFi (purple active) + Bluetooth (dark pill)
    // Row 2: Airplane circle + Dark mode pill + DND circle
    // Row 3: Album card + Camera/Shield circles + vertical purple battery bar
    // Bottom: Two thick rounded sliders (Volume / Brightness) + Customize pill
    // Bind directly to Plasma Mobile QuickSettingsPlugin & ScreenBrightnessPlugin
}`,
};
