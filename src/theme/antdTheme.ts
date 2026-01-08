import type { ThemeConfig } from 'antd';

export const antdTheme: ThemeConfig = {
  token: {
    colorPrimary: '#2b7fff',
    borderRadius: 10,
    colorText: '#163150',
    colorBgLayout: 'transparent',
    fontFamily: 'Segoe UI Variable, Segoe UI, Helvetica Neue, Arial, sans-serif',
  },
  components: {
    Card: {
      headerBg: 'transparent',
      borderRadiusLG: 16,
    },
    Button: {
      borderRadius: 10,
    },
    Segmented: {
      borderRadius: 10,
    },
  },
};
