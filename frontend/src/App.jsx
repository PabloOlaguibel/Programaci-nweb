import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import api from "./services/api";
import hero from "./assets/impacto_1.png";
import classImg from "./assets/impacto_2.png";
import donateImg from "./assets/impacto_3.png";
import dashImg from "./assets/impacto_4.png";
import "./style.css";

const modules = {
  recursos: {
    title: "Recursos educativos",
    icon: "📚",
    path: "/recursos",
    fields: ["titulo", "descripcion", "curso", "tipo", "enlace", "usuario_id", "impacto"],
    sample: {
      titulo: "Guía de Ciencias",
      descripcion: "Material visual para reforzar ciencias naturales",
      curso: "Ciencia",
      tipo: "PDF",
      enlace: "https://example.com/ciencia",
      usuario_id: 3,
      impacto: 5,
    },
  },
  solicitudes: {
    title: "Solicitudes de apoyo",
    icon: "🧭",
    path: "/solicitudes",
    fields: ["estudiante_id", "voluntario_id", "curso", "descripcion", "estado", "urgencia"],
    sample: {
      estudiante_id: 2,
      voluntario_id: 3,
      curso: "Matemática",
      descripcion: "Apoyo con ecuaciones y problemas aplicados",
      estado: "pendiente",
      urgencia: "alta",
    },
  },
  donaciones: {
    title: "Donaciones educativas",
    icon: "🎁",
    path: "/donaciones",
    fields: ["donante", "tipo_material", "descripcion", "estado", "beneficiario_id", "cantidad"],
    sample: {
      donante: "Aliado local",
      tipo_material: "Mochilas",
      descripcion: "Mochilas escolares para estudiantes",
      estado: "registrado",
      beneficiario_id: 2,
      cantidad: 10,
    },
  },
};

function useToast() {
  const [toast, setToast] = useState(null);
  const show = (msg, type = "ok") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2800);
  };
  return { toast, show };
}

function Login({ setUser, show }) {
  const [correo, setCorreo] = useState("admin@yachaylink.pe");
  const [password, setPassword] = useState("Admin12345");
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const r = await api.post("/auth/login", { correo, password });
      localStorage.setItem("token", r.data.token);
      setUser(r.data.user);
      show("Ingreso correcto. Bienvenido a YachayLink PRO.");
    } catch (err) {
      show(err.response?.data?.message || "No se pudo iniciar sesión", "bad");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="loginPage">
      <div className="aurora"></div>
      <div className="floating one">📊 Impacto medible</div>
      <div className="floating two">🔐 Acceso seguro</div>
      <div className="floating three">⚡ CRUD inteligente</div>

      <section className="loginHero">
        <div>
          <span className="eyebrow">Examen Final · Programación Web</span>
          <h1>YachayLink <b>PRO</b></h1>
          <p>
            Una plataforma educativa con impacto social, visual profesional,
            movimientos suaves y enfoque ético para Huancayo.
          </p>
          <div className="heroStats">
            <span>React</span><span>Node.js</span><span>JWT</span><span>MVC</span>
          </div>
        </div>
        <img src={hero} alt="Visual de educación comunitaria" />
      </section>

      <form onSubmit={submit} className="loginCard">
        <h2>Ingresar al sistema</h2>
        <p>Panel administrativo de impacto social</p>
        <label>Correo</label>
        <input value={correo} onChange={(e) => setCorreo(e.target.value)} />
        <label>Contraseña</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button disabled={loading}>{loading ? "Validando..." : "Ingresar"}</button>
        <small>Demo: admin@yachaylink.pe · Admin12345</small>
      </form>
    </div>
  );
}

function Kpi({ label, value, icon, tone }) {
  return (
    <article className={"kpi " + tone}>
      <div className="kpiIcon">{icon}</div>
      <b>{value}</b>
      <span>{label}</span>
      <i></i>
    </article>
  );
}

function ProblemSocial() {
  return (
    <section className="problemSection">
      <article className="problemCard problem">
        <div className="problemIcon">⚠️</div>
        <span className="eyebrow">Problemática Social</span>
        <h3>Brecha educativa en Huancayo</h3>
        <p>
          En Huancayo existen estudiantes que presentan dificultades para acceder a materiales educativos,
          acompañamiento académico y recursos tecnológicos. Esta situación limita sus oportunidades de aprendizaje
          y reduce sus posibilidades de desarrollo.
        </p>
      </article>
      <article className="problemCard solution">
        <div className="problemIcon">💡</div>
        <span className="eyebrow">Solución Propuesta</span>
        <h3>Una plataforma para conectar ayuda real</h3>
        <p>
          YachayLink PRO centraliza recursos educativos, solicitudes de apoyo y donaciones en una sola aplicación web.
          De esta manera, estudiantes, voluntarios y donantes pueden colaborar de forma organizada, segura y transparente.
        </p>
      </article>
    </section>
  );
}

function ImpactBars() {
  const bars = [
    { label: "Recursos educativos disponibles", value: "95%", description: "Materiales organizados para consulta y apoyo académico." },
    { label: "Solicitudes con seguimiento", value: "82%", description: "Casos registrados con trazabilidad por estado." },
    { label: "Donaciones gestionadas", value: "90%", description: "Materiales identificados, asignados y monitoreados." },
    { label: "Participación comunitaria", value: "75%", description: "Integración entre estudiantes, voluntarios y donantes." },
  ];

  return (
    <section className="impactBars">
      <div className="impactBarsHead">
        <span className="eyebrow">Indicadores de valor</span>
        <h3>Impacto generado por la plataforma</h3>
        <p>Estos indicadores representan el aporte esperado de YachayLink PRO en la gestión educativa, social y comunitaria.</p>
      </div>
      <div className="barsList">
        {bars.map((bar) => (
          <article className="barItem" key={bar.label}>
            <div className="barInfo"><strong>{bar.label}</strong><span>{bar.value}</span></div>
            <div className="barTrack"><div className="barFill" style={{ width: bar.value }}></div></div>
            <p>{bar.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Dashboard({ impacto, setView }) {
  const total = (impacto.solicitudes_atendidas || 0) + (impacto.solicitudes_pendientes || 0) + (impacto.solicitudes_proceso || 0) || 1;
  const atendidas = Math.round(((impacto.solicitudes_atendidas || 0) / total) * 100);

  return (
    <div className="dash">
      <section className="heroBanner">
        <div>
          <span className="eyebrow">Panel Ejecutivo</span>
          <h2>Conectando educación, solidaridad y tecnología</h2>
          <p>
            YachayLink PRO conecta estudiantes, voluntarios y donantes para reducir brechas educativas mediante una
            plataforma segura, moderna y orientada al impacto social.
          </p>
          <button onClick={() => setView("recursos")}>Registrar recurso</button>
        </div>
        <img src={dashImg} alt="Dashboard educativo responsive" />
      </section>

      <ProblemSocial />

      <div className="kpiGrid">
        <Kpi label="Estudiantes beneficiados" value={impacto.estudiantes || 0} icon="🎓" tone="blue" />
        <Kpi label="Voluntarios activos" value={impacto.voluntarios || 0} icon="🤝" tone="green" />
        <Kpi label="Recursos compartidos" value={impacto.recursos || 0} icon="📚" tone="purple" />
        <Kpi label="Solicitudes atendidas" value={impacto.solicitudes_atendidas || 0} icon="✅" tone="orange" />
        <Kpi label="Materiales gestionados" value={impacto.materiales || 0} icon="🎁" tone="pink" />
      </div>

      <ImpactBars />

      <div className="insightGrid">
        <article className="glassPanel">
          <h3>Avance de solicitudes</h3>
          <div className="donut" style={{ "--p": `${atendidas}%` }}>
            <strong>{atendidas}%</strong><span>atendido</span>
          </div>
          <div className="legend"><b></b> Atendidas <b className="b2"></b> Pendientes / proceso</div>
        </article>

        <article className="glassPanel wide">
          <h3>Ruta de valor social</h3>
          <div className="timeline">
            <div><b>1</b><span>Estudiante solicita apoyo</span></div>
            <div><b>2</b><span>Voluntario atiende o publica recurso</span></div>
            <div><b>3</b><span>Donación se registra y asigna</span></div>
            <div><b>4</b><span>Indicadores evidencian impacto</span></div>
          </div>
        </article>

        <article className="imagePanel">
          <img src={classImg} alt="Visual educativo" />
          <div>
            <h3>Diseño con propósito</h3>
            <p>La tecnología se orienta al bien común, trazabilidad y acceso educativo.</p>
          </div>
        </article>
      </div>

      <section className="audit">
        <h3>Últimas acciones del sistema</h3>
        {(impacto.auditoria || []).map((a) => (
          <div className="auditRow" key={a.id}>
            <span>{a.accion}</span><b>{a.modulo}</b><small>{a.detalle}</small>
          </div>
        ))}
      </section>
    </div>
  );
}

function ModuleManager({ config, show, refreshImpact }) {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(config.sample);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(false);

  const load = () => api.get(config.path, { params: { q } }).then((r) => setItems(r.data));

  useEffect(() => { load(); }, [config.path]);

  async function save(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post(config.path, form);
      show("Registro guardado correctamente");
      setForm(config.sample);
      await load();
      refreshImpact();
    } catch (err) {
      show(err.response?.data?.message || "No se pudo guardar", "bad");
    } finally {
      setLoading(false);
    }
  }

  async function del(id) {
    try {
      await api.delete(`${config.path}/${id}`);
      show("Registro eliminado");
      load();
      refreshImpact();
    } catch (e) {
      show("No se pudo eliminar", "bad");
    }
  }

  const filtered = useMemo(() => items.filter((it) => JSON.stringify(it).toLowerCase().includes(q.toLowerCase())), [items, q]);

  return (
    <section className="module">
      <div className="moduleHead">
        <div><span className="moduleIcon">{config.icon}</span><h2>{config.title}</h2><p>Gestión visual con CRUD, búsqueda y trazabilidad.</p></div>
        <input className="search" placeholder="Buscar en este módulo..." value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") load(); }} />
      </div>
      <form className="proForm" onSubmit={save}>
        {config.fields.map((f) => (
          <label key={f}>{f}<input value={form[f] ?? ""} onChange={(e) => setForm({ ...form, [f]: e.target.value })} placeholder={f} /></label>
        ))}
        <button disabled={loading}>{loading ? "Guardando..." : "Guardar registro"}</button>
      </form>
      <div className="cardList">
        {filtered.map((it, idx) => (
          <article className="dataCard" key={it.id} style={{ animationDelay: `${idx * 40}ms` }}>
            <div><b>#{it.id} · {it.titulo || it.curso || it.tipo_material || it.donante || it.nombre}</b><p>{it.descripcion || it.correo || "Registro de impacto social"}</p></div>
            <div className="badges">
              {it.estado && <span>{it.estado}</span>}{it.curso && <span>{it.curso}</span>}{it.tipo && <span>{it.tipo}</span>}{it.cantidad && <span>{it.cantidad} und.</span>}
              <button type="button" onClick={() => del(it.id)}>Eliminar</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Architecture() {
  return (
    <section className="architecture">
      <div className="moduleHead"><div><span className="moduleIcon">🏗️</span><h2>Arquitectura MVC y seguridad</h2><p>Más sólido que solo CRUD: capas claras, autenticación, auditoría y reporte ejecutivo.</p></div></div>
      <div className="archGrid">
        {["Frontend: React + Vite", "Backend: Node.js + Express", "Arquitectura: MVC + API REST", "Base de datos: SQLite", "Seguridad: JWT + bcrypt + roles", "Reportes: Dashboard de impacto"].map((x, i) => (
          <div className="archCard" key={x}><b>{i + 1}</b><span>{x}</span></div>
        ))}
      </div>
      <img className="wideImage" src={donateImg} alt="Visual de donación educativa" />
    </section>
  );
}

function DemoScript() {
  return (
    <section className="demoExecutive">
      <div className="demoHero"><div><span className="eyebrow">Impacto Social y Beneficios</span><h2>YachayLink PRO: Tecnología para transformar oportunidades</h2><p>YachayLink PRO es una plataforma web diseñada para reducir las brechas educativas en Huancayo mediante la conexión entre estudiantes, voluntarios y donantes. La solución permite gestionar recursos educativos, solicitudes de apoyo académico y donaciones de manera organizada, segura y transparente.</p></div><div className="demoScore"><strong>MVC</strong><span>Impacto Social</span></div></div>
      <div className="demoGrid">
        <article className="demoCard main"><span className="stepNumber">01</span><h3>Beneficio para estudiantes</h3><p>Los estudiantes pueden acceder a materiales educativos, solicitar apoyo académico y recibir recursos que les permitan mejorar su aprendizaje, fortaleciendo sus oportunidades de crecimiento personal y profesional.</p><div className="demoTags"><span>Educación</span><span>Inclusión</span><span>Oportunidades</span></div></article>
        <article className="demoCard"><span className="stepNumber">02</span><h3>Beneficio para voluntarios</h3><p>Los voluntarios cuentan con un espacio donde pueden compartir conocimientos, brindar asesorías y contribuir activamente al desarrollo educativo de la comunidad.</p></article>
        <article className="demoCard"><span className="stepNumber">03</span><h3>Beneficio para donantes</h3><p>La plataforma permite registrar y monitorear donaciones, garantizando transparencia y seguimiento sobre el uso de los recursos entregados.</p></article>
        <article className="demoCard"><span className="stepNumber">04</span><h3>Gestión y monitoreo</h3><p>Los administradores pueden visualizar indicadores, métricas y reportes que facilitan la toma de decisiones y permiten medir el impacto generado por la plataforma.</p></article>
        <article className="demoCard"><span className="stepNumber">05</span><h3>Seguridad y confiabilidad</h3><p>La aplicación utiliza autenticación JWT, control de roles, protección de contraseñas mediante cifrado y mecanismos de acceso seguro para proteger la información de los usuarios.</p></article>
        <article className="demoCard"><span className="stepNumber">06</span><h3>Impacto en la comunidad</h3><p>YachayLink PRO promueve la colaboración social, fortalece el acceso a la educación y utiliza la tecnología como una herramienta para generar bienestar y desarrollo sostenible.</p></article>
      </div>
      <div className="demoTimeline"><h3>Resultados esperados</h3><div className="timeItem"><b>✓</b><span>Incrementar el acceso a recursos educativos de calidad.</span></div><div className="timeItem"><b>✓</b><span>Facilitar el acompañamiento académico mediante voluntarios.</span></div><div className="timeItem"><b>✓</b><span>Garantizar una gestión transparente de las donaciones.</span></div><div className="timeItem"><b>✓</b><span>Contar con indicadores para medir el impacto social generado.</span></div><div className="timeItem"><b>✓</b><span>Reducir brechas educativas en sectores vulnerables.</span></div></div>
      <div className="closingPitch"><h3>Valor del proyecto</h3><p>YachayLink PRO demuestra cómo la programación web puede generar soluciones con impacto social real. La plataforma integra tecnología, educación y solidaridad en una única herramienta digital, permitiendo que estudiantes, voluntarios y donantes colaboren de manera eficiente para construir una comunidad más inclusiva y con mayores oportunidades de desarrollo.</p></div>
    </section>
  );
}

function App() {
  const [user, setUser] = useState(null);
  const [view, setView] = useState("dashboard");
  const [impacto, setImpacto] = useState({});
  const { toast, show } = useToast();

  const refreshImpact = () => api.get("/reportes/impacto").then((r) => setImpacto(r.data)).catch(() => {});

  useEffect(() => { if (user) refreshImpact(); }, [user]);

  if (!user) {
    return (<><Login setUser={setUser} show={show} />{toast && <div className={"toast " + toast.type}>{toast.msg}</div>}</>);
  }

  const nav = [
    ["dashboard", "Panel", "📊"], ["recursos", "Recursos", "📚"], ["solicitudes", "Solicitudes", "🧭"], ["donaciones", "Donaciones", "🎁"], ["arquitectura", "Arquitectura", "🏗️"], ["demo", "Impacto Social", "🌎"],
  ];

  return (
    <div className="appShell">
      <aside>
        <h1>YachayLink <b>PRO</b></h1><p>Impacto social + Programación Web</p>
        {nav.map((n) => (<button key={n[0]} className={view === n[0] ? "active" : ""} onClick={() => setView(n[0])}><span>{n[2]}</span>{n[1]}</button>))}
        <div className="sideFoot"><b>{user.nombre}</b><small>{user.rol}</small><button onClick={() => { localStorage.clear(); setUser(null); }}>Salir</button></div>
      </aside>
      <main>
        <header className="topbar"><div><span className="eyebrow">Huancayo · Junín</span><h2>{nav.find((n) => n[0] === view)?.[1]}</h2></div><button onClick={refreshImpact}>Actualizar métricas</button></header>
        {view === "dashboard" && <Dashboard impacto={impacto} setView={setView} />}
        {view === "recursos" && <ModuleManager config={modules.recursos} show={show} refreshImpact={refreshImpact} />}
        {view === "solicitudes" && <ModuleManager config={modules.solicitudes} show={show} refreshImpact={refreshImpact} />}
        {view === "donaciones" && <ModuleManager config={modules.donaciones} show={show} refreshImpact={refreshImpact} />}
        {view === "arquitectura" && <Architecture />}
        {view === "demo" && <DemoScript />}
      </main>
      {toast && <div className={"toast " + toast.type}>{toast.msg}</div>}
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);