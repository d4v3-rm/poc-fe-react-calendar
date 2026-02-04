export const colorModes = ["light", "dark"] as const;
export type ColorMode = (typeof colorModes)[number];

export const visualStyles = ["smart", "bladeRunner"] as const;
export type VisualStyle = (typeof visualStyles)[number];

export const defaultColorMode: ColorMode = "light";
export const defaultVisualStyle: VisualStyle = "smart";

export const isColorMode = (value: unknown): value is ColorMode => {
  return (
    typeof value === "string" &&
    (colorModes as readonly string[]).includes(value)
  );
};

export const isVisualStyle = (value: unknown): value is VisualStyle => {
  return (
    typeof value === "string" &&
    (visualStyles as readonly string[]).includes(value)
  );
};

export const coreColors = {
  primary: "#2f86ff",
  primaryHover: "#5ea6ff",
  primaryActive: "#1f6fe0",
  secondary: "#13b8a6",
  secondaryHover: "#2acbb9",
  secondaryActive: "#0e9d8d",
  success: "#24bf84",
  warning: "#f0a83a",
  danger: "#ea5d67",
  violet: "#8d63f2",
  cyan: "#23b9f2",
  pink: "#ef5bb8",
  indigo: "#5d6bff",
} as const;

export const appointmentColorPalette = {
  blueTeams: coreColors.primary,
  teal: coreColors.secondary,
  green: coreColors.success,
  amber: coreColors.warning,
  red: coreColors.danger,
  violet: coreColors.violet,
  cyan: coreColors.cyan,
  pink: coreColors.pink,
  indigo: coreColors.indigo,
} as const;

export type AppointmentColorKey = keyof typeof appointmentColorPalette;

export const appointmentColorPresets: Array<{
  key: AppointmentColorKey;
  value: string;
}> = [
  { key: "blueTeams", value: appointmentColorPalette.blueTeams },
  { key: "teal", value: appointmentColorPalette.teal },
  { key: "green", value: appointmentColorPalette.green },
  { key: "amber", value: appointmentColorPalette.amber },
  { key: "red", value: appointmentColorPalette.red },
  { key: "violet", value: appointmentColorPalette.violet },
  { key: "cyan", value: appointmentColorPalette.cyan },
  { key: "pink", value: appointmentColorPalette.pink },
  { key: "indigo", value: appointmentColorPalette.indigo },
];

export const defaultAppointmentColor = appointmentColorPalette.blueTeams;

export const globalDesignTokens = {
  radiusSm: "8px",
  radiusMd: "10px",
  radiusLg: "16px",
  transitionFast: "180ms",
  transitionBase: "240ms",
  transitionSlow: "320ms",
  zIndexFloating: "1200",
} as const;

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
  accentBorder: string;
  accentSoft: string;
  accentGlow: string;
  subtleBorder: string;
  subtleBackground: string;
  mutedBackground: string;
  eventSurface: string;
  eventSurfaceHover: string;
  overlayMask: string;
  focusRing: string;
  dangerFocusRing: string;
  warningFocusRing: string;
  controlItemHover: string;
  controlItemActive: string;
  controlItemActiveHover: string;
  titleColor: string;
}

const smartPalettes: Record<ColorMode, ModeThemePalette> = {
  dark: {
    textPrimary: "#dce7fa",
    textSecondary: "#9fb3d1",
    textTertiary: "#7b8faa",
    textOnSolid: "#f6f9ff",
    shellBackground: "#0a1527",
    shellGradientA: "rgba(81,132,255,0.14)",
    shellGradientB: "rgba(24,201,172,0.08)",
    surfaceBackgroundElevated: "#152946",
    surfaceBorder: "#32527a",
    surfaceBackground: "rgba(14,28,46,0.9)",
    surfaceShadow: "0 20px 46px rgba(0,0,0,0.44)",
    elevatedShadow: "0 12px 30px rgba(0,0,0,0.45)",
    accentBorder: "#4d79b8",
    accentSoft: "rgba(93,126,255,0.24)",
    accentGlow: "rgba(111,157,255,0.32)",
    subtleBorder: "#3a5d88",
    subtleBackground: "#1a3152",
    mutedBackground: "#152944",
    eventSurface: "#1d3658",
    eventSurfaceHover: "#26446b",
    overlayMask: "rgba(2,8,16,0.6)",
    focusRing: "rgba(91,141,255,0.34)",
    dangerFocusRing: "rgba(227,91,91,0.3)",
    warningFocusRing: "rgba(240,168,58,0.3)",
    controlItemHover: "#223f66",
    controlItemActive: "#2a4b76",
    controlItemActiveHover: "#315584",
    titleColor: "#e9f1ff",
  },
  light: {
    textPrimary: "#102b4d",
    textSecondary: "#4b6385",
    textTertiary: "#758db0",
    textOnSolid: "#ffffff",
    shellBackground: "#eef5ff",
    shellGradientA: "rgba(64,134,255,0.1)",
    shellGradientB: "rgba(25,190,164,0.06)",
    surfaceBackgroundElevated: "#ffffff",
    surfaceBorder: "#ccdaf0",
    surfaceBackground: "rgba(255,255,255,0.94)",
    surfaceShadow: "0 15px 36px rgba(20,41,72,0.13)",
    elevatedShadow: "0 10px 26px rgba(20,41,72,0.16)",
    accentBorder: "#93b9f6",
    accentSoft: "rgba(79,134,255,0.2)",
    accentGlow: "rgba(87,143,255,0.26)",
    subtleBorder: "#d7e4f7",
    subtleBackground: "#f6faff",
    mutedBackground: "#eef5ff",
    eventSurface: "#edf4ff",
    eventSurfaceHover: "#e0eeff",
    overlayMask: "rgba(7,16,31,0.48)",
    focusRing: "rgba(43,127,255,0.22)",
    dangerFocusRing: "rgba(227,91,91,0.24)",
    warningFocusRing: "rgba(240,168,58,0.24)",
    controlItemHover: "#e7f1ff",
    controlItemActive: "#d7e7ff",
    controlItemActiveHover: "#cae0ff",
    titleColor: "#0f3768",
  },
};

const bladeRunnerPalettes: Record<ColorMode, ModeThemePalette> = {
  dark: {
    textPrimary: "#e6f0ff",
    textSecondary: "#9ec4e9",
    textTertiary: "#7399bf",
    textOnSolid: "#f8fdff",
    shellBackground: "#090611",
    shellGradientA: "rgba(53,125,255,0.16)",
    shellGradientB: "rgba(255,88,196,0.08)",
    surfaceBackgroundElevated: "#15112a",
    surfaceBorder: "#3b2a6e",
    surfaceBackground: "rgba(18,13,38,0.92)",
    surfaceShadow: "0 18px 48px rgba(0,0,0,0.56)",
    elevatedShadow: "0 12px 34px rgba(0,0,0,0.52)",
    accentBorder: "#4a89ff",
    accentSoft: "rgba(74,137,255,0.26)",
    accentGlow: "rgba(54,208,255,0.44)",
    subtleBorder: "#4a3782",
    subtleBackground: "#1f1a3a",
    mutedBackground: "#171331",
    eventSurface: "#1f2142",
    eventSurfaceHover: "#262b55",
    overlayMask: "rgba(4,2,10,0.72)",
    focusRing: "rgba(69,194,255,0.38)",
    dangerFocusRing: "rgba(234,93,103,0.34)",
    warningFocusRing: "rgba(240,168,58,0.32)",
    controlItemHover: "#2a315a",
    controlItemActive: "#303d6f",
    controlItemActiveHover: "#374982",
    titleColor: "#d8ecff",
  },
  light: {
    textPrimary: "#1e1f3f",
    textSecondary: "#5d6493",
    textTertiary: "#7f86b6",
    textOnSolid: "#ffffff",
    shellBackground: "#f4f1ff",
    shellGradientA: "rgba(79,124,255,0.1)",
    shellGradientB: "rgba(255,82,173,0.07)",
    surfaceBackgroundElevated: "#ffffff",
    surfaceBorder: "#cfc8ef",
    surfaceBackground: "rgba(255,255,255,0.94)",
    surfaceShadow: "0 16px 38px rgba(39,30,92,0.16)",
    elevatedShadow: "0 10px 28px rgba(39,30,92,0.18)",
    accentBorder: "#6f86ff",
    accentSoft: "rgba(111,134,255,0.2)",
    accentGlow: "rgba(44,194,255,0.28)",
    subtleBorder: "#ddd7f6",
    subtleBackground: "#faf8ff",
    mutedBackground: "#f2efff",
    eventSurface: "#f4f3ff",
    eventSurfaceHover: "#eceafe",
    overlayMask: "rgba(14,9,33,0.46)",
    focusRing: "rgba(80,149,255,0.28)",
    dangerFocusRing: "rgba(234,93,103,0.24)",
    warningFocusRing: "rgba(240,168,58,0.24)",
    controlItemHover: "#edf0ff",
    controlItemActive: "#e3e8ff",
    controlItemActiveHover: "#d9e0ff",
    titleColor: "#283370",
  },
};

const stylePalettes: Record<
  VisualStyle,
  Record<ColorMode, ModeThemePalette>
> = {
  smart: smartPalettes,
  bladeRunner: bladeRunnerPalettes,
};

const kebabCase = (value: string): string => {
  return value
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/[\s_]+/g, "-")
    .toLowerCase();
};

export const getModeThemePalette = (
  mode: ColorMode,
  visualStyle: VisualStyle = defaultVisualStyle,
): ModeThemePalette => {
  const resolvedStyle = isVisualStyle(visualStyle)
    ? visualStyle
    : defaultVisualStyle;
  const resolvedMode = isColorMode(mode) ? mode : defaultColorMode;

  return stylePalettes[resolvedStyle][resolvedMode];
};

export type ThemeCssVariableName = `--agenda-${string}`;
export type ThemeCssVariables = Record<ThemeCssVariableName, string>;

export const requiredThemeCssVariables = [
  "--agenda-text-primary",
  "--agenda-shell-background",
  "--agenda-shell-gradient-a",
  "--agenda-shell-gradient-b",
  "--agenda-surface-background",
  "--agenda-surface-background-elevated",
  "--agenda-surface-border",
  "--agenda-event-surface",
  "--agenda-muted-background",
  "--agenda-title-color",
  "--agenda-transition-base",
  "--agenda-radius-md",
  "--agenda-radius-lg",
] as const satisfies readonly ThemeCssVariableName[];

export const getThemeCssVariables = (
  mode: ColorMode,
  visualStyle: VisualStyle = defaultVisualStyle,
): ThemeCssVariables => {
  const palette = getModeThemePalette(mode, visualStyle);
  const variables: Record<string, string> = {};

  for (const [key, value] of Object.entries(coreColors)) {
    variables[`--agenda-core-${kebabCase(key)}`] = value;
  }

  for (const [key, value] of Object.entries(globalDesignTokens)) {
    variables[`--agenda-${kebabCase(key)}`] = value;
  }

  for (const [key, value] of Object.entries(palette)) {
    variables[`--agenda-${kebabCase(key)}`] = value;
  }

  return variables as ThemeCssVariables;
};
