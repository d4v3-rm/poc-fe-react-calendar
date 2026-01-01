import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App as AntdApp, ConfigProvider } from 'antd';
import itIT from 'antd/locale/it_IT';
import { Provider } from 'react-redux';
import App from './App';
import { store } from './app/store';
import './lib/date';
import 'antd/dist/reset.css';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <ConfigProvider
        locale={itIT}
        theme={{
          token: {
            colorPrimary: '#2b7fff',
            borderRadius: 10,
            fontFamily: 'Segoe UI Variable, Segoe UI, Helvetica Neue, Arial, sans-serif',
          },
        }}
      >
        <AntdApp>
          <App />
        </AntdApp>
      </ConfigProvider>
    </Provider>
  </StrictMode>,
);
