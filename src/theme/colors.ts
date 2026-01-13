export type ColorMode = 'light' | 'dark';

export const coreColors = {
  primary: '#3f82ff',
  primaryHover: '#5b96ff',
  primaryActive: '#2e6ee6',
  success: '#1ab89a',
  warning: '#e6a326',
  danger: '#e35b5b',
  violet: '#8d63f2',
} as const;

export const appointmentColorPalette = {
  blueTeams: coreColors.primary,
  green: coreColors.success,
  amber: coreColors.warning,
  red: coreColors.danger,
  violet: coreColors.violet,
} as const;

export type AppointmentColorKey = keyof typeof appointmentColorPalette;

export const appointmentColorPresets: Array<{ key: AppointmentColorKey; value: string }> = [
  { key: 'blueTeams', value: appointmentColorPalette.blueTeams },
  { key: 'green', value: appointmentColorPalette.green },
  { key: 'amber', value: appointmentColorPalette.amber },
  { key: 'red', value: appointmentColorPalette.red },
  { key: 'violet', value: appointmentColorPalette.violet },
];

export const defaultAppointmentColor = appointmentColorPalette.blueTeams;

export interface ModeThemePalette {
  textPrimary: string;
  textSecondary: string;
  textTertiary: string;
  textOnSolid: string;
  shellBackground: string;
  shellGradientA: string;
  shellGradientB: string;
  surfaceBackgroundElevated: string;
  surfaceBorder: string;
  surfaceBackground: string;
  surfaceShadow: string;
  elevatedShadow: string;
  subtleBorder: string;
  subtleBackground: string;
  mutedBackground: string;
  overlayMask: string;
  focusRing: string;
  dangerFocusRing: string;
  warningFocusRing: string;
  controlItemHover: string;
  controlItemActive: string;
  controlItemActiveHover: string;
  titleColor: string;
}

const modePalettes: Record<ColorMode, ModeThemePalette> = {
  dark: {
    textPrimary: '#dce7fa',
    textSecondary: '#9fb3d1',
    textTertiary: '#7b8faa',
    textOnSolid: '#f6f9ff',
    shellBackground: '#0b1524',
    shellGradientA: 'rgba(91,141,255,0.22)',
    shellGradientB: 'rgba(44,197,167,0.16)',
    surfaceBackgroundElevated: '#162a44',
    surfaceBorder: '#2c4363',
    surfaceBackground: 'rgba(16,29,47,0.92)',
    surfaceShadow: '0 18px 44px rgba(0,0,0,0.42)',
    elevatedShadow: '0 12px 30px rgba(0,0,0,0.45)',
    subtleBorder: '#365274',
    subtleBackground: '#1a2f4b',
    mutedBackground: '#14263f',
    overlayMask: 'rgba(2,8,16,0.6)',
    focusRing: 'rgba(91,141,255,0.34)',
    dangerFocusRing: 'rgba(227,91,91,0.3)',
    warningFocusRing: 'rgba(230,163,38,0.3)',
    controlItemHover: '#213958',
    controlItemActive: '#264369',
    controlItemActiveHover: '#2d4d77',
    titleColor: '#e9f1ff',
  },
  light: {
    textPrimary: '#13253f',
    textSecondary: '#526784',
    textTertiary: '#7f93ad',
    textOnSolid: '#ffffff',
    shellBackground: '#edf3fb',
    shellGradientA: 'rgba(58,117,219,0.25)',
    shellGradientB: 'rgba(16,169,144,0.2)',
    surfaceBackgroundElevated: '#ffffff',
    surfaceBorder: '#d4dfef',
    surfaceBackground: 'rgba(255,255,255,0.94)',
    surfaceShadow: '0 14px 34px rgba(20,41,72,0.12)',
    elevatedShadow: '0 10px 26px rgba(20,41,72,0.16)',
    subtleBorder: '#e1e9f5',
    subtleBackground: '#f8fbff',
    mutedBackground: '#f2f6fc',
    overlayMask: 'rgba(7,16,31,0.48)',
    focusRing: 'rgba(43,127,255,0.22)',
    dangerFocusRing: 'rgba(227,91,91,0.24)',
    warningFocusRing: 'rgba(230,163,38,0.24)',
    controlItemHover: '#e9f1ff',
    controlItemActive: '#dce9ff',
    controlItemActiveHover: '#d0e3ff',
    titleColor: '#112e57',
  },
};

export const getModeThemePalette = (mode: ColorMode): ModeThemePalette => {
  return modePalettes[mode];
};
