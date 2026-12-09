import { AppProvider, useApp } from './context/AppContext';
import Sidebar from './components/layout/Sidebar';
import { Toast, T } from './components/ui';
import Dashboard  from './components/modules/Dashboard';
import Pacientes  from './components/modules/Pacientes';
import Agenda     from './components/modules/Agenda';
import Finanzas   from './components/modules/Finanzas';
import Academia   from './components/modules/Academia';
import Progreso   from './components/modules/Progreso';

const ROUTES = {
  dashboard: Dashboard,
  pacientes: Pacientes,
  agenda:    Agenda,
  finanzas:  Finanzas,
  academia:  Academia,
  progreso:  Progreso,
};

function Shell() {
  const { state } = useApp();
  const View = ROUTES[state.route] || Dashboard;

  return (
    <div style={{
      display: 'flex',
      height: '100vh',
      background: T.k,
      fontFamily: "'DM Sans', sans-serif",
    }}>
      <Sidebar />
      <main style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        background: T.s50,
      }}>
        <View />
      </main>
      <Toast message={state.toast} />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}
