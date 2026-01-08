import type { CSSProperties } from 'react';

export const appShellStyle: CSSProperties = {
  minHeight: '100vh',
  background:
    'radial-gradient(circle at 0% 0%, rgba(54,108,194,0.24), transparent 36%), radial-gradient(circle at 100% 100%, rgba(0,167,142,0.2), transparent 40%), #f4f7fb',
};

export const pageContentStyle: CSSProperties = {
  padding: 16,
  display: 'flex',
  flexDirection: 'column',
  gap: 16,
};

export const surfaceCardStyle: CSSProperties = {
  borderRadius: 16,
  border: '1px solid #d5e0ef',
  background: 'rgba(255,255,255,0.92)',
  boxShadow: '0 16px 38px rgba(17,31,59,0.09)',
};

export const eventDotTagStyle: CSSProperties = {
  width: 10,
  minWidth: 10,
  height: 10,
  padding: 0,
  borderRadius: 999,
  marginInlineEnd: 0,
};

export const softEventButtonStyle: CSSProperties = {
  height: 'auto',
  textAlign: 'left',
  justifyContent: 'flex-start',
  border: '1px solid #e3ebf5',
  borderRadius: 10,
  background: '#f9fbff',
  paddingBlock: 8,
  paddingInline: 10,
};
