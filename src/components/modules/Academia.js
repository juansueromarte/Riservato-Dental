import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Card, CardHeader, Button, ProgressBar, SectionLabel, T } from '../ui';
import Header from '../layout/Header';

const LEVEL_STYLE = {
  'Avanzado':   { bg: 'rgba(138,74,68,.1)',   color: '#6A2A24' },
  'Intermedio': { bg: 'rgba(184,154,94,.14)', color: '#7A5818' },
  'Básico':     { bg: 'rgba(80,120,68,.1)',   color: '#3A6030' },
};

function LevelPill({ level }) {
  const s = LEVEL_STYLE[level] || LEVEL_STYLE['Básico'];
  return (
    <span style={{ fontSize: 8.5, padding: '2px 9px', borderRadius: 20, letterSpacing: '.06em', textTransform: 'uppercase', fontWeight: 500, background: s.bg, color: s.color }}>
      {level}
    </span>
  );
}

function CourseCard({ course, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: T.w,
        border: `.5px solid ${hov ? 'rgba(184,154,94,.5)' : T.s100}`,
        borderRadius: T.r, overflow: 'hidden', cursor: 'pointer',
        transform: hov ? 'translateY(-3px)' : 'translateY(0)',
        transition: 'all .25s cubic-bezier(.34,1.56,.64,1)',
      }}
    >
      <div style={{ height: 110, background: course.color, position: 'relative', display: 'flex', alignItems: 'flex-end', padding: 14 }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(0,0,0,.5),transparent)' }} />
        <div style={{ position: 'absolute', top: 12, right: 12 }}><LevelPill level={course.level} /></div>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ fontSize: 9, letterSpacing: '.1em', textTransform: 'uppercase', color: 'rgba(212,184,122,.8)', marginBottom: 2 }}>{course.instructor}</div>
          <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 10, color: 'rgba(255,255,255,.7)' }}>{course.students} estudiantes</div>
        </div>
      </div>
      <div style={{ padding: '13px 15px' }}>
        <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 14.5, color: T.k, lineHeight: 1.3, marginBottom: 5 }}>{course.title}</div>
        <div style={{ fontSize: 9.5, color: T.s400, marginBottom: 10 }}>{course.sub} · {course.dur}</div>
        <ProgressBar value={course.progress} />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9.5, color: T.s400, marginTop: 4 }}>
          <span>{course.progress}% completado</span>
          <span>{course.progress === 0 ? 'Sin iniciar' : course.progress === 100 ? 'Completado' : 'En progreso'}</span>
        </div>
      </div>
      <div style={{ padding: '11px 15px', borderTop: `.5px solid ${T.s100}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <LevelPill level={course.level} />
        <button
          style={{
            padding: '5px 14px', border: `.5px solid ${T.g}`, borderRadius: T.rs, fontSize: 10.5,
            background: hov ? T.g : 'transparent', color: hov ? T.w : T.g,
            cursor: 'pointer', fontFamily: "'DM Sans',sans-serif", fontWeight: 500,
            transition: 'all .2s',
          }}
        >
          {course.progress > 0 ? 'Continuar' : 'Entrar'}
        </button>
      </div>
    </div>
  );
}

export default function Academia() {
  const { state } = useApp();
  const [selectedCourse, setSelectedCourse] = useState(null);

  if (selectedCourse) {
    const c = state.courses.find(x => x.id === selectedCourse) || state.courses[0];
    return (
      <>
        <Header actions={
          <>
            <Button variant="ghost" onClick={() => setSelectedCourse(null)}>← Volver</Button>
            <LevelPill level={c.level} />
          </>
        } />
        <div style={{ flex: 1, overflowY: 'auto', padding: '22px 26px' }}>
          <div style={{ background: c.color, borderRadius: T.r, padding: '26px 28px', marginBottom: 16, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg,rgba(184,154,94,.08),transparent)' }} />
            <div style={{ position: 'relative' }}>
              <div style={{ fontSize: 8.5, letterSpacing: '.18em', textTransform: 'uppercase', color: T.g, marginBottom: 8, fontWeight: 500 }}>Curso seleccionado</div>
              <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 22, color: T.w, fontWeight: 300, lineHeight: 1.3, marginBottom: 5 }}>{c.title}</div>
              <div style={{ fontSize: 11, color: T.s400, marginBottom: 16 }}>{c.instructor} · {c.students} estudiantes · {c.dur}</div>
              <ProgressBar value={c.progress} />
              <div style={{ fontSize: 9.5, color: T.s400, marginTop: 5 }}>{c.progress}% completado</div>
            </div>
          </div>
          <Card>
            <CardHeader title="Módulos del curso" action="+ Agregar módulo" />
            {['Diagnóstico y evaluación','Planificación del tratamiento','Técnica clínica principal','Biomateriales y recursos','Manejo de complicaciones','Casos clínicos comentados','Evaluación y certificación'].map((mod, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 18px', borderBottom: `.5px solid ${T.s50}`, cursor: 'pointer', transition: 'background .15s' }}
                onMouseEnter={e => e.currentTarget.style.background = T.s50}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                <div style={{ width: 14, height: 14, borderRadius: '50%', border: `.5px solid ${i < Math.floor(c.progress / 14) ? 'rgba(90,120,70,.3)' : T.s200}`, background: i < Math.floor(c.progress / 14) ? 'rgba(90,120,70,.12)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  {i < Math.floor(c.progress / 14) && <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#5C8050' }} />}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 8, letterSpacing: '.12em', textTransform: 'uppercase', color: T.g, marginBottom: 2 }}>Módulo {String(i + 1).padStart(2, '0')}</div>
                  <div style={{ fontSize: 12.5, color: T.k, fontWeight: 500 }}>{mod}</div>
                </div>
                <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 9.5, color: T.s400 }}>{(i + 1) * 45} min</span>
              </div>
            ))}
          </Card>
        </div>
      </>
    );
  }

  return (
    <>
      <Header actions={
        <>
          <Button variant="ghost">Filtrar</Button>
          <Button variant="gold">+ Crear curso</Button>
        </>
      } />
      <div style={{ flex: 1, overflowY: 'auto', padding: '22px 26px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 11, marginBottom: 22 }}>
          {[
            ['Cursos activos', state.courses.length, '+2 este mes'],
            ['Estudiantes', state.courses.reduce((s,c) => s+c.students, 0), '+14 nuevos'],
            ['Completación', '78%', '+5% vs anterior'],
            ['Certificados', '96', 'emitidos este año'],
          ].map(([l,v,d], i) => (
            <div key={i} className={`anim-scale-in anim-delay-${i+1}`}
              style={{ background: T.w, border: `.5px solid ${T.s100}`, borderRadius: T.r, padding: 18 }}>
              <div style={{ fontSize: 8.5, letterSpacing: '.16em', textTransform: 'uppercase', color: T.s400, fontWeight: 500, marginBottom: 12 }}>{l}</div>
              <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 26, color: T.k, fontWeight: 300 }}>{v}</div>
              <div style={{ fontSize: 10, color: '#5C8050', marginTop: 5 }}>↑ {d}</div>
            </div>
          ))}
        </div>

        <SectionLabel>Todos los cursos</SectionLabel>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14 }}>
          {state.courses.map((c, i) => (
            <div key={c.id} className={`anim-scale-in anim-delay-${Math.min(i+1,4)}`}>
              <CourseCard course={c} onClick={() => setSelectedCourse(c.id)} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
