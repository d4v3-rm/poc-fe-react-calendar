import { Layout } from "antd";
import { useAppearance } from "./app/providers/AppearanceContext";
import AgendaPage from "./features/agenda/components/AgendaPage";
import { appShellStyle } from "./theme/layout";

function App() {
  const { mode, visualStyle } = useAppearance();

  return (
    <Layout style={appShellStyle(mode, visualStyle)}>
      <AgendaPage />
    </Layout>
  );
}

export default App;
