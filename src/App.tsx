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
    offer: 'Frutas y verduras de estación',
    badge: 'Comercio adherido',
  },
  {
    name: 'Almacén Don José',
    category: 'Almacén',
    area: 'San Justo',
    offer: 'Almacén y productos de primera necesidad',
    badge: 'Comercio adherido',
  },
  {
    name: 'Kiosco 24 Horas',
    category: 'Kiosco',
    area: 'González Catán',
    offer: 'Kiosco y artículos varios',
    badge: 'Nuevo',
  },
  {
    name: 'Carnicería El Resero',
    category: 'Carnicería',
    area: 'Isidro Casanova',
    offer: 'Carnes y cortes seleccionados',
    badge: 'Comercio adherido',
  },
  {
    name: 'Granja La Familia',
    category: 'Granja',
    area: 'Rafael Castillo',
    offer: 'Pollo, huevos y productos de granja',
    badge: 'Comercio adherido',
  },
  {
    name: 'Panadería del Barrio',
    category: 'Panadería',
    area: 'Villa Luzuriaga',
    offer: 'Panificados y cosas ricas',
    badge: 'Nuevo',
  },
  {
    name: 'Supermercado Central',
    category: 'Supermercado',
    area: 'Gregorio de Laferrere',
    offer: 'Compras para todos los días',
    badge: 'Comercio adherido',
  },
  {
    name: 'Farmacia del Centro',
    category: 'Farmacia',
    area: 'Ramos Mejía',
    offer: 'Perfumería y farmacia',
    badge: 'Comercio adherido',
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

  if (!kind) return null;

  const title =
    kind === 'join'
      ? 'Sumate a colaborar'
      : kind === 'report'
      ? 'Informar un problema o pedir ayuda'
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

            <label>
              Correo electrónico
              <input type="email" placeholder="Tu correo electrónico" />
            </label>

            <label>
              Contraseña
              <input type="password" placeholder="Tu contraseña" />
            </label>

            <button
              className="button button-primary full"
              onClick={() => setSent(true)}
            >
              <LogIn size={17} />
              Ingresar como {role}
            </button>

            <p className="form-note">
              Acceso de demostración: todavía no está conectado a Supabase.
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
                : 'Contanos qué sucede. La solicitud será recibida por administración general para su evaluación y derivación.'}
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
                      <option SanJusto="true">San Justo</option>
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
                  <label>
                    Nombre y apellido
                    <input required placeholder="Cómo te llamás" />
                  </label>
                  <label>
                    Teléfono o email
                    <input required placeholder="Un medio de contacto" />
                  </label>
                  <label>
                    Localidad
                    <select defaultValue="" required>
                      <option value="" disabled>Seleccionar localidad</option>
                      <option>Rafael Castillo</option>
                      <option>González Catán</option>
                      <option>San Justo</option>
                      <option>Isidro Casanova</option>
                      <option>Virrey del Pino</option>
                      <option>Otra</option>
                    </select>
                  </label>
                </>
              )}

              {kind === 'report' && (
                <>
                  <label>
                    Tipo de solicitud
                    <select>
                      <option>Problemática barrial</option>
                      <option>Trámite / orientación</option>
                      <option>Infraestructura y urbanización</option>
                      <option>Solicitud de ayuda</option>
                      <option>Otra consulta</option>
                    </select>
                  </label>

                  <label className="wide">
                    ¿Dónde sucede?
                    <input placeholder="Barrio, calle o referencia (opcional)" />
                  </label>

                  <label className="wide">
                    Contanos qué sucede
                    <textarea
                      rows={4}
                      placeholder="Describí brevemente la situación..."
                    />
                  </label>
                </>
              )}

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
                    <span>{b.category}</span>
                  </div>

                  <div className="business-copy">
                    <div className="business-meta">
                      <span className="eyebrow">{b.category}</span>
                      <span className="business-badge">{b.badge}</span>
                    </div>

                    <h3>{b.name}</h3>
                    <p>
                      <MapPin size={13} />
                      {b.area}
                    </p>

                    <div className="business-offer">
                      <Tag size={13} />
                      {b.offer}
                    </div>

                    <button
                      className="business-detail"
                      onClick={() => setModal('join')}
                    >
                      Consultar comercio <ArrowUpRight size={15} />
                    </button>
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
