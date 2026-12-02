import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  CalendarDays,
  MapPin,
  HeartHandshake,
  MessageSquareWarning,
  Newspaper,
  X,
  LockKeyhole,
  ShieldCheck,
  ChevronRight,
  Syringe,
  HeartPulse,
  Paintbrush,
  Users,
  MapPinned,
  LogIn,
  Send,
  CheckCircle2,
  Store,
  Search,
  Tag,
  Clock,
} from 'lucide-react';

type ModalKind = 'join' | 'report' | 'login' | 'news' | null;
type Role = 'Administrador general' | 'Responsable territorial';

const activities = [
  {
    category: 'COMUNIDAD',
    title: 'Jornada comunitaria en el barrio',
    place: 'Rafael Castillo',
    date: '07 DIC',
    image:
      'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=900&q=85',
  },
  {
    category: 'SALUD',
    title: 'Operativo de salud y prevención',
    place: 'González Catán',
    date: '12 DIC',
    image:
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=85',
  },
  {
    category: 'CULTURA',
    title: 'Mural colectivo y encuentro cultural',
    place: 'San Justo',
    date: '18 DIC',
    image:
      'https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=900&q=85',
  },
];

const news = [
  {
    icon: Syringe,
    tag: 'SALUD',
    title: 'Operativos de vacunación',
    text: 'Información sobre jornadas, fechas, horarios y lugares.',
  },
  {
    icon: HeartPulse,
    tag: 'SALUD',
    title: 'Operativos de salud',
    text: 'Jornadas de atención y prevención en los barrios.',
  },
  {
    icon: Paintbrush,
    tag: 'CULTURA',
    title: 'Murales y cultura',
    text: 'Intervenciones culturales y construcción colectiva.',
  },
  {
    icon: Users,
    tag: 'TERRITORIO',
    title: 'Actividades comunitarias',
    text: 'Encuentros, talleres y actividades abiertas.',
  },
  {
    icon: Newspaper,
    tag: 'NOVEDADES',
    title: 'Notas e información',
    text: 'Novedades y noticias de interés territorial.',
  },
];

const businessCategories = [
  'Todos',
  'Verdulería',
  'Almacén',
  'Kiosco',
  'Supermercado',
  'Carnicería',
  'Granja',
  'Panadería',
  'Farmacia',
  'Otros',
];

const neighborhoodBusinesses = [
  {
    name: 'Verdulería La Esquina',
    category: 'Verdulería',
    area: 'Rafael Castillo',
    address: 'Dirección pendiente de confirmar · Rafael Castillo',
    hours: 'Lun. a sáb. · 8:00 a 20:00',
  },
  {
    name: 'Almacén Don José',
    category: 'Almacén',
    area: 'San Justo',
    address: 'Dirección pendiente de confirmar · San Justo',
    hours: 'Todos los días · 8:00 a 21:00',
  },
  {
    name: 'Kiosco 24 Horas',
    category: 'Kiosco',
    area: 'González Catán',
    address: 'Dirección pendiente de confirmar · González Catán',
    hours: 'Todos los días · 24 horas',
  },
  {
    name: 'Carnicería El Resero',
    category: 'Carnicería',
    area: 'Isidro Casanova',
    address: 'Dirección pendiente de confirmar · Isidro Casanova',
    hours: 'Lun. a sáb. · 8:00 a 13:00 y 16:30 a 20:00',
  },
  {
    name: 'Granja La Familia',
    category: 'Granja',
    area: 'Rafael Castillo',
    address: 'Dirección pendiente de confirmar · Rafael Castillo',
    hours: 'Lun. a sáb. · 8:30 a 19:30',
  },
  {
    name: 'Panadería del Barrio',
    category: 'Panadería',
    area: 'Villa Luzuriaga',
    address: 'Dirección pendiente de confirmar · Villa Luzuriaga',
    hours: 'Todos los días · 7:00 a 20:00',
  },
  {
    name: 'Supermercado Central',
    category: 'Supermercado',
    area: 'Gregorio de Laferrere',
    address: 'Dirección pendiente de confirmar · Gregorio de Laferrere',
    hours: 'Todos los días · 8:00 a 22:00',
  },
  {
    name: 'Farmacia del Centro',
    category: 'Farmacia',
    area: 'Ramos Mejía',
    address: 'Dirección pendiente de confirmar · Ramos Mejía',
    hours: 'Lun. a sáb. · 8:00 a 20:00',
  },
];

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`brand ${compact ? 'brand-compact' : ''}`}>
      <img src="/estrella-federal.png" alt="Estrella Federal" />
      <div>
        <strong>PM</strong>
        <span>LA MATANZA</span>
      </div>
    </div>
  );
}

function Modal({ kind, close }: { kind: ModalKind; close: () => void }) {
  const [role, setRole] = useState<Role>('Administrador general');
  const [sent, setSent] = useState(false);
  const [demoEntered, setDemoEntered] = useState(false);

  if (!kind) return null;
  if (kind === 'login' && demoEntered) {
    return <DemoDashboard role={role} onExit={() => { setDemoEntered(false); close(); }} />;
  }

  const title =
    kind === 'join'
      ? 'Sumate a colaborar'
      : kind === 'report'
      ? 'Necesito ayuda / comunicarme'
      : kind === 'login'
      ? 'Ingreso a la plataforma'
      : 'Información y novedades';

  return (
    <div className="modal-backdrop" onMouseDown={close}>
      <section className="modal" onMouseDown={(e) => e.stopPropagation()}>
        <button
          className="icon-button modal-close"
          onClick={close}
          aria-label="Cerrar"
        >
          <X />
        </button>

        <div className="eyebrow">PM · LA MATANZA</div>
        <h2>{title}</h2>

        {sent ? (
          <div className="success-state">
            <CheckCircle2 size={42} />
            <h3>¡Gracias!</h3>
            <p>
              Esta es una demostración visual. La información todavía no se
              envía a una base de datos.
            </p>
            <button className="button button-primary" onClick={close}>
              Cerrar
            </button>
          </div>
        ) : kind === 'login' ? (
          <>
            <p className="muted">Elegí tu perfil para continuar.</p>

            <div className="role-options">
              {(
                ['Administrador general', 'Responsable territorial'] as Role[]
              ).map((r, i) => (
                <button
                  key={r}
                  className={`role-option ${role === r ? 'selected' : ''}`}
                  onClick={() => setRole(r)}
                >
                  {i === 0 ? <ShieldCheck /> : <MapPinned />}
                  <span>
                    <b>{r}</b>
                    <small>
                      {i === 0
                        ? 'Administración integral de la plataforma'
                        : 'Solicitudes y actividades asignadas'}
                    </small>
                  </span>
                  <ChevronRight />
                </button>
              ))}
            </div>

            <div className="demo-login-note">
              <ShieldCheck size={19} />
              <div>
                <b>Modo demostración</b>
                <span>Entrá sin usuario ni contraseña para recorrer las pantallas de ejemplo.</span>
              </div>
            </div>
            <button className="button button-primary full" onClick={() => setDemoEntered(true)}>
              <LogIn size={17} />
              Ingresar como {role}
            </button>
            <p className="form-note">
              Los datos son ficticios. Esta prueba no envía información ni modifica registros reales.
            </p>
          </>
        ) : kind === 'news' ? (
          <div className="modal-news-list">
            {news.map((n) => (
              <div className="news-row" key={n.title}>
                <n.icon />
                <div>
                  <b>{n.title}</b>
                  <p>{n.text}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            <p className="muted">
              {kind === 'join'
                ? 'Dejanos tus datos para conocer tu interés y coordinar cómo podés colaborar.'
                : 'Completá tus datos y contanos qué está pasando. El equipo de administración recibirá tu mensaje para orientarte y, si corresponde, derivarlo al responsable territorial.'}
            </p>

            <div className="form-grid">
              {kind === 'join' ? (
                <>
                  <label>
                    Nombre
                    <input required placeholder="Tu nombre" autoComplete="given-name" />
                  </label>
                  <label>
                    Apellido
                    <input required placeholder="Tu apellido" autoComplete="family-name" />
                  </label>
                  <label>
                    Teléfono
                    <input required type="tel" placeholder="Tu número de teléfono" autoComplete="tel" />
                  </label>
                  <label>
                    Localidad
                    <select required defaultValue="">
                      <option value="" disabled>Seleccionar localidad</option>
                      <option>20 de Junio</option>
                      <option>Aldo Bonzi</option>
                      <option>Ciudad Evita</option>
                      <option>González Catán</option>
                      <option>Gregorio de Laferrere</option>
                      <option>Isidro Casanova</option>
                      <option>La Tablada</option>
                      <option>Lomas del Mirador</option>
                      <option>Rafael Castillo</option>
                      <option>Ramos Mejía</option>
                      <option>San Justo</option>
                      <option>Tapiales</option>
                      <option>Villa Madero</option>
                      <option>Villa Luzuriaga</option>
                      <option>Virrey del Pino</option>
                      <option>Otra</option>
                    </select>
                  </label>
                </>
              ) : (
                <>
                  <label>Nombre<input required placeholder="Tu nombre" autoComplete="given-name" /></label>
                  <label>Apellido<input required placeholder="Tu apellido" autoComplete="family-name" /></label>
                  <label>Teléfono<input required type="tel" placeholder="Tu número de teléfono" autoComplete="tel" /></label>
                  <label>Email <span className="optional-label">(opcional)</span><input type="email" placeholder="nombre@correo.com" autoComplete="email" /></label>
                  <label>DNI <span className="optional-label">(opcional)</span><input inputMode="numeric" placeholder="Tu DNI" /></label>
                  <label>
                    Localidad
                    <select defaultValue="" required>
                      <option value="" disabled>Seleccionar localidad</option>
                      <option>20 de Junio</option><option>Aldo Bonzi</option><option>Ciudad Evita</option><option>González Catán</option><option>Gregorio de Laferrere</option><option>Isidro Casanova</option><option>La Tablada</option><option>Lomas del Mirador</option><option>Rafael Castillo</option><option>Ramos Mejía</option><option>San Justo</option><option>Tapiales</option><option>Villa Madero</option><option>Villa Luzuriaga</option><option>Virrey del Pino</option><option>Otra</option>
                    </select>
                  </label>
                  <label className="wide">Dirección<input required placeholder="Calle, altura, barrio o referencia" autoComplete="street-address" /></label>
                </>
              )}

              {kind === 'report' && (
                <>
                  <label className="wide">
                    ¿Con qué necesitás ayuda?
                    <select required defaultValue="Problemática en mi barrio">
                      <option>Problemática en mi barrio</option>
                      <option>Necesito orientación o acompañamiento</option>
                      <option>Quiero comunicarme con el equipo territorial</option>
                      <option>Quiero acercar una propuesta para mi barrio</option>
                      <option>Otra consulta</option>
                    </select>
                  </label>
                  <label className="wide">
                    Contanos qué sucede
                    <textarea required rows={5} placeholder="Describí el problema o contanos cómo podemos ayudarte..." />
                  </label>
                </>
              )}}

              {kind === 'join' && (
                <label className="wide">
                  ¿Cómo te gustaría participar?
                  <select>
                    <option>Actividades comunitarias</option>
                    <option>Cultura y comunicación</option>
                    <option>Salud y solidaridad</option>
                    <option>Propuestas territoriales</option>
                    <option>Quiero conocer más</option>
                  </select>
                </label>
              )}
            </div>

            <label className="consent">
              <input type="checkbox" />
              Acepto que utilicen estos datos para responder esta solicitud.
            </label>

            <button
              className="button button-primary full"
              onClick={() => setSent(true)}
            >
              <Send size={17} />
              Enviar solicitud
            </button>

            <p className="form-note">
              Prototipo: no cargues datos personales reales hasta conectar y
              asegurar el sistema.
            </p>
          </>
        )}
      </section>
    </div>
  );
}


function DemoDashboard({ role, onExit }: { role: Role; onExit: () => void }) {
  const admin = role === 'Administrador general';
  const adminMenu = ['Panel general', 'Problemáticas', 'Colaboradores', 'Publicaciones y fotos', 'Actividades'];
  const responsibleMenu = ['Mi territorio', 'Problemáticas asignadas', 'Colaboradores', 'Publicaciones'];
  const menu = admin ? adminMenu : responsibleMenu;
  const [active, setActive] = useState(menu[0]);
  const [selected, setSelected] = useState('Agua acumulada y zanja obstruida');
  const [assigned, setAssigned] = useState(false);
  const [status, setStatus] = useState('Pendiente');
  const [notice, setNotice] = useState('');
  const [postTitle, setPostTitle] = useState('Jornada comunitaria en el barrio');
  const [postText, setPostText] = useState('Encuentro vecinal y actividades para toda la familia.');
  const [postImage, setPostImage] = useState('Foto de actividad comunitaria');
  const cases = [
    { title: 'Agua acumulada y zanja obstruida', person: 'María López', phone: '11 4567-2381', area: 'Rafael Castillo', circuit: 'Circuito  sj 3', type: 'Problemática barrial', date: '02/12/2026', description: 'Se acumula agua frente a varias viviendas y la zanja está tapada. Los vecinos solicitan que se pueda gestionar una limpieza.', status: 'Pendiente' },
    { title: 'Luminaria sin funcionar', person: 'Jorge Fernández', phone: '11 6123-9087', area: 'González Catán', circuit: 'Circuito  sj 5', type: 'Infraestructura', date: '02/12/2026', description: 'La luminaria de la esquina está apagada hace varios días. Es una zona muy transitada por vecinos.', status: 'Derivada' },
    { title: 'Solicitud de orientación social', person: 'Carolina Pérez', phone: '11 3982-1140', area: 'San Justo', circuit: 'Circuito sj 1', type: 'Pedido de ayuda', date: '01/12/2026', description: 'Solicita orientación para acceder a recursos y acompañamiento para su familia.', status: 'En seguimiento' },
  ];
  const collaborators = [
    { name: 'Lucía Ramírez', phone: '11 4432-1098', area: 'Rafael Castillo', interest: 'Actividades comunitarias', date: '02/12/2026' },
    { name: 'Pablo Gómez', phone: '11 5211-7760', area: 'González Catán', interest: 'Comunicación y cultura', date: '01/12/2026' },
    { name: 'Sofía Benítez', phone: '11 6022-3410', area: 'San Justo', interest: 'Salud y solidaridad', date: '30/11/2026' },
  ];
  const visibleCases = admin ? cases : cases.filter((c) => c.area === 'Rafael Castillo' || c.area === 'González Catán');
  const currentCase = visibleCases.find((c) => c.title === selected) || visibleCases[0];

  const heading = active === 'Panel general' ? 'Resumen de gestión' : active;
  return (
    <div className="management-app">
      <header className="management-topbar">
        <div className="management-brand"><img src="/estrella-federal.png" alt="" /><div><b>PM · LA MATANZA</b><small>GESTIÓN TERRITORIAL</small></div></div>
        <div className="management-account"><span className="management-avatar">{admin ? 'AG' : 'RT'}</span><div><b>{role}</b><small>{admin ? 'Acceso general' : 'Territorio asignado'}</small></div><button onClick={onExit}>Salir</button></div>
      </header>
      <div className="management-layout">
        <aside className="management-sidebar">
          <span className="management-menu-label">MENÚ</span>
          {menu.map((item) => <button key={item} className={active === item ? 'active' : ''} onClick={() => { setActive(item); setNotice(''); }}><span>{item === 'Panel general' || item === 'Mi territorio' ? '▦' : item.toLowerCase().includes('problem') ? '!' : item.toLowerCase().includes('colaborador') ? '♧' : item.toLowerCase().includes('public') || item.toLowerCase().includes('foto') ? '▧' : '＋'}</span>{item}<ChevronRight size={15}/></button>)}
          <div className="management-demo-tag">MODO DEMOSTRACIÓN <small>Información ficticia para presentación</small></div>
        </aside>
        <main className="management-content">
          <div className="management-breadcrumb">PM / {admin ? 'Administración general' : 'Responsable territorial'} / {heading}</div>
          <div className="management-heading"><div><span className="eyebrow">{admin ? 'CENTRO DE GESTIÓN' : 'MI TERRITORIO'}</span><h1>{heading}</h1><p>{admin ? 'Recibí, organizá y derivá las solicitudes de los vecinos.' : 'Consultá lo que te derivaron y acompañá a los vecinos de tu zona.'}</p></div><span className="management-date">02 DIC 2026</span></div>
          {notice && <div className="management-notice"><CheckCircle2 size={17}/>{notice}</div>}

          {(active === 'Panel general' || active === 'Mi territorio') && <>
            <div className="management-stats">
              <article><span>PROBLEMÁTICAS</span><b>{admin ? '24' : '8'}</b><small>Solicitudes recibidas</small></article>
              <article><span>COLABORADORES</span><b>{admin ? '37' : '12'}</b><small>Personas registradas</small></article>
              <article><span>EN SEGUIMIENTO</span><b>{admin ? '9' : '4'}</b><small>Casos en gestión</small></article>
              <article><span>PUBLICACIONES</span><b>{admin ? '16' : '5'}</b><small>En el sitio web</small></article>
            </div>
            <div className="management-columns">
              <section className="management-card"><div className="management-card-head"><div><b>Últimas problemáticas</b><small>Solicitudes vecinales recientes</small></div><button onClick={() => setActive(admin ? 'Problemáticas' : 'Problemáticas asignadas')}>Ver todas →</button></div>
                {visibleCases.slice(0,3).map(c => <button className="management-list-row" key={c.title} onClick={() => {setSelected(c.title);setActive(admin ? 'Problemáticas' : 'Problemáticas asignadas');}}><span className="management-list-icon">!</span><span><b>{c.title}</b><small>{c.person} · {c.area}</small></span><em>{c.status}</em></button>)}
              </section>
              <section className="management-card"><div className="management-card-head"><div><b>Nuevos colaboradores</b><small>Personas que quieren sumarse</small></div><button onClick={() => setActive('Colaboradores')}>Ver todas →</button></div>
                {collaborators.slice(0,3).map(c => <div className="management-list-row" key={c.name}><span className="management-list-icon people">＋</span><span><b>{c.name}</b><small>{c.area} · {c.interest}</small></span><em>Nuevo</em></div>)}
              </section>
            </div>
            <section className="management-card"><div className="management-card-head"><div><b>Cómo funciona la derivación</b><small>Flujo de atención territorial</small></div></div><div className="management-flow"><span>1. El vecino envía su solicitud</span><i>→</i><span>2. Administración la revisa</span><i>→</i><span>3. Se deriva al responsable</span><i>→</i><span>4. El responsable hace seguimiento</span></div></section>
          </>}

          {(active === 'Problemáticas' || active === 'Problemáticas asignadas') && <div className="management-workspace"><section className="management-card management-inbox"><div className="management-card-head"><div><b>{admin ? 'Bandeja de entrada' : 'Solicitudes que me derivaron'}</b><small>{admin ? 'Todas las solicitudes recibidas desde el sitio' : 'Casos asignados a tu territorio'}</small></div><span className="management-count">{visibleCases.length} casos</span></div>{visibleCases.map(c => <button key={c.title} className={'management-case-row ' + (selected === c.title ? 'active' : '')} onClick={() => setSelected(c.title)}><b>{c.title}</b><small>{c.person} · {c.area}</small><span>{c.type} · {c.date}</span></button>)}</section>
            <section className="management-card management-detail"><div className="management-card-head"><div><b>Ficha de solicitud</b><small>Detalle de la persona y su pedido</small></div><span className="management-status">{currentCase.status}</span></div><span className="management-field-label">PERSONA QUE REALIZÓ LA SOLICITUD</span><h2>{currentCase.person}</h2><div className="management-detail-grid"><div><small>Teléfono</small><b>{currentCase.phone}</b></div><div><small>Localidad</small><b>{currentCase.area}</b></div><div><small>Circuito / zona</small><b>{currentCase.circuit}</b></div><div><small>Fecha</small><b>{currentCase.date}</b></div><div><small>Tipo</small><b>{currentCase.type}</b></div></div><div className="management-description"><b>Descripción del problema</b><p>{currentCase.description}</p></div><div className="management-attachment">▧ <span>Adjuntos de ejemplo: fotografía del lugar (si la persona la envió)</span></div>
              {admin ? <><label className="management-label">Derivar a responsable territorial<select defaultValue="Responsable de Rafael Castillo"><option>Responsable de Rafael Castillo</option><option>Responsable de González Catán</option><option>Responsable de San Justo</option></select></label><label className="management-label">Estado de la solicitud<select value={status} onChange={e=>setStatus(e.target.value)}><option>Pendiente</option><option>Derivada</option><option>En seguimiento</option><option>Resuelta</option></select></label><button className="button button-primary full" onClick={()=>{setAssigned(true);setNotice('Solicitud derivada al responsable territorial (simulación).');}}>Derivar solicitud al responsable</button>{assigned && <small className="management-hint">Derivación simulada: el responsable verá este caso en su bandeja de prueba.</small>}</> : <><label className="management-label">Actualizar estado<select value={status} onChange={e=>setStatus(e.target.value)}><option>Derivada</option><option>En seguimiento</option><option>Esperando respuesta</option><option>Resuelta</option></select></label><label className="management-label">Nota de seguimiento<textarea placeholder="Anotá qué gestión realizaste..." /></label><button className="button button-primary full" onClick={()=>setNotice('Actualización registrada en esta demostración.')}>Guardar seguimiento</button></>}
            </section></div>}

          {active === 'Colaboradores' && <section className="management-card"><div className="management-card-head"><div><b>{admin ? 'Personas que quieren colaborar' : 'Colaboradores de mi zona'}</b><small>{admin ? 'Solicitudes recibidas desde el formulario público' : 'Personas derivadas a tu territorio'}</small></div><span className="management-count">{collaborators.length} personas</span></div>{collaborators.filter(c=>admin || c.area !== 'San Justo').map(c=><div className="management-person-row" key={c.name}><span className="management-person-avatar">{c.name.split(' ').map(x=>x[0]).join('').slice(0,2)}</span><div><b>{c.name}</b><small>{c.area} · {c.interest}</small><small>{c.phone} · Recibido {c.date}</small></div>{admin && <select defaultValue="Responsable de zona"><option>Responsable de zona</option><option>Responsable de Rafael Castillo</option><option>Responsable de González Catán</option><option>Responsable de San Justo</option></select>}<span className="management-status">Nuevo</span></div>)}</section>}

          {(active === 'Publicaciones y fotos' || active === 'Publicaciones') && <div className="management-workspace"><section className="management-card"><div className="management-card-head"><div><b>Publicaciones del sitio</b><small>{admin ? 'Administrá los contenidos que ve la comunidad' : 'Editá las publicaciones habilitadas para tu territorio'}</small></div><button className="management-add" onClick={()=>setNotice('Se abrió una nueva publicación de ejemplo.')}>＋ Nueva publicación</button></div>{['Jornada comunitaria en el barrio','Operativo de salud y prevención','Mural colectivo y encuentro cultural'].map((p,i)=><div className="management-post-row" key={p}><div className={'management-post-thumb thumb-'+i}>FOTO</div><div><b>{p}</b><small>{['Rafael Castillo','González Catán','San Justo'][i]} · Publicada</small></div><button onClick={()=>{setPostTitle(p);setPostText('Descripción de ejemplo para editar esta publicación.');setPostImage('Fotografía actual de la publicación');setNotice('Publicación seleccionada para editar.');}}>Editar</button></div>)}</section><section className="management-card management-detail"><div className="management-card-head"><div><b>Editar publicación</b><small>Vista previa del editor de contenido</small></div></div><label className="management-label">Título<input value={postTitle} onChange={e=>setPostTitle(e.target.value)}/></label><label className="management-label">Descripción<textarea value={postText} onChange={e=>setPostText(e.target.value)}/></label><label className="management-label">Fotografía<input value={postImage} onChange={e=>setPostImage(e.target.value)}/></label><div className="management-image-preview">▧ {postImage || 'Vista previa de la fotografía'}</div><button className="button button-primary full" onClick={()=>setNotice('Cambios de publicación guardados solo en esta demostración.')}>Guardar cambios</button><small className="management-hint">En la versión final se podrá cargar una imagen desde el teléfono o la computadora.</small></section></div>}

          {active === 'Actividades' && <section className="management-card"><div className="management-card-head"><div><b>Actividades territoriales</b><small>Crear y actualizar actividades que se publican en la web</small></div><button className="management-add" onClick={()=>setNotice('Formulario de nueva actividad (demostración).')}>＋ Nueva actividad</button></div><p className="management-empty">Desde aquí se podrán crear actividades, agregar fecha, localidad, descripción y fotografías.</p></section>}
        </main>
      </div>
    </div>
  );
}

function MapPreview() {
  const [active, setActive] = useState('Rafael Castillo');

  const places = [
    'Rafael Castillo',
    'González Catán',
    'San Justo',
    'Isidro Casanova',
  ];

  return (
    <div className="map-card">
      <div className="map-art">
        <div className="map-grid" />

        <svg
          className="district-shape"
          viewBox="0 0 520 330"
          aria-label="Mapa esquemático ilustrativo de La Matanza"
        >
          <path d="M110 28 L210 15 L278 48 L350 30 L410 83 L450 148 L420 211 L360 242 L320 298 L230 286 L178 310 L110 260 L70 195 L35 130 Z" />
          <path d="M110 28 L180 110 L70 195 M180 110 L278 48 L260 165 L210 286 M260 165 L410 83 L360 242 M260 165 L450 148 M260 165 L110 260 M260 165 L320 298" />
        </svg>

        {places.map((p, i) => (
          <button
            key={p}
            className={`map-pin pin-${i} ${active === p ? 'active' : ''}`}
            onClick={() => setActive(p)}
            aria-label={p}
          >
            <MapPin size={19} />
          </button>
        ))}

        <span className="map-label label-one">LA MATANZA</span>
        <span className="map-label label-two">BUENOS AIRES</span>
      </div>

      <div className="map-info">
        <div>
          <span className="eyebrow">ACTIVIDADES EN EL TERRITORIO</span>
          <h3>{active}</h3>
          <p>Consultá jornadas, encuentros y puntos de actividad publicados.</p>
        </div>

        <button
          className="round-arrow"
          onClick={() =>
            setActive(places[(places.indexOf(active) + 1) % places.length])
          }
        >
          <ArrowUpRight />
        </button>
      </div>

      <div className="map-legend">
        <span>
          <i className="dot burgundy" /> Actividades
        </span>
        <span>
          <i className="dot dark" /> Puntos de encuentro
        </span>
        <small>Mapa esquemático de muestra</small>
      </div>
    </div>
  );
}

function App() {
  const [modal, setModal] = useState<ModalKind>(null);
  const [businessCategory, setBusinessCategory] = useState('Todos');
  const [businessSearch, setBusinessSearch] = useState('');
  const [photoOffset, setPhotoOffset] = useState(0);

  useEffect(() => {
    const rotation = window.setInterval(() => {
      setPhotoOffset((current) => (current + 1) % 4);
    }, 30000);
    return () => window.clearInterval(rotation);
  }, []);

  useEffect(() => {
    const page = window.location.pathname.split('/').filter(Boolean).join('');
    const currentPage = ['actividades', 'territorio', 'novedades', 'negocios'].includes(page) ? page : 'inicio';
    document.body.dataset.page = currentPage;
    const pageTitles: Record<string, string> = {
      inicio: 'PM · La Matanza',
      actividades: 'Actividades · PM La Matanza',
      territorio: 'Territorio · PM La Matanza',
      novedades: 'Novedades · PM La Matanza',
      negocios: 'Negocios de barrio · PM La Matanza',
    };
    document.title = pageTitles[currentPage];
    return () => { delete document.body.dataset.page; };
  }, []);

  const filteredBusinesses = neighborhoodBusinesses.filter(
    (b) =>
      (businessCategory === 'Todos' || b.category === businessCategory) &&
      (b.name.toLowerCase().includes(businessSearch.toLowerCase()) ||
        b.area.toLowerCase().includes(businessSearch.toLowerCase()))
  );

  return (
    <div className="site-shell">
      <header className="header">
        <div className="container header-inner">
          <a className="brand-link" href="/" aria-label="PM, inicio">
            <Brand />
          </a>

          <div className="header-actions">
            <button
              className="button button-collaborate"
              onClick={() => setModal('join')}
            >
              Quiero colaborar
              <ArrowUpRight size={16} />
            </button>
            <button
              className="button button-login header-login"
              onClick={() => setModal('login')}
            >
              <LockKeyhole size={16} />
              Ingreso
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero hero-gallery">
          <div className="hero-photo-strip" aria-label="Galería de imágenes">
            {[
              { src: '/fotos/nestor-kirchner.jpg', alt: 'Néstor Kirchner' },
              { src: '/fotos/cristina-fernandez.jpg', alt: 'Cristina Fernández' },
              { src: '/fotos/eva-peron.jpg', alt: 'Eva Perón' },
              { src: '/fotos/juan-peron.jpg', alt: 'Juan Domingo Perón' },
            ].slice(photoOffset).concat([
              { src: '/fotos/nestor-kirchner.jpg', alt: 'Néstor Kirchner' },
              { src: '/fotos/cristina-fernandez.jpg', alt: 'Cristina Fernández' },
              { src: '/fotos/eva-peron.jpg', alt: 'Eva Perón' },
              { src: '/fotos/juan-peron.jpg', alt: 'Juan Domingo Perón' },
            ].slice(0, photoOffset)).map((photo) => (
              <figure className="hero-photo" key={photo.src}>
                <img src={photo.src} alt={photo.alt} />
              </figure>
            ))}
          </div>
          <div className="hero-gallery-shade" />
          <div className="hero-gallery-content">
            <div className="hero-gallery-title">
              <span className="eyebrow light"><span /> ORGANIZACIÓN · TERRITORIO · COMUNIDAD</span>
              <h1>PM <em>· LA MATANZA</em></h1>
              <p className="hero-tagline">LA ORGANIZACIÓN VENCE AL TIEMPO</p>
              <p>Un espacio para encontrarnos, participar y construir comunidad en cada barrio.</p>
            </div>
            <nav className="hero-nav-cards" aria-label="Navegación principal">
              <a href="/actividades"><span>01</span> Actividades <ArrowUpRight size={18} /></a>
              <a href="/territorio"><span>02</span> Territorio <ArrowUpRight size={18} /></a>
              <a href="/novedades"><span>03</span> Novedades <ArrowUpRight size={18} /></a>
              <a href="/negocios"><span>04</span> Negocios de barrio <ArrowUpRight size={18} /></a>
            </nav>
            <button className="hero-help-button" onClick={() => setModal('report')}>
              <MessageSquareWarning size={19} />
              Necesito ayuda / comunicarme con alguien
              <ArrowUpRight size={18} />
            </button>
          </div>
        </section>

        <section className="section activities-section" id="actividades">
          <div className="container">
            <div className="section-heading">
              <div>
                <div className="eyebrow">LO QUE HACEMOS</div>
                <h2>
                  El territorio <em>en movimiento.</em>
                </h2>
                <p>
                  Actividades, encuentros y jornadas que construyen comunidad.
                </p>
              </div>

              <span className="month-pill">
                <CalendarDays size={16} />
                DICIEMBRE 2026
              </span>
            </div>

            <div className="activity-grid">
              {activities.map((a) => (
                <article className="activity-card" key={a.title}>
                  <div
                    className="activity-image"
                    style={{ backgroundImage: `url(${a.image})` }}
                  >
                    <span className="date-tag">{a.date}</span>
                  </div>

                  <div className="activity-copy">
                    <span className="eyebrow">{a.category}</span>
                    <h3>{a.title}</h3>
                    <p>
                      <MapPin size={14} />
                      {a.place}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section territory-section" id="territorio">
          <div className="container territory-layout">
            <div className="territory-copy">
              <div className="eyebrow">PRESENCIA TERRITORIAL</div>
              <h2>
                Un mapa de lo que <em>pasa cerca.</em>
              </h2>
              <p>
                Encontrá actividades, operativos y puntos de encuentro en las
                localidades de La Matanza.
              </p>

              <div className="stat-line">
                <b>16</b>
                <span>localidades para recorrer, conectar y construir.</span>
              </div>

              <button className="text-link" onClick={() => setModal('news')}>
                Conocer las actividades <ArrowUpRight size={17} />
              </button>
            </div>

            <MapPreview />
          </div>
        </section>

        <section className="section participation-section">
          <div className="container participation-grid">
            <article className="participation-card join-card">
              <div className="card-symbol">
                <HeartHandshake />
              </div>
              <span className="eyebrow">PARTICIPÁ</span>
              <h2>
                Hay muchas formas
                <br />
                de colaborar.
              </h2>
              <p>
                Acercate, compartí tus ideas y sumate a las actividades de tu
                barrio.
              </p>
              <button
                className="button button-light"
                onClick={() => setModal('join')}
              >
                Sumate a colaborar <ArrowUpRight size={17} />
              </button>
            </article>

            <article className="participation-card help-card">
              <div className="card-symbol">
                <MessageSquareWarning />
              </div>
              <span className="eyebrow">TE ESCUCHAMOS</span>
              <h2>
                Tu barrio tiene
                <br />
                algo para decir.
              </h2>
              <p>
                Informanos sobre una problemática o contanos si necesitás
                orientación.
              </p>
              <button
                className="button button-outline-light"
                onClick={() => setModal('report')}
              >
                Informar un problema o pedir ayuda <ArrowUpRight size={17} />
              </button>
            </article>
          </div>
        </section>

        <section className="section news-section" id="novedades">
          <div className="container">
            <div className="section-heading">
              <div>
                <div className="eyebrow">INFORMACIÓN PARA LA COMUNIDAD</div>
                <h2>
                  Lo que importa, <em>mes a mes.</em>
                </h2>
                <p>
                  Información útil, novedades y actividades en el territorio.
                </p>
              </div>

              <button className="text-link" onClick={() => setModal('news')}>
                Ver todas <ArrowUpRight size={17} />
              </button>
            </div>

            <div className="news-grid">
              {news.map((n) => (
                <button
                  className="news-card"
                  key={n.title}
                  onClick={() => setModal('news')}
                >
                  <div className="news-icon">
                    <n.icon />
                  </div>
                  <span className="eyebrow">{n.tag}</span>
                  <h3>{n.title}</h3>
                  <p>{n.text}</p>
                  <span className="news-arrow">
                    <ArrowUpRight size={18} />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="section businesses-section" id="negocios">
          <div className="container">
            <div className="section-heading">
              <div>
                <div className="eyebrow">
                  COMERCIO LOCAL · ECONOMÍA DE CERCANÍA
                </div>
                <h2>
                  Negocios <em>de barrio.</em>
                </h2>
                <p>
                  Conocé los comercios de tu zona, explorá sus rubros y apoyá la
                  economía local.
                </p>
              </div>

              <button
                className="button button-primary"
                onClick={() => setModal('join')}
              >
                <Store size={16} />
                Quiero sumar mi comercio
              </button>
            </div>

            <div className="business-tools">
              <div className="business-search">
                <Search size={17} />
                <input
                  value={businessSearch}
                  onChange={(e) => setBusinessSearch(e.target.value)}
                  placeholder="Buscar comercio o localidad..."
                />
              </div>

              <div className="category-filters">
                {businessCategories.map((category) => (
                  <button
                    key={category}
                    className={
                      businessCategory === category
                        ? 'category-chip active'
                        : 'category-chip'
                    }
                    onClick={() => setBusinessCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="business-grid">
              {filteredBusinesses.map((b, i) => (
                <article className="business-card" key={b.name}>
                  <div className={`business-placeholder business-art-${i % 4}`}>
                    <Store size={27} />
                    <span>{b.name}</span>
                  </div>

                  <div className="business-copy">
                    <div className="business-meta">
                      <span className="eyebrow">{b.category}</span>
                    </div>

                    <h3>{b.name}</h3>
                    <a
                      className="business-info-line business-map-link"
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${b.name}, ${b.area}, La Matanza, Buenos Aires`)}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <MapPin size={15} />
                      <span>{b.address}</span>
                      <ArrowUpRight size={14} />
                    </a>

                    <div className="business-info-line business-hours">
                      <Clock size={15} />
                      <span>{b.hours}</span>
                    </div>
                  </div>
                </article>
              ))}

              {filteredBusinesses.length === 0 && (
                <div className="empty-business">
                  <Store size={28} />
                  <b>No encontramos comercios</b>
                  <span>Probá con otra categoría o localidad.</span>
                </div>
              )}
            </div>

            <div className="business-join-banner">
              <div>
                <span className="eyebrow">SUMATE A LA RED DE COMERCIOS</span>
                <h3>Tu negocio también es parte del barrio.</h3>
                <p>
                  Adherí tu comercio, recibí un QR para identificarlo en la
                  plataforma y compartí tus novedades, promociones y horarios.
                </p>
              </div>

              <button
                className="button button-light"
                onClick={() => setModal('join')}
              >
                Quiero incorporar mi negocio <ArrowUpRight size={17} />
              </button>
            </div>

            <p className="business-disclaimer">
              Listado demostrativo. Los comercios, promociones y datos deberán
              ser verificados y cargados por administración antes de su
              publicación.
            </p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <Brand />

          <div>
            <span>LA MATANZA · BUENOS AIRES</span>
            <small>Una comunidad que se organiza y construye.</small>
          </div>

          <a href="#" className="back-top">
            VOLVER ARRIBA ↑
          </a>
        </div>
      </footer>

      <Modal kind={modal} close={() => setModal(null)} />
    </div>
  );
}

export default App;
