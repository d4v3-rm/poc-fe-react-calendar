import type { CSSProperties } from 'react';
import type { ColorMode } from './antdTheme';
import { getModeThemePalette, type ModeThemePalette } from './colors';

export const getLayoutPalette = (mode: ColorMode): ModeThemePalette => {
  return getModeThemePalette(mode);
};

export const appShellStyle = (mode: ColorMode): CSSProperties => {
  const palette = getLayoutPalette(mode);

  return {
    minHeight: '100vh',
    background: `radial-gradient(circle at 0% 0%, ${palette.shellGradientA}, transparent 36%), radial-gradient(circle at 100% 100%, ${palette.shellGradientB}, transparent 40%), ${palette.shellBackground}`,
  };
};

export const pageContentStyle: CSSProperties = {
  padding: 16,
  display: 'flex',
  flexDirection: 'column',
  gap: 16,
};

export const surfaceCardStyle = (mode: ColorMode): CSSProperties => {
  const palette = getLayoutPalette(mode);

  return {
    borderRadius: 16,
    border: `1px solid ${palette.surfaceBorder}`,
    background: palette.surfaceBackground,
    boxShadow: palette.surfaceShadow,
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
  options?: SoftEventButtonOptions,
): CSSProperties => {
  const palette = getLayoutPalette(mode);

  return {
    height: 'auto',
    textAlign: 'left',
    justifyContent: 'flex-start',
    border: `1px solid ${palette.subtleBorder}`,
    borderRadius: options?.borderRadius ?? 10,
    background: palette.subtleBackground,
    paddingBlock: options?.paddingBlock ?? 8,
    paddingInline: options?.paddingInline ?? 10,
  };
};

export const toolbarTitleStyle = (mode: ColorMode): CSSProperties => {
  const palette = getLayoutPalette(mode);

  return {
    margin: 0,
    color: palette.titleColor,
  };
};

export const datePickerStyle: CSSProperties = {
  width: '100%',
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
  textTransform: 'uppercase',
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
  width: '100%',
};

export const compactMutedTextStyle: CSSProperties = {
  fontSize: 12,
};

export const paragraphNoMarginStyle: CSSProperties = {
  marginBottom: 0,
};

export const weekDayCardStyle = (mode: ColorMode): CSSProperties => {
  const palette = getLayoutPalette(mode);

  return {
    minHeight: 260,
    borderColor: palette.subtleBorder,
    boxShadow: 'none',
    background: palette.subtleBackground,
  };
};

export const monthGridDayCardStyle = (mode: ColorMode, isOutsideMonth: boolean): CSSProperties => {
  const palette = getLayoutPalette(mode);

  return {
    minHeight: 130,
    borderColor: palette.subtleBorder,
    boxShadow: 'none',
    background: isOutsideMonth ? palette.mutedBackground : palette.subtleBackground,
  };
};

export const yearMonthCardStyle = (mode: ColorMode): CSSProperties => {
  const palette = getLayoutPalette(mode);

  return {
    borderColor: palette.subtleBorder,
    borderRadius: 12,
    background: palette.subtleBackground,
  };
};

export const preferencesModalBodyStyle: CSSProperties = {
  paddingTop: 10,
};

export const preferencesSectionCardStyle = (mode: ColorMode): CSSProperties => {
  const palette = getLayoutPalette(mode);

  return {
    borderRadius: 12,
    border: `1px solid ${palette.subtleBorder}`,
    background: palette.mutedBackground,
    boxShadow: 'none',
  };
};
