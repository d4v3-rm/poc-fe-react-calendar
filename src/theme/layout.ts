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

  return {
    minHeight: "100vh",
    background: `radial-gradient(1100px 540px at 0% 0%, var(--agenda-shell-gradient-a, ${palette.shellGradientA}) 0%, transparent 68%), radial-gradient(900px 460px at 100% 100%, var(--agenda-shell-gradient-b, ${palette.shellGradientB}) 0%, transparent 72%), var(--agenda-shell-background, ${palette.shellBackground})`,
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

  return {
    borderRadius: "var(--agenda-radius-lg, 16px)",
    border: `1px solid var(--agenda-surface-border, ${palette.surfaceBorder})`,
    background: `var(--agenda-surface-background, ${palette.surfaceBackground})`,
    boxShadow: palette.surfaceShadow,
    transition:
      "transform var(--agenda-transition-base, 240ms) ease, box-shadow var(--agenda-transition-base, 240ms) ease",
    animation: "agendaCardEnter 280ms ease-out",
  };
};

export const toolbarCardStyle = (
  mode: ColorMode,
  visualStyle: VisualStyle = defaultVisualStyle,
): CSSProperties => {
  const palette = getLayoutPalette(mode, visualStyle);

  return {
    ...surfaceCardStyle(mode, visualStyle),
    background: `var(--agenda-surface-background-elevated, ${palette.surfaceBackgroundElevated})`,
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

  return {
    height: "auto",
    textAlign: "left",
    justifyContent: "flex-start",
    border: `1px solid var(--agenda-surface-border, ${palette.surfaceBorder})`,
    borderRadius:
      options?.borderRadius ?? "var(--agenda-radius-md, 10px)",
    background: `var(--agenda-event-surface, ${palette.eventSurface})`,
    paddingBlock: options?.paddingBlock ?? 8,
    paddingInline: options?.paddingInline ?? 10,
    transition:
      "transform var(--agenda-transition-fast, 180ms) ease, box-shadow var(--agenda-transition-fast, 180ms) ease, filter var(--agenda-transition-fast, 180ms) ease",
    boxShadow: "none",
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
    color: `var(--agenda-title-color, ${palette.titleColor})`,
    letterSpacing: isBladeRunner ? 0.2 : 0,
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

  return {
    minHeight: 260,
    borderColor: `var(--agenda-surface-border, ${palette.surfaceBorder})`,
    boxShadow: "none",
    background: `var(--agenda-event-surface, ${palette.eventSurface})`,
  };
};

export const monthGridDayCardStyle = (
  mode: ColorMode,
  visualStyle: VisualStyle = defaultVisualStyle,
  isOutsideMonth: boolean,
): CSSProperties => {
  const palette = getLayoutPalette(mode, visualStyle);

  return {
    minHeight: 130,
    borderColor: `var(--agenda-surface-border, ${palette.surfaceBorder})`,
    boxShadow: "none",
    background: isOutsideMonth
      ? `var(--agenda-muted-background, ${palette.mutedBackground})`
      : `var(--agenda-event-surface, ${palette.eventSurface})`,
  };
};

export const yearMonthCardStyle = (
  mode: ColorMode,
  visualStyle: VisualStyle = defaultVisualStyle,
): CSSProperties => {
  const palette = getLayoutPalette(mode, visualStyle);

  return {
    borderColor: `var(--agenda-surface-border, ${palette.surfaceBorder})`,
    borderRadius: "var(--agenda-radius-md, 10px)",
    background: `var(--agenda-event-surface, ${palette.eventSurface})`,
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
    borderRadius: "var(--agenda-radius-md, 10px)",
    border: `1px solid var(--agenda-surface-border, ${palette.surfaceBorder})`,
    background: `var(--agenda-event-surface, ${palette.eventSurface})`,
    boxShadow: "none",
  };
};
