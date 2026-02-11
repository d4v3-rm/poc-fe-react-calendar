import { theme, type ThemeConfig } from "antd";
import {
  coreColors,
  globalDesignTokens,
  getModeThemePalette,
  type ColorMode,
  type VisualStyle,
} from "./colors";

export type { ColorMode, VisualStyle } from "./colors";

export const createAntdTheme = (
  mode: ColorMode,
  visualStyle: VisualStyle,
): ThemeConfig => {
  const isDark = mode === "dark";
  const palette = getModeThemePalette(mode, visualStyle);
  const isBladeRunner = visualStyle === "bladeRunner";
  const colorPrimary = isBladeRunner ? coreColors.indigo : coreColors.primary;
  const colorPrimaryHover = isBladeRunner ? "#7c8aff" : coreColors.primaryHover;
  const colorPrimaryActive = isBladeRunner
    ? "#4e5de8"
    : coreColors.primaryActive;
  const colorInfo = isBladeRunner ? coreColors.cyan : coreColors.cyan;
  const colorLink = isBladeRunner ? coreColors.pink : coreColors.secondary;
  const colorLinkHover = isBladeRunner ? "#ff84cc" : coreColors.secondaryHover;
  const colorLinkActive = isBladeRunner
    ? "#cf499f"
    : coreColors.secondaryActive;
  const radiusSm = Number.parseInt(globalDesignTokens.radiusSm, 10);
  const radiusMd = Number.parseInt(globalDesignTokens.radiusMd, 10);
  const radiusLg = Number.parseInt(globalDesignTokens.radiusLg, 10);
  const transitionBase = globalDesignTokens.transitionBase;

  return {
    algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
    token: {
      colorPrimary,
      colorPrimaryHover,
      colorPrimaryActive,
      colorInfo,
      colorLink,
      colorLinkHover,
      colorLinkActive,
      borderRadius: radiusMd,
      borderRadiusLG: radiusLg,
      borderRadiusSM: radiusSm,
      colorSuccess: coreColors.success,
      colorWarning: coreColors.warning,
      colorError: coreColors.danger,
      colorText: palette.textPrimary,
      colorTextSecondary: palette.textSecondary,
      colorTextTertiary: palette.textTertiary,
      colorTextHeading: palette.titleColor,
      colorTextDescription: palette.textSecondary,
      colorTextLabel: palette.textSecondary,
      colorTextLightSolid: palette.textOnSolid,
      colorBgBase: palette.shellBackground,
      colorBgLayout: "transparent",
      colorBgContainer: palette.surfaceBackgroundElevated,
      colorBgElevated: palette.surfaceBackgroundElevated,
      colorBgSpotlight: palette.subtleBackground,
      colorBgMask: palette.overlayMask,
      colorFillAlter: palette.mutedBackground,
      colorFillContent: palette.subtleBackground,
      colorFillContentHover: palette.controlItemHover,
      colorBorder: palette.accentBorder,
      colorBorderSecondary: palette.subtleBorder,
      colorSplit: palette.subtleBorder,
      controlItemBgHover: palette.controlItemHover,
      controlItemBgActive: palette.controlItemActive,
      controlItemBgActiveHover: palette.controlItemActiveHover,
      controlOutline: palette.focusRing,
      boxShadow: palette.elevatedShadow,
      boxShadowSecondary: palette.surfaceShadow,
      motionDurationMid: transitionBase,
      motionEaseOutCirc: "cubic-bezier(0.08,0.82,0.17,1)",
      motionEaseInOutCirc: "cubic-bezier(0.78,0.14,0.15,0.86)",
      fontFamily:
        "Segoe UI Variable, Segoe UI, Helvetica Neue, Arial, sans-serif",
    },
    components: {
      Layout: {
        headerBg: palette.surfaceBackgroundElevated,
        bodyBg: "transparent",
        footerBg: "transparent",
        siderBg: palette.surfaceBackgroundElevated,
        triggerBg: palette.subtleBackground,
        triggerColor: palette.textPrimary,
        lightSiderBg: palette.surfaceBackgroundElevated,
        lightTriggerBg: palette.subtleBackground,
        lightTriggerColor: palette.textPrimary,
      },
      Card: {
        headerBg: "transparent",
        actionsBg: palette.mutedBackground,
        extraColor: palette.textSecondary,
        borderRadiusLG: radiusLg,
      },
      Button: {
        borderRadius: radiusMd,
        primaryColor: palette.textOnSolid,
        defaultBg: palette.eventSurface,
        defaultColor: palette.textPrimary,
        defaultBorderColor: palette.accentBorder,
        defaultHoverBg: palette.eventSurfaceHover,
        defaultHoverColor: palette.titleColor,
        defaultHoverBorderColor: colorPrimary,
        defaultActiveBg: palette.controlItemActive,
        defaultActiveColor: palette.titleColor,
        defaultActiveBorderColor: colorPrimaryActive,
        textHoverBg: palette.controlItemHover,
        linkHoverBg: "transparent",
        defaultShadow: "none",
        primaryShadow: isBladeRunner
          ? `0 0 14px ${palette.accentGlow}`
          : "none",
        dangerShadow: "none",
      },
      Segmented: {
        borderRadius: 10,
        trackBg: palette.mutedBackground,
        itemColor: palette.textSecondary,
        itemHoverColor: palette.textPrimary,
        itemHoverBg: palette.controlItemHover,
        itemActiveBg: palette.controlItemActive,
        itemSelectedBg: palette.accentSoft,
        itemSelectedColor: palette.titleColor,
      },
      Modal: {
        titleColor: palette.titleColor,
        headerBg: palette.surfaceBackgroundElevated,
        contentBg: palette.surfaceBackgroundElevated,
        footerBg: palette.surfaceBackgroundElevated,
      },
      Input: {
        addonBg: palette.mutedBackground,
        hoverBorderColor: colorPrimary,
        activeBorderColor: colorPrimary,
        hoverBg: palette.surfaceBackgroundElevated,
        activeBg: palette.surfaceBackgroundElevated,
        activeShadow: `0 0 0 3px ${palette.focusRing}`,
        errorActiveShadow: `0 0 0 3px ${palette.dangerFocusRing}`,
        warningActiveShadow: `0 0 0 3px ${palette.warningFocusRing}`,
      },
      Select: {
        selectorBg: palette.surfaceBackgroundElevated,
        clearBg: palette.surfaceBackgroundElevated,
        optionActiveBg: palette.controlItemHover,
        optionSelectedBg: palette.controlItemActive,
        optionSelectedColor: palette.titleColor,
        hoverBorderColor: colorPrimary,
        activeBorderColor: colorPrimary,
        activeOutlineColor: palette.focusRing,
        multipleItemBg: palette.mutedBackground,
        multipleItemBorderColor: palette.subtleBorder,
      },
      DatePicker: {
        hoverBorderColor: colorPrimary,
        activeBorderColor: colorPrimary,
        activeShadow: `0 0 0 3px ${palette.focusRing}`,
        cellHoverBg: palette.controlItemHover,
        cellActiveWithRangeBg: palette.controlItemActive,
        cellHoverWithRangeBg: palette.controlItemActiveHover,
        cellBgDisabled: palette.mutedBackground,
        cellRangeBorderColor: colorPrimary,
      },
      Collapse: {
        headerBg: palette.mutedBackground,
        contentBg: palette.surfaceBackgroundElevated,
        borderlessContentBg: palette.surfaceBackgroundElevated,
      },
      Form: {
        labelColor: palette.textSecondary,
        labelRequiredMarkColor: coreColors.danger,
      },
      List: {
        headerBg: "transparent",
        footerBg: "transparent",
      },
      Tag: {
        defaultBg: palette.accentSoft,
        defaultColor: palette.textPrimary,
        solidTextColor: palette.textOnSolid,
      },
      Switch: {
        handleBg: palette.surfaceBackgroundElevated,
      },
      Typography: {
        titleMarginTop: 0,
        titleMarginBottom: 0,
      },
    },
  };
};
