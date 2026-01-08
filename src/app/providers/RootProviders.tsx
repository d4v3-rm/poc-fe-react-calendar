import { App as AntdApp, ConfigProvider } from 'antd';
import enUS from 'antd/locale/en_US';
import itIT from 'antd/locale/it_IT';
import { type PropsWithChildren, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Provider } from 'react-redux';
import { store } from '../store';
import { normalizeLocale, setDayjsLocale } from '../../lib/date';
import { antdTheme } from '../../theme/antdTheme';

const antdLocaleMap = {
  en: enUS,
  it: itIT,
} as const;

const LocalizedConfigProvider = ({ children }: PropsWithChildren) => {
  const { i18n } = useTranslation();
  const language = normalizeLocale(i18n.resolvedLanguage ?? i18n.language);

  useEffect(() => {
    setDayjsLocale(language);
  }, [language]);

  return (
    <ConfigProvider locale={antdLocaleMap[language]} theme={antdTheme}>
      <AntdApp>{children}</AntdApp>
    </ConfigProvider>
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
