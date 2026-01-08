import { Layout } from 'antd';
import AgendaPage from './features/agenda/components/AgendaPage';
import { appShellStyle } from './theme/layout';

function App() {
  return (
    <Layout style={appShellStyle}>
      <AgendaPage />
    </Layout>
  );
}

export default App;
