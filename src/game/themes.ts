import { WorldId } from '../../types';

declare const __WX_CN_RELEASE__: boolean | undefined;

export interface ArenaTheme {
  id: WorldId;
  isLight: boolean;
  label: { en: string; zh: string };
  tagline: { en: string; zh: string };
  swatch: [string, string, string]; // [sky, accent, tile]
  // Canvas world
  skyTop: string;
  skyMid: string;
  skyBottom: string;
  horizonGlow: string;
  runwayBg: string;
  runwayBorder: string;
  laneActiveBg: string;
  laneDivider: string;
  floorLine: string;
  floorGlow: string;
  reticleColor: string;
  ambientDotColor: string;
  // Falling tactile blocks
  tileFace: string;
  tileFaceActive: string;
  tileText: string;
  tileTextActive: string;
  tileBorder: string;
  tileBorderActive: string;
  tilePlinth: string;
  tilePlinthActive: string;
  tileSheen: string;
  tileKeyPip: string;
  tileKeyPipActive: string;
  // Feedback & Fever
  accent: string;
  accentDeep: string;
  accentText: string;
  gold: string;
  goldDeep: string;
  emerald: string;
  coral: string;
  // UI Chrome tokens (used cleanly via inline/CSS vars so all 4 worlds stay cohesive!)
  uiPanelBg: string;
  uiPanelBorder: string;
  uiSurfaceBg: string;
  uiSurfaceBorder: string;
  uiText: string;
  uiMuted: string;
  promptBg: string;
  promptBorder: string;
  promptText: string;
}

export const ARENA_THEMES: Record<WorldId, ArenaTheme> = {
  cosmic: {
    id: 'cosmic',
    isLight: false,
    label: { en: typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__ ? '' : 'Starfield', zh: '宇宙星空' },
    tagline: { en: typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__ ? '' : 'Classic midnight arcade cosmos', zh: '经典星空街机大作战' },
    swatch: ['#0B1124', '#38BDF8', '#FBF8F1'],
    skyTop: '#070B18',
    skyMid: '#0D152C',
    skyBottom: '#152040',
    horizonGlow: 'rgba(56, 189, 248, 0.14)',
    runwayBg: 'rgba(13, 21, 44, 0.56)',
    runwayBorder: 'rgba(148, 163, 184, 0.18)',
    laneActiveBg: 'rgba(56, 189, 248, 0.11)',
    laneDivider: 'rgba(148, 163, 184, 0.11)',
    floorLine: '#38BDF8',
    floorGlow: 'rgba(56, 189, 248, 0.35)',
    reticleColor: '#FACC15',
    ambientDotColor: '#E2E8F0',
    tileFace: '#FAF7F0',
    tileFaceActive: '#EFF8FF',
    tileText: '#0F172A',
    tileTextActive: '#0B3A7A',
    tileBorder: 'rgba(15, 23, 42, 0.25)',
    tileBorderActive: '#38BDF8',
    tilePlinth: '#B5AEA0',
    tilePlinthActive: '#0284C7',
    tileSheen: 'rgba(255, 255, 255, 0.85)',
    tileKeyPip: 'rgba(15, 23, 42, 0.34)',
    tileKeyPipActive: '#0284C7',
    accent: '#38BDF8',
    accentDeep: '#0284C7',
    accentText: '#071122',
    gold: '#FACC15',
    goldDeep: '#CA8A04',
    emerald: '#34D399',
    coral: '#FB7185',
    uiPanelBg: 'rgba(15, 23, 42, 0.78)',
    uiPanelBorder: 'rgba(148, 163, 184, 0.22)',
    uiSurfaceBg: 'rgba(30, 41, 59, 0.78)',
    uiSurfaceBorder: 'rgba(148, 163, 184, 0.24)',
    uiText: '#F8FAFC',
    uiMuted: '#94A3B8',
    promptBg: 'rgba(15, 23, 42, 0.92)',
    promptBorder: 'rgba(56, 189, 248, 0.42)',
    promptText: '#FFFFFF',
  },
  espresso: {
    id: 'espresso',
    isLight: false,
    label: { en: typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__ ? '' : 'Pixel Café', zh: '暖木像素馆' },
    tagline: { en: typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__ ? '' : 'Cozy low-fatigue arcade wood', zh: '护眼暖木桌游质感' },
    swatch: ['#1E1610', '#F5C542', '#FFF9EC'],
    skyTop: '#16100B',
    skyMid: '#211811',
    skyBottom: '#2B2017',
    horizonGlow: 'rgba(245, 197, 66, 0.14)',
    runwayBg: 'rgba(42, 31, 22, 0.62)',
    runwayBorder: 'rgba(245, 197, 66, 0.2)',
    laneActiveBg: 'rgba(245, 197, 66, 0.1)',
    laneDivider: 'rgba(255, 235, 200, 0.1)',
    floorLine: '#F5C542',
    floorGlow: 'rgba(245, 197, 66, 0.34)',
    reticleColor: '#FDE047',
    ambientDotColor: '#FDE68A',
    tileFace: '#FFF9EC',
    tileFaceActive: '#FFFBEB',
    tileText: '#26180C',
    tileTextActive: '#78350F',
    tileBorder: 'rgba(48, 32, 18, 0.28)',
    tileBorderActive: '#F5C542',
    tilePlinth: '#C9B596',
    tilePlinthActive: '#D97706',
    tileSheen: 'rgba(255, 255, 255, 0.9)',
    tileKeyPip: 'rgba(62, 41, 22, 0.36)',
    tileKeyPipActive: '#B45309',
    accent: '#F5C542',
    accentDeep: '#B45309',
    accentText: '#1F140A',
    gold: '#FB923C',
    goldDeep: '#C2410C',
    emerald: '#4ADE80',
    coral: '#F87171',
    uiPanelBg: 'rgba(36, 26, 18, 0.84)',
    uiPanelBorder: 'rgba(245, 197, 66, 0.24)',
    uiSurfaceBg: 'rgba(54, 40, 29, 0.84)',
    uiSurfaceBorder: 'rgba(245, 197, 66, 0.22)',
    uiText: '#FEF3C7',
    uiMuted: '#C7B093',
    promptBg: 'rgba(28, 20, 14, 0.94)',
    promptBorder: 'rgba(245, 197, 66, 0.45)',
    promptText: '#FFFBEB',
  },
  paper: {
    id: 'paper',
    isLight: true,
    label: { en: typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__ ? '' : 'Sunny Desk', zh: '白纸教室' },
    tagline: { en: typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__ ? '' : 'Quiet bright stationery notebook', zh: '安静清爽的阳光草稿纸' },
    swatch: ['#F7F4EC', '#2563EB', '#FFFFFF'],
    skyTop: '#F4F1E8',
    skyMid: '#F8F5EE',
    skyBottom: '#EFECE2',
    horizonGlow: 'rgba(37, 99, 235, 0.08)',
    runwayBg: 'rgba(255, 255, 255, 0.62)',
    runwayBorder: 'rgba(15, 23, 42, 0.09)',
    laneActiveBg: 'rgba(37, 99, 235, 0.075)',
    laneDivider: 'rgba(37, 99, 235, 0.1)',
    floorLine: '#334155',
    floorGlow: 'rgba(37, 99, 235, 0.2)',
    reticleColor: '#2563EB',
    ambientDotColor: '#93C5FD',
    tileFace: '#FFFFFF',
    tileFaceActive: '#EFF6FF',
    tileText: '#0F172A',
    tileTextActive: '#1D4ED8',
    tileBorder: 'rgba(15, 23, 42, 0.12)',
    tileBorderActive: '#2563EB',
    tilePlinth: '#D4CFC3',
    tilePlinthActive: '#1D4ED8',
    tileSheen: 'rgba(255, 255, 255, 0.95)',
    tileKeyPip: 'rgba(15, 23, 42, 0.3)',
    tileKeyPipActive: '#2563EB',
    accent: '#2563EB',
    accentDeep: '#1D4ED8',
    accentText: '#FFFFFF',
    gold: '#F59E0B',
    goldDeep: '#B45309',
    emerald: '#059669',
    coral: '#E11D48',
    uiPanelBg: 'rgba(255, 255, 255, 0.86)',
    uiPanelBorder: 'rgba(15, 23, 42, 0.1)',
    uiSurfaceBg: 'rgba(241, 238, 230, 0.9)',
    uiSurfaceBorder: 'rgba(15, 23, 42, 0.1)',
    uiText: '#0F172A',
    uiMuted: '#64748B',
    promptBg: '#1E293B',
    promptBorder: 'rgba(37, 99, 235, 0.3)',
    promptText: '#FFFFFF',
  },
  neon: {
    id: 'neon',
    isLight: false,
    label: { en: typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__ ? '' : 'Synth Grid', zh: '霓虹竞速' },
    tagline: { en: typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__ ? '' : 'High-voltage retro arcade runway', zh: '高能复古合成器赛道' },
    swatch: ['#0D0820', '#F43F5E', '#22D3EE'],
    skyTop: '#080514',
    skyMid: '#120A29',
    skyBottom: '#1F1042',
    horizonGlow: 'rgba(244, 63, 94, 0.18)',
    runwayBg: 'rgba(16, 10, 36, 0.62)',
    runwayBorder: 'rgba(34, 211, 238, 0.24)',
    laneActiveBg: 'rgba(34, 211, 238, 0.11)',
    laneDivider: 'rgba(244, 63, 94, 0.16)',
    floorLine: '#22D3EE',
    floorGlow: 'rgba(34, 211, 238, 0.42)',
    reticleColor: '#F43F5E',
    ambientDotColor: '#F472B6',
    tileFace: '#F8FAFC',
    tileFaceActive: '#ECFEFF',
    tileText: '#0F172A',
    tileTextActive: '#0E7490',
    tileBorder: 'rgba(34, 211, 238, 0.3)',
    tileBorderActive: '#22D3EE',
    tilePlinth: '#94A3B8',
    tilePlinthActive: '#0891B2',
    tileSheen: 'rgba(255, 255, 255, 0.9)',
    tileKeyPip: 'rgba(15, 23, 42, 0.34)',
    tileKeyPipActive: '#0891B2',
    accent: '#22D3EE',
    accentDeep: '#0891B2',
    accentText: '#08101C',
    gold: '#FBBF24',
    goldDeep: '#D97706',
    emerald: '#34D399',
    coral: '#FB7185',
    uiPanelBg: 'rgba(18, 11, 40, 0.82)',
    uiPanelBorder: 'rgba(34, 211, 238, 0.26)',
    uiSurfaceBg: 'rgba(30, 19, 62, 0.82)',
    uiSurfaceBorder: 'rgba(244, 63, 94, 0.28)',
    uiText: '#F8FAFC',
    uiMuted: '#A5B4FC',
    promptBg: 'rgba(15, 9, 34, 0.94)',
    promptBorder: 'rgba(34, 211, 238, 0.5)',
    promptText: '#FFFFFF',
  },
};

export const WORLD_ORDER: readonly WorldId[] = ['cosmic', 'espresso', 'paper', 'neon'] as const;

export const getArenaTheme = (worldId?: string | null): ArenaTheme => {
  if (worldId && worldId in ARENA_THEMES) {
    return ARENA_THEMES[worldId as WorldId];
  }
  return ARENA_THEMES.cosmic;
};
