import "./index.css";

const unidades = [
  {
    numero: "01",
    nombre: "Lenguaje de Marca y Hojas de Estilo",
    stack: "HTML5 · CSS3",
    detalle:
      "Estructuración de contenidos, validación W3C y maquetación visual responsiva.",
  },
  {
    numero: "02",
    nombre: "Lenguaje Interpretado",
    stack: "JavaScript · jQuery",
    detalle:
      "Sintaxis, tipos de datos, sentencias de control e interactividad con el DOM.",
  },
  {
    numero: "03",
    nombre: "Interfaces Web Interactivas",
    stack: "React",
    detalle:
      "Componentes, renderizado y enrutamiento para aplicaciones modernas.",
  },
];

const resultados = [
  "Construye sitios web del lado del cliente aplicando estándares actuales.",
  "Reconoce sintaxis, tipos de datos y sentencias de control con JavaScript.",
  "Diseña páginas estáticas y dinámicas aprovechando un framework moderno.",
];

const publicos = [
  { rol: "Estudiantes", tarea: "Consultar contenidos, entregar actividades y revisar rúbricas." },
  { rol: "Docente", tarea: "Publicar guías, evaluar avances y dar retroalimentación." },
  { rol: "Visitantes", tarea: "Conocer la asignatura y sus resultados de aprendizaje." },
];

function App() {
  return (
    <div className="page">
      {/* Encabezado */}
      <header className="site-header">
        <a className="brand" href="#inicio">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 40 40" width="30" height="30">
              <polygon points="20,4 34,32 6,32" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
              <polygon points="20,16 27,32 13,32" fill="currentColor" />
            </svg>
          </span>
          <span className="brand-text">
            AITEC <em>Diseño&nbsp;Web</em>
          </span>
        </a>
        <nav className="site-nav" aria-label="Navegación principal">
          <a href="#inicio">Inicio</a>
          <a href="#asignatura">Asignatura</a>
          <a href="#unidades">Unidades</a>
          <a href="#docente">Docente</a>
        </nav>
      </header>

      {/* Banner / sección principal */}
      <main>
        <section id="inicio" className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Instituto Superior Universitario Almirante Illingworth</p>
            <h1>
              Diseño Web,
              <br />
              del <em>marcado</em> a la interfaz.
            </h1>
            <p className="hero-lede">
              Guía práctica de la carrera de Desarrollo de Software: del HTML y CSS
              a la interactividad con JavaScript y la construcción de aplicaciones
              con React.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#unidades">Ver la ruta de aprendizaje</a>
              <a className="btn btn-ghost" href="#docente">Sobre el docente</a>
            </div>
          </div>
          <div className="hero-tag" aria-hidden="true">
            <code>&lt;section id="home"&gt;</code>
            <code className="indent">&lt;h1&gt;Bienvenido&lt;/h1&gt;</code>
            <code className="indent">&lt;p&gt;Aprende a construir la web&lt;/p&gt;</code>
            <code>&lt;/section&gt;</code>
          </div>
        </section>

        {/* Sobre la asignatura */}
        <section id="asignatura" className="section">
          <div className="section-head">
            <span className="tag">Sobre la asignatura</span>
            <h2>Una guía pensada para construir, no solo leer</h2>
          </div>
          <div className="cards-row">
            <div className="info-card">
              <h3>Objetivo</h3>
              <p>
                Fortalecer las competencias del estudiante en el desarrollo de
                aplicaciones web del lado del cliente, con estándares y herramientas
                vigentes en la industria.
              </p>
            </div>
            <div className="info-card">
              <h3>Público</h3>
              <ul className="plain-list">
                {publicos.map((p) => (
                  <li key={p.rol}>
                    <strong>{p.rol}:</strong> {p.tarea}
                  </li>
                ))}
              </ul>
            </div>
            <div className="info-card">
              <h3>Resultados de aprendizaje</h3>
              <ul className="plain-list">
                {resultados.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Ruta de aprendizaje — elemento distintivo */}
        <section id="unidades" className="section section-tint">
          <div className="section-head">
            <span className="tag">Ruta de aprendizaje</span>
            <h2>Tres unidades, una sola progresión</h2>
          </div>
          <ol className="path">
            {unidades.map((u, i) => (
              <li className="path-item" key={u.numero}>
                <span className="path-number">{u.numero}</span>
                <div className="path-body">
                  <p className="path-stack">{u.stack}</p>
                  <h3>{u.nombre}</h3>
                  <p>{u.detalle}</p>
                </div>
                {i < unidades.length - 1 && <span className="path-line" aria-hidden="true" />}
              </li>
            ))}
          </ol>
        </section>

        {/* Docente */}
        <section id="docente" className="section docente">
          <div className="docente-card">
            <div className="docente-avatar" aria-hidden="true">ERP</div>
            <div>
              <span className="tag">Docente</span>
              <h2>Mgtr. Ernesto Robles Peñaherrera</h2>
              <p>Carrera de Desarrollo de Software · Semestre B · 120 horas totales</p>
            </div>
          </div>
        </section>
      </main>

      {/* Pie de página */}
      <footer className="site-footer">
        <div className="footer-brand">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 40 40" width="24" height="24">
              <polygon points="20,4 34,32 6,32" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
              <polygon points="20,16 27,32 13,32" fill="currentColor" />
            </svg>
          </span>
          <p>Instituto Superior Universitario Almirante Illingworth</p>
        </div>
        <nav className="footer-nav" aria-label="Navegación de pie de página">
          <a href="#inicio">Inicio</a>
          <a href="#asignatura">Asignatura</a>
          <a href="#unidades">Unidades</a>
          <a href="#docente">Docente</a>
        </nav>
        <p className="footer-note">Guía práctica · Diseño Web · Noviembre 2025</p>
      </footer>
    </div>
  );
}

export default App;
