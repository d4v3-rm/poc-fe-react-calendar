import { App as AntdApp, ConfigProvider } from "antd";
import enUS from "antd/locale/en_US";
import itIT from "antd/locale/it_IT";
import { type PropsWithChildren, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Provider } from "react-redux";
import { store } from "../store";
import { normalizeLocale, setDayjsLocale } from "../../lib/date";
import {
  createAntdTheme,
  type ColorMode,
  type VisualStyle,
} from "../../theme/antdTheme";
import {
  defaultColorMode,
  defaultVisualStyle,
  isColorMode,
  isVisualStyle,
} from "../../theme/colors";
import { applyThemeRuntimeTokens } from "../../theme/bootstrap";
import { AppearanceContext } from "./AppearanceContext";

const antdLocaleMap = {
  en: enUS,
  it: itIT,
} as const;

const COLOR_MODE_STORAGE_KEY = "poc_fe_react_calendar_color_mode";
const VISUAL_STYLE_STORAGE_KEY = "poc_fe_react_calendar_visual_style";

const detectColorMode = (): ColorMode => {
  if (typeof window === "undefined") {
    return defaultColorMode;
  }

  const stored = window.localStorage.getItem(COLOR_MODE_STORAGE_KEY);
  if (isColorMode(stored)) {
    return stored;
  }

  if (
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  ) {
    return "dark";
  }

  return defaultColorMode;
};

const detectVisualStyle = (): VisualStyle => {
  if (typeof window === "undefined") {
    return defaultVisualStyle;
  }

  const stored = window.localStorage.getItem(VISUAL_STYLE_STORAGE_KEY);
  if (isVisualStyle(stored)) {
    return stored;
  }

  return defaultVisualStyle;
};

const LocalizedConfigProvider = ({ children }: PropsWithChildren) => {
  const { i18n } = useTranslation();
  const language = normalizeLocale(i18n.resolvedLanguage ?? i18n.language);
  const [mode, setMode] = useState<ColorMode>(detectColorMode);
  const [visualStyle, setVisualStyle] =
    useState<VisualStyle>(detectVisualStyle);

  useEffect(() => {
    setDayjsLocale(language);
  }, [language]);

  useEffect(() => {
    window.localStorage.setItem(COLOR_MODE_STORAGE_KEY, mode);
  }, [mode]);

  useEffect(() => {
    window.localStorage.setItem(VISUAL_STYLE_STORAGE_KEY, visualStyle);
  }, [visualStyle]);

  useEffect(() => {
    applyThemeRuntimeTokens(mode, visualStyle);
  }, [mode, visualStyle]);

  const appearanceValue = useMemo(
    () => ({ mode, setMode, visualStyle, setVisualStyle }),
    [mode, visualStyle],
  );

  return (
    <AppearanceContext.Provider value={appearanceValue}>
      <ConfigProvider
        locale={antdLocaleMap[language]}
        theme={createAntdTheme(mode, visualStyle)}
      >
        <AntdApp>{children}</AntdApp>
      </ConfigProvider>
    </AppearanceContext.Provider>
  );
};

const RootProviders = ({ children }: PropsWithChildren) => {
  return (
    <Provider store={store}>
      <LocalizedConfigProvider>{children}</LocalizedConfigProvider>
    </Provider>
  );
};

export default RootProviders;
