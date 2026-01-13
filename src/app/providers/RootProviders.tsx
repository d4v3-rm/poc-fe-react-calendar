import { App as AntdApp, ConfigProvider } from 'antd';
import enUS from 'antd/locale/en_US';
import itIT from 'antd/locale/it_IT';
import { type PropsWithChildren, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Provider } from 'react-redux';
import { store } from '../store';
import { normalizeLocale, setDayjsLocale } from '../../lib/date';
import { createAntdTheme, type ColorMode } from '../../theme/antdTheme';
import { AppearanceContext } from './AppearanceContext';

const antdLocaleMap = {
  en: enUS,
  it: itIT,
} as const;

const COLOR_MODE_STORAGE_KEY = 'poc_fe_react_calendar_color_mode';

const detectColorMode = (): ColorMode => {
  if (typeof window === 'undefined') {
    return 'light';
  }

  const stored = window.localStorage.getItem(COLOR_MODE_STORAGE_KEY);
  if (stored === 'light' || stored === 'dark') {
    return stored;
  }

  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }

  return 'light';
};

const LocalizedConfigProvider = ({ children }: PropsWithChildren) => {
  const { i18n } = useTranslation();
  const language = normalizeLocale(i18n.resolvedLanguage ?? i18n.language);
  const [mode, setMode] = useState<ColorMode>(detectColorMode);

  useEffect(() => {
    setDayjsLocale(language);
  }, [language]);

  useEffect(() => {
    window.localStorage.setItem(COLOR_MODE_STORAGE_KEY, mode);
  }, [mode]);

  const appearanceValue = useMemo(() => ({ mode, setMode }), [mode]);

  return (
    <AppearanceContext.Provider value={appearanceValue}>
      <ConfigProvider locale={antdLocaleMap[language]} theme={createAntdTheme(mode)}>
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
