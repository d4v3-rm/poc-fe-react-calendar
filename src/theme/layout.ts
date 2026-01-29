import type { CSSProperties } from "react";
import type { ColorMode, VisualStyle } from "./antdTheme";
import {
  defaultVisualStyle,
  getModeThemePalette,
  type ModeThemePalette,
} from "./colors";

export const getLayoutPalette = (
  mode: ColorMode,
  visualStyle: VisualStyle = defaultVisualStyle,
): ModeThemePalette => {
  return getModeThemePalette(mode, visualStyle);
};

export const appShellStyle = (
  mode: ColorMode,
  visualStyle: VisualStyle = defaultVisualStyle,
): CSSProperties => {
  const palette = getLayoutPalette(mode, visualStyle);
  const isBladeRunner = visualStyle === "bladeRunner";

  return {
    minHeight: "100vh",
    background: `radial-gradient(circle at 0% 0%, ${palette.shellGradientA}, transparent 36%), radial-gradient(circle at 100% 100%, ${palette.shellGradientB}, transparent 40%), radial-gradient(circle at 82% 8%, ${palette.shellGradientC}, transparent 28%), ${palette.shellBackground}`,
    animation: isBladeRunner
      ? "agendaGradientShift 16s ease-in-out infinite alternate"
      : undefined,
  };
};

export const pageContentStyle: CSSProperties = {
  padding: 16,
  display: "flex",
  flexDirection: "column",
  gap: 16,
};

export const surfaceCardStyle = (
  mode: ColorMode,
  visualStyle: VisualStyle = defaultVisualStyle,
): CSSProperties => {
  const palette = getLayoutPalette(mode, visualStyle);
  const isBladeRunner = visualStyle === "bladeRunner";

  return {
    borderRadius: 16,
    border: `1px solid ${palette.accentBorder}`,
    background: `linear-gradient(145deg, ${palette.surfaceTintA} 0%, ${palette.surfaceTintB} 32%, ${palette.surfaceBackground} 100%)`,
    boxShadow: palette.surfaceShadow,
    transition: "transform 240ms ease, box-shadow 240ms ease",
    animation: isBladeRunner
      ? "agendaCardEnter 420ms ease-out, agendaNeonPulse 5.6s ease-in-out infinite"
      : "agendaCardEnter 320ms ease-out",
  };
};

export const toolbarCardStyle = (
  mode: ColorMode,
  visualStyle: VisualStyle = defaultVisualStyle,
): CSSProperties => {
  const palette = getLayoutPalette(mode, visualStyle);
  const isBladeRunner = visualStyle === "bladeRunner";

  return {
    ...surfaceCardStyle(mode, visualStyle),
    background: `linear-gradient(140deg, ${palette.surfaceTintA} 0%, ${palette.accentSoft} 45%, ${palette.surfaceBackground} 100%)`,
    animation: isBladeRunner
      ? "agendaCardEnter 420ms ease-out, agendaNeonPulse 4.2s ease-in-out infinite"
      : "agendaCardEnter 320ms ease-out",
  };
};

export const eventDotTagStyle: CSSProperties = {
  width: 10,
  minWidth: 10,
  height: 10,
  padding: 0,
  borderRadius: 999,
  marginInlineEnd: 0,
};

interface SoftEventButtonOptions {
  borderRadius?: number;
  paddingBlock?: number;
  paddingInline?: number;
}

export const softEventButtonStyle = (
  mode: ColorMode,
  visualStyle: VisualStyle = defaultVisualStyle,
  options?: SoftEventButtonOptions,
): CSSProperties => {
  const palette = getLayoutPalette(mode, visualStyle);
  const isBladeRunner = visualStyle === "bladeRunner";

  return {
    height: "auto",
    textAlign: "left",
    justifyContent: "flex-start",
    border: `1px solid ${palette.accentBorder}`,
    borderRadius: options?.borderRadius ?? 10,
    background: palette.eventSurface,
    paddingBlock: options?.paddingBlock ?? 8,
    paddingInline: options?.paddingInline ?? 10,
    transition:
      "transform 180ms ease, box-shadow 180ms ease, filter 180ms ease",
    boxShadow: isBladeRunner ? `0 0 0 1px ${palette.accentGlow}` : "none",
  };
};

export const toolbarTitleStyle = (
  mode: ColorMode,
  visualStyle: VisualStyle = defaultVisualStyle,
): CSSProperties => {
  const palette = getLayoutPalette(mode, visualStyle);
  const isBladeRunner = visualStyle === "bladeRunner";

  return {
    margin: 0,
    color: palette.titleColor,
    letterSpacing: isBladeRunner ? 0.6 : 0,
    textShadow: isBladeRunner ? `0 0 10px ${palette.accentGlow}` : "none",
    animation: isBladeRunner
      ? "agendaTitleFlicker 6.8s linear infinite"
      : undefined,
  };
};

export const datePickerStyle: CSSProperties = {
  width: "100%",
};

export const toolbarSearchInputStyle: CSSProperties = {
  width: 240,
};

export const toolbarFilterSelectStyle: CSSProperties = {
  minWidth: 170,
};

export const compactListItemStyle: CSSProperties = {
  paddingBlock: 8,
};

export const dayLabelStyle: CSSProperties = {
  textTransform: "uppercase",
  fontSize: 11,
};

export const noMarginHeadingStyle: CSSProperties = {
  margin: 0,
};

export const sectionTopSpacingStyle: CSSProperties = {
  marginTop: 8,
};

export const emptyWideSpacingStyle: CSSProperties = {
  marginBlock: 20,
};

export const emptyCompactSpacingStyle: CSSProperties = {
  marginBlock: 8,
};

export const contentFullWidthStyle: CSSProperties = {
  width: "100%",
};

export const compactMutedTextStyle: CSSProperties = {
  fontSize: 12,
};

export const paragraphNoMarginStyle: CSSProperties = {
  marginBottom: 0,
};

export const weekDayCardStyle = (
  mode: ColorMode,
  visualStyle: VisualStyle = defaultVisualStyle,
): CSSProperties => {
  const palette = getLayoutPalette(mode, visualStyle);
  const isBladeRunner = visualStyle === "bladeRunner";

  return {
    minHeight: 260,
    borderColor: palette.accentBorder,
    boxShadow: "none",
    background: `linear-gradient(160deg, ${palette.eventSurface} 0%, ${palette.subtleBackground} 100%)`,
    animation: isBladeRunner
      ? "agendaNeonPulse 7.2s ease-in-out infinite"
      : undefined,
  };
};

export const monthGridDayCardStyle = (
  mode: ColorMode,
  visualStyle: VisualStyle = defaultVisualStyle,
  isOutsideMonth: boolean,
): CSSProperties => {
  const palette = getLayoutPalette(mode, visualStyle);
  const isBladeRunner = visualStyle === "bladeRunner";

  return {
    minHeight: 130,
    borderColor: palette.accentBorder,
    boxShadow: "none",
    background: isOutsideMonth
      ? palette.mutedBackground
      : `linear-gradient(160deg, ${palette.eventSurface} 0%, ${palette.subtleBackground} 100%)`,
    animation:
      isBladeRunner && !isOutsideMonth
        ? "agendaNeonPulse 8s ease-in-out infinite"
        : undefined,
  };
};

export const yearMonthCardStyle = (
  mode: ColorMode,
  visualStyle: VisualStyle = defaultVisualStyle,
): CSSProperties => {
  const palette = getLayoutPalette(mode, visualStyle);
  const isBladeRunner = visualStyle === "bladeRunner";

  return {
    borderColor: palette.accentBorder,
    borderRadius: 12,
    background: `linear-gradient(160deg, ${palette.eventSurface} 0%, ${palette.subtleBackground} 100%)`,
    animation: isBladeRunner
      ? "agendaNeonPulse 6.4s ease-in-out infinite"
      : undefined,
  };
};

export const preferencesModalBodyStyle: CSSProperties = {
  paddingTop: 10,
};

export const preferencesSectionCardStyle = (
  mode: ColorMode,
  visualStyle: VisualStyle = defaultVisualStyle,
): CSSProperties => {
  const palette = getLayoutPalette(mode, visualStyle);

  return {
    borderRadius: 12,
    border: `1px solid ${palette.accentBorder}`,
    background: `linear-gradient(160deg, ${palette.eventSurface} 0%, ${palette.mutedBackground} 100%)`,
    boxShadow: "none",
  };
};
