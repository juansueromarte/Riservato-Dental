import { useApp } from '../../context/AppContext';
import { Card, CardHeader, Button, ProgressBar, T } from '../ui';
import Header from '../layout/Header';

export default function Progreso() {
  const { state, navigate } = useApp();

  return (
    <>
      <Header actions={<Button variant="ghost">Descargar reporte</Button>} />
      <div style={{ flex: 1, overflowY: 'auto', padding: '22px 26px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 11, marginBottom: 22 }}>
          {[['En progreso','4','cursos activos'],['Módulos completados','23','de 43 totales'],['Horas de formación','18.5','este año'],['Certificados','2','último: mar 2026']].map(([l,v,d],i) => (
            <div key={i} className={`anim-scale-in anim-delay-${i+1}`}
              style={{ background: T.w, border: `.5px solid ${T.s100}`, borderRadius: T.r, padding: 18 }}>
              <div style={{ fontSize: 8.5, letterSpacing: '.16em', textTransform: 'uppercase', color: T.s400, fontWeight: 500, marginBottom: 12 }}>{l}</div>
              <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 26, color: T.k, fontWeight: 300 }}>{v}</div>
              <div style={{ fontSize: 10, color: T.s400, marginTop: 5 }}>{d}</div>
            </div>
          ))}
        </div>

        <div style={{ fontSize: 8.5, letterSpacing: '.2em', textTransform: 'uppercase', color: T.g, fontWeight: 500, marginBottom: 13 }}>Progreso por curso</div>
        {state.courses.map((c, i) => (
          <div
            key={c.id}
            onClick={() => navigate('academia')}
            className={`anim-fade-up anim-delay-${Math.min(i+1,4)}`}
            style={{ background: T.w, border: `.5px solid ${T.s100}`, borderRadius: T.r, padding: '15px 20px', marginBottom: 10, cursor: 'pointer', transition: 'all .22s' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(184,154,94,.4)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = T.s100; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
              <div>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 14, color: T.k, fontWeight: 300 }}>{c.title}</div>
                <div style={{ fontSize: 10, color: T.s400, marginTop: 2 }}>{c.instructor} · {c.dur}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
                <span style={{ fontSize: 8.5, padding: '2px 9px', borderRadius: 20, letterSpacing: '.06em', textTransform: 'uppercase', fontWeight: 500, background: 'rgba(184,154,94,.14)', color: '#7A5818' }}>{c.level}</span>
                <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 20, color: c.progress >= 80 ? '#5C8050' : c.progress > 0 ? T.k : T.s400, fontWeight: 300, minWidth: 44, textAlign: 'right' }}>{c.progress}%</span>
              </div>
            </div>
            <ProgressBar value={c.progress} />
          </div>
        ))}
      </div>
    </>
  );
}
