import { Layout } from 'antd';
import { useAppearance } from './app/providers/AppearanceContext';
import AgendaPage from './features/agenda/components/AgendaPage';
import { appShellStyle } from './theme/layout';

function App() {
  const { mode } = useAppearance();

  return (
    <Layout style={appShellStyle(mode)}>
      <AgendaPage />
    </Layout>
  );
}

export default App;
