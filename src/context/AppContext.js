import { createContext, useContext, useReducer, useCallback } from 'react';
import { initialData } from '../data/initialData';

const AppContext = createContext(null);

const initialState = {
  ...initialData,
  route: 'dashboard',
  activeDay: 'mie',
  toast: null,
};

function reducer(state, action) {
  switch (action.type) {

    case 'NAVIGATE':
      return { ...state, route: action.payload };

    case 'SET_DAY':
      return { ...state, activeDay: action.payload };

    case 'ADD_PATIENT': {
      const p = action.payload;
      const ini = p.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
      const newPat = {
        id: state.nextPatientId,
        ini,
        name: p.name,
        proc: p.proc,
        last: 'Hoy',
        bal: 0,
        st: 'new',
        tel: p.tel || '—',
        email: p.email || '—',
        dob: p.dob || '—',
        allergy: p.allergy || 'Sin datos',
        next: 'Pendiente',
      };
      return {
        ...state,
        patients: [...state.patients, newPat],
        nextPatientId: state.nextPatientId + 1,
      };
    }

    case 'ADD_APPOINTMENT': {
      const { day, appointment } = action.payload;
      const dayList = [...(state.agenda[day] || []), appointment]
        .sort((a, b) => a.t.localeCompare(b.t));
      return {
        ...state,
        agenda: { ...state.agenda, [day]: dayList },
      };
    }

    case 'ADD_INGRESO': {
      const facId = `FAC-0${state.nextFacId}`;
      const newIngreso = { id: facId, ...action.payload };
      return {
        ...state,
        ingresos: [newIngreso, ...state.ingresos],
        nextFacId: state.nextFacId + 1,
      };
    }

    case 'SHOW_TOAST':
      return { ...state, toast: action.payload };

    case 'CLEAR_TOAST':
      return { ...state, toast: null };

    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const navigate = useCallback((route) => dispatch({ type: 'NAVIGATE', payload: route }), []);
  const setDay   = useCallback((day)   => dispatch({ type: 'SET_DAY',  payload: day }),   []);

  const addPatient = useCallback((data) => {
    dispatch({ type: 'ADD_PATIENT', payload: data });
    dispatch({ type: 'SHOW_TOAST', payload: `Paciente ${data.name} registrado` });
    setTimeout(() => dispatch({ type: 'CLEAR_TOAST' }), 3400);
  }, []);

  const addAppointment = useCallback((day, appt) => {
    dispatch({ type: 'ADD_APPOINTMENT', payload: { day, appointment: appt } });
    dispatch({ type: 'SHOW_TOAST', payload: `Cita agendada — ${appt.n} · ${appt.t}` });
    setTimeout(() => dispatch({ type: 'CLEAR_TOAST' }), 3400);
  }, []);

  const addIngreso = useCallback((data) => {
    dispatch({ type: 'ADD_INGRESO', payload: data });
    const msg = `Ingreso registrado — ${data.proc} · $${Number(data.monto).toLocaleString()}${data.fiscal ? ' · Fiscal' : ''}`;
    dispatch({ type: 'SHOW_TOAST', payload: msg });
    setTimeout(() => dispatch({ type: 'CLEAR_TOAST' }), 3400);
  }, []);

  const kpis = {
    ingresos: state.ingresos.filter(i => i.st === 'ok').reduce((s, i) => s + i.monto, 0),
    pendiente: state.ingresos.filter(i => i.st === 'warn').reduce((s, i) => s + i.monto, 0),
    ticket: state.ingresos.length
      ? Math.round(state.ingresos.reduce((s, i) => s + i.monto, 0) / state.ingresos.length)
      : 0,
    totalCitas: Object.values(state.agenda).flat().length,
    fiscales: state.ingresos.filter(i => i.fiscal).length,
  };

  return (
    <AppContext.Provider value={{ state, navigate, setDay, addPatient, addAppointment, addIngreso, kpis }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
