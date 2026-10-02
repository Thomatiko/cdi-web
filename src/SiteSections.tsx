import { useState } from "react"
import cdiLogoImg from "@/imports/IdentidadVisual_CDI.png"

import mainLogoImg from "@/imports/logo_cdi.png"

/**
 * Descripcion:
 * Muestra el menu principal de la web.
 *
 * Retorno:
 * Devuelve la barra de navegacion.
 */
export function Navbar() {
  const [open, setOpen] = useState(false)

  const links = [
    { label: "Apuntes", href: "/apuntes" },

    { label: "Noticias", href: "/noticias" },

    { label: "Pasantías", href: "/pasantias" },

    { label: "Eventos", href: "/eventos" },

    { label: "Guías", href: "/guias" },

    { label: "Beneficios", href: "/beneficios" },

    { label: "Proyectos", href: "/proyectos" },
  ]

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,

        background: "rgba(10,18,32,0.92)",
        backdropFilter: "blur(16px)",

        borderBottom: "1px solid rgba(13,110,253,0.12)",
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 1.5rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 76,
        }}
      >
        <a
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            textDecoration: "none",
          }}
        >
          <img
            src={cdiLogoImg}
            alt="CDI Logo"
            style={{ height: 62, width: "auto", mixBlendMode: "lighten" }}
          />
          <div>
            <div
              style={{
                fontFamily: "Orbitron, sans-serif",
                fontWeight: 700,
                fontSize: "1.05rem",
                letterSpacing: "0.12em",
                background: "linear-gradient(90deg,#0d6efd,#6e40f2)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              CDI
            </div>
            <div
              style={{
                fontFamily: "Rajdhani, sans-serif",
                fontSize: "0.6rem",
                letterSpacing: "0.15em",
                color: "rgba(255,255,255,0.45)",
                textTransform: "uppercase",
                marginTop: -2,
              }}
            >
              Club de Informática
            </div>
          </div>
        </a>

        <div
          style={{ display: "flex", gap: "1.75rem", alignItems: "center" }}
          className="hidden-mobile"
        >
          {links.map((l) => (
            <a key={l.label} href={l.href} className="nav-link">
              {l.label}
            </a>
          ))}
        </div>

        <div
          style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}
          className="hidden-mobile"
        >
          <a
            href="/#contacto"
            className="btn-primary"
            style={{ fontSize: "0.8rem", padding: "0.5rem 1.25rem" }}
          >
            Unirse al Club
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((isOpen) => !isOpen)}
          aria-label={
            open ? "Cerrar menú de navegación" : "Abrir menú de navegación"
          }
          aria-expanded={open}
          style={{
            display: "none",
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "#fff",
            padding: "0.25rem",
          }}
          className="show-mobile"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            {open ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div
          style={{
            background: "#0b0f1a",
            borderTop: "1px solid rgba(13,110,253,0.12)",
            padding: "1rem 1.5rem",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
          }}
        >
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="nav-link"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href="/#contacto"
            className="btn-primary"
            style={{ textAlign: "center", justifyContent: "center" }}
          >
            Unirse al Club
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
        @media (min-width: 901px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </nav>
  )
}

/**
 * Descripcion:
 * Muestra la portada principal del club.
 *
 * Retorno:
 * Devuelve la seccion de inicio.
 */
export function Hero() {
  return (
    <section
      id="inicio"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        paddingTop: 76,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,

          backgroundImage: `
          linear-gradient(rgba(13,110,253,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(13,110,253,0.04) 1px, transparent 1px)
        `,

          backgroundSize: "60px 60px",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "15%",
          left: "5%",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(13,110,253,0.1) 0%, transparent 70%)",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "10%",
          right: "5%",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(110,64,242,0.1) 0%, transparent 70%)",
          zIndex: 0,
        }}
      />

      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "5rem 1.5rem",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "4rem",
          alignItems: "center",
          zIndex: 1,
          position: "relative",
          width: "100%",
        }}
      >
        <div>
          <div className="section-label" style={{ marginBottom: "1.25rem" }}>
            Club de Informática UCA
          </div>
          <h1
            style={{
              fontFamily: "Orbitron, sans-serif",
              fontWeight: 900,
              fontSize: "clamp(2.2rem, 5vw, 3.8rem)",
              lineHeight: 1.1,
              marginBottom: "1.25rem",
              letterSpacing: "-0.01em",
            }}
          >
            <span style={{ color: "#fff" }}>Conectar.</span>{" "}
            <span className="gradient-text">Desarrollar.</span>{" "}
            <span style={{ color: "#fff" }}>Innovar.</span>
          </h1>
          <p
            style={{
              fontFamily: "Poppins, sans-serif",
              fontSize: "1.05rem",
              color: "rgba(255,255,255,0.65)",
              lineHeight: 1.75,
              marginBottom: "2rem",
              maxWidth: 480,
            }}
          >
            No esperes al título para empezar a construir. En el Club de
            Informática UCA te conectamos con las mejores pasantías,
            desarrollamos la comunidad que impulsa tu carrera e innovamos a
            través de proyectos reales.
          </p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <a href="/apuntes" className="btn-primary">
              Explorar Recursos
            </a>
            <a href="/proyectos" className="btn-outline">
              Ver Proyectos
            </a>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div className="animate-float" style={{ position: "relative" }}>
            <div
              style={{
                width: 420,
                height: 420,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: 420,
                  height: 420,
                  overflow: "hidden",
                  position: "relative",
                }}
              >
                <img
                  src={mainLogoImg}
                  alt="Logo del Club de Informática"
                  style={{
                    position: "absolute",
                    width: 600,
                    maxWidth: "none",
                    left: "50%",
                    top: 0,
                    transform: "translate(-50%, -165px)",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 800px) {
          #inicio > div { grid-template-columns: 1fr !important; }
          #inicio > div > div:last-child { display: none; }
        }
      `}</style>
    </section>
  )
}

const semestersData = [
  {
    number: 1,
    subjects: [
      "Introducción a la Ingeniería",
      "Álgebra",
      "Geometría Analítica",
      "Trigonometría",
      "Lógica Matemática",
    ],
  },

  {
    number: 2,
    subjects: [
      "Misterio Cristiano 1",
      "Cálculo 1",
      "Álgebra Vectorial",
      "Introducción a la Física",
      "Introducción a la Informática",
    ],
  },

  {
    number: 3,
    subjects: [
      "Misterio Cristiano 2",
      "Cálculo 2",
      "Álgebra Lineal",
      "Física 1",
      "Teoría y Aplicación de la Informática 1",
    ],
  },

  {
    number: 4,
    subjects: [
      "Antropología Cristiana",
      "Cálculo 3",
      "Ecuaciones Diferenciales",
      "Física 2",
      "Lenguajes de Programación 1",
    ],
  },

  {
    number: 5,
    subjects: [
      "Ética Fundamental",
      "Matemática para Informáticos",
      "Física 3",
      "Lenguajes de Programación 2",
      "Historia y Filosofía de las Ciencias",
    ],
  },

  {
    number: 6,
    subjects: [
      "Ética Personal",
      "Estadística",
      "Sistemas Operativos 1",
      "Arquitectura de Sistemas",
      "Lenguajes de Programación 3",
    ],
  },

  {
    number: 7,
    subjects: [
      "Ética Social 1",
      "Redes de Computadoras 1",
      "Investigación de Operaciones",
      "Base de Datos",
      "Sistemas Operativos 2",
    ],
  },

  {
    number: 8,
    subjects: [
      "Ética Social 2",
      "Redes de Computadoras 2",
      "Cálculo Numérico",
      "Ingeniería del Software 1",
      "Informática 1",
    ],
  },

  {
    number: 9,
    subjects: [
      "Ética Profesional",
      "Sistemas Paralelos y Distribuidos",
      "Ingeniería del Software 2",
      "Informática 2",
      "Compiladores",
      "Organización de Empresas",
    ],
  },

  {
    number: 10,
    subjects: [
      "Teoría y Aplicación de la Informática 2",
      "Complementos de Informática",
      "Informática 3",
      "Economía Industrial",
    ],
  },
]

/**
 * Descripcion:
 * Arma el nombre que se muestra para un semestre.
 *
 * Parametros:
 * number - Numero del semestre.
 *
 * Retorno:
 * Devuelve el nombre del semestre.
 */
const ordinal = (number: number) =>
  `${number}${number === 1 ? "er" : "º"} Semestre`

/**
 * Descripcion:
 * Permite elegir un semestre y buscar sus materias.
 *
 * Retorno:
 * Devuelve el catalogo de apuntes.
 */
function SemesterCatalog() {
  const [selectedSemester, setSelectedSemester] = useState<number | null>(null)

  const [search, setSearch] = useState("")

  const selected = semestersData.find(
    (semester) => semester.number === selectedSemester,
  )

  const subjects =
    selected?.subjects.filter((subject) =>
      subject.toLowerCase().includes(search.toLowerCase()),
    ) ?? []

  return (
    <section
      id="apuntes"
      style={{ padding: "6rem 1.5rem", background: "#0b0f1a" }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div className="section-label">Recursos Académicos</div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            flexWrap: "wrap",
            gap: "1.5rem",
            marginBottom: "2.5rem",
          }}
        >
          <div>
            <h2
              style={{
                fontFamily: "Orbitron, sans-serif",
                fontWeight: 700,
                fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
                margin: 0,
              }}
            >
              {selected ? (
                <>
                  Materias del{" "}
                  <span className="gradient-text">
                    {ordinal(selected.number)}
                  </span>
                </>
              ) : (
                <>
                  Apuntes por <span className="gradient-text">Semestre</span>
                </>
              )}
            </h2>
            <p
              style={{
                color: "rgba(255,255,255,0.5)",
                marginTop: "0.5rem",
                fontFamily: "Poppins, sans-serif",
                fontSize: "0.9rem",
              }}
            >
              {selected
                ? "Elegí una materia para acceder a sus materiales."
                : "Elegí tu semestre para ver las materias disponibles."}
            </p>
          </div>
          {selected && (
            <button
              onClick={() => {
                setSelectedSemester(null)
                setSearch("")
              }}
              className="btn-outline"
              style={{ fontSize: "0.8rem", padding: "0.5rem 1rem" }}
            >
              ← Ver semestres
            </button>
          )}
        </div>

        {selected && (
          <div
            style={{
              position: "relative",
              marginBottom: "2rem",
              maxWidth: 480,
            }}
          >
            <svg
              style={{
                position: "absolute",
                left: "1rem",
                top: "50%",
                transform: "translateY(-50%)",
                opacity: 0.4,
              }}
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder="Buscar una materia..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              style={{
                width: "100%",
                padding: "0.75rem 1rem 0.75rem 2.75rem",
                background: "rgba(15,28,48,0.8)",
                border: "1px solid rgba(13,110,253,0.2)",
                borderRadius: 10,
                color: "#fff",
                fontFamily: "Poppins, sans-serif",
                fontSize: "0.9rem",
                outline: "none",
              }}
            />
          </div>
        )}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {!selected &&
            semestersData.map((semester) => (
              <button
                key={semester.number}
                onClick={() => setSelectedSemester(semester.number)}
                className="card-cdi"
                style={{
                  padding: "1.6rem",
                  textAlign: "left",
                  color: "#fff",
                  cursor: "pointer",
                  font: "inherit",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: "2.5rem",
                  }}
                >
                  <span className="badge badge-blue">Plan de estudios</span>
                  <span style={{ color: "#5ca0ff", fontSize: "1.25rem" }}>
                    →
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: "Orbitron, sans-serif",
                    fontWeight: 700,
                    fontSize: "1.35rem",
                    marginBottom: "0.5rem",
                  }}
                >
                  {ordinal(semester.number)}
                </div>
                <div
                  style={{
                    fontFamily: "Poppins, sans-serif",
                    fontSize: "0.8rem",
                    color: "rgba(255,255,255,0.48)",
                  }}
                >
                  {semester.subjects.length} materias
                </div>
              </button>
            ))}
          {selected &&
            subjects.map((subject) => (
              <button
                key={subject}
                className="card-cdi"
                style={{
                  padding: "1.5rem",
                  textAlign: "left",
                  color: "#fff",
                  cursor: "pointer",
                  font: "inherit",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: "1rem",
                  }}
                >
                  <span className="badge badge-blue">
                    {ordinal(selected.number)}
                  </span>
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 8,
                      background: "rgba(13,110,253,0.12)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    ⌁
                  </div>
                </div>
                <h3
                  style={{
                    fontFamily: "Rajdhani, sans-serif",
                    fontWeight: 700,
                    fontSize: "1.15rem",
                    margin: "0 0 0.35rem",
                    color: "#fff",
                  }}
                >
                  {subject}
                </h3>
                <p
                  style={{
                    fontFamily: "Poppins, sans-serif",
                    fontSize: "0.78rem",
                    color: "rgba(255,255,255,0.45)",
                    margin: "0 0 1.25rem",
                  }}
                >
                  Material de la materia
                </p>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "Rajdhani, sans-serif",
                      fontSize: "0.78rem",
                      color: "rgba(255,255,255,0.35)",
                    }}
                  >
                    Próximamente
                  </span>
                  <span
                    className="btn-primary"
                    style={{ fontSize: "0.75rem", padding: "0.4rem 0.9rem" }}
                  >
                    Ver apuntes
                  </span>
                </div>
              </button>
            ))}
        </div>
        {selected && subjects.length === 0 && (
          <div
            style={{
              textAlign: "center",
              padding: "3rem",
              color: "rgba(255,255,255,0.3)",
              fontFamily: "Poppins, sans-serif",
            }}
          >
            No se encontraron materias con ese criterio.
          </div>
        )}
      </div>
    </section>
  )
}

/**
 * Descripcion:
 * Muestra la pagina de apuntes.
 *
 * Retorno:
 * Devuelve el catalogo de semestres.
 */
export function Apuntes() {
  return <SemesterCatalog />
}

const noticias = [
  {
    id: 1,
    tag: "IA & ML",
    title:
      "Claude 4 revoluciona el desarrollo de software con agentes autónomos",
    excerpt:
      "Anthropic lanzó Claude 4, el modelo más capaz hasta ahora, con capacidades mejoradas de razonamiento en múltiples pasos y coding autónomo.",
    date: "28 Jul 2026",
    img: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&h=380&fit=crop&auto=format",
  },
  {
    id: 2,
    tag: "Web Dev",
    title:
      "React 20 presenta el compilador optimizador nativo sin configuración",
    excerpt:
      "El equipo de React anunció la versión 20 con su nuevo compilador que elimina re-renders innecesarios automáticamente.",
    date: "22 Jul 2026",
    img: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=380&fit=crop&auto=format",
  },

  {
    id: 3,
    tag: "Ciberseguridad",
    title: "Nueva vulnerabilidad crítica descubierta en kernels Linux 6.x",
    excerpt:
      "Investigadores de seguridad publicaron detalles de una falla que afecta millones de servidores. Se recomienda actualizar de inmediato.",
    date: "20 Jul 2026",
    img: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=600&h=380&fit=crop&auto=format",
  },

  {
    id: 4,
    tag: "CDI News",
    title: "El CDI organiza su primer Hackathon Nacional Universitario",
    excerpt:
      "72 horas de programación, diseño y pitch. Premios en efectivo y oportunidades de pasantía para los ganadores.",
    date: "15 Jul 2026",
    img: "https://images.unsplash.com/photo-1504384764586-bb4cdc1707b0?w=600&h=380&fit=crop&auto=format",
  },

  {
    id: 5,
    tag: "Cloud",
    title:
      "AWS anuncia reducción de precios en servicios de computación en la nube",
    excerpt:
      "Amazon Web Services redujo hasta un 40% los costos de instancias EC2 y servicios de almacenamiento S3 para startups y academia.",
    date: "10 Jul 2026",
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=380&fit=crop&auto=format",
  },

  {
    id: 6,
    tag: "Open Source",
    title:
      "GitHub Copilot ahora es gratuito para estudiantes universitarios verificados",
    excerpt:
      "Microsoft amplió el acceso gratuito a GitHub Copilot para todos los estudiantes con correo .edu activo, sin límites de uso.",
    date: "5 Jul 2026",
    img: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=600&h=380&fit=crop&auto=format",
  },
]

const tagColors: Record<string, string> = {
  "IA & ML": "badge-violet",

  "Web Dev": "badge-blue",

  Ciberseguridad: "badge-orange",

  "CDI News": "badge-cyan",

  Cloud: "badge-blue",

  "Open Source": "badge-green",
}

/**
 * Descripcion:
 * Muestra la noticia principal y las demas noticias.
 *
 * Retorno:
 * Devuelve la seccion de noticias.
 */
export function Noticias() {
  const [featured, ...rest] = noticias

  return (
    <section
      id="noticias"
      style={{ padding: "6rem 1.5rem", background: "#0a1220" }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div className="section-label">Actualidad Tech</div>
        <h2
          style={{
            fontFamily: "Orbitron, sans-serif",
            fontWeight: 700,
            fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
            marginBottom: "0.5rem",
          }}
        >
          Noticias de <span className="gradient-text">Informática</span>
        </h2>
        <p
          style={{
            color: "rgba(255,255,255,0.5)",
            marginBottom: "2.5rem",
            fontFamily: "Poppins, sans-serif",
            fontSize: "0.9rem",
          }}
        >
          Lo más relevante del mundo tecnológico y del club
        </p>

        <div
          className="card-cdi"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            overflow: "hidden",
            marginBottom: "1.5rem",
          }}
        >
          <div
            style={{
              background: `url(${featured.img}) center/cover`,
              minHeight: 280,
              backgroundColor: "#0f1c30",
            }}
          />
          <div
            style={{
              padding: "2rem 2.5rem",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <span
              className={`badge ${tagColors[featured.tag]}`}
              style={{ alignSelf: "flex-start", marginBottom: "1rem" }}
            >
              {featured.tag}
            </span>
            <h3
              style={{
                fontFamily: "Rajdhani, sans-serif",
                fontWeight: 700,
                fontSize: "1.4rem",
                lineHeight: 1.3,
                margin: "0 0 0.75rem",
                color: "#fff",
              }}
            >
              {featured.title}
            </h3>
            <p
              style={{
                fontFamily: "Poppins, sans-serif",
                fontSize: "0.87rem",
                color: "rgba(255,255,255,0.55)",
                lineHeight: 1.7,
                margin: "0 0 1.5rem",
              }}
            >
              {featured.excerpt}
            </p>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span
                style={{
                  fontFamily: "Rajdhani, sans-serif",
                  fontSize: "0.8rem",
                  color: "rgba(255,255,255,0.35)",
                }}
              >
                {featured.date}
              </span>
              <button
                className="btn-primary"
                style={{ fontSize: "0.8rem", padding: "0.45rem 1rem" }}
              >
                Leer más →
              </button>
            </div>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {rest.map((n) => (
            <div key={n.id} className="card-cdi" style={{ overflow: "hidden" }}>
              <div
                style={{
                  height: 160,
                  background: `url(${n.img}) center/cover`,
                  backgroundColor: "#0f1c30",
                }}
              />
              <div style={{ padding: "1.25rem" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "0.75rem",
                  }}
                >
                  <span className={`badge ${tagColors[n.tag]}`}>{n.tag}</span>
                  <span
                    style={{
                      fontFamily: "Rajdhani, sans-serif",
                      fontSize: "0.75rem",
                      color: "rgba(255,255,255,0.35)",
                    }}
                  >
                    {n.date}
                  </span>
                </div>
                <h3
                  style={{
                    fontFamily: "Rajdhani, sans-serif",
                    fontWeight: 700,
                    fontSize: "1.05rem",
                    lineHeight: 1.35,
                    margin: "0 0 0.5rem",
                    color: "#fff",
                  }}
                >
                  {n.title}
                </h3>
                <p
                  style={{
                    fontFamily: "Poppins, sans-serif",
                    fontSize: "0.8rem",
                    color: "rgba(255,255,255,0.5)",
                    lineHeight: 1.65,
                    margin: 0,
                  }}
                >
                  {n.excerpt.slice(0, 90)}...
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 700px) {
          #noticias .card-cdi[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

const pasantias = [
  {
    id: 1,
    company: "TechVision SA",
    role: "Desarrollador Frontend Junior",
    stack: ["React", "TypeScript", "Tailwind"],
  },

  {
    id: 2,
    company: "DataCore Labs",
    role: "Analista de Datos Jr.",
    stack: ["Python", "SQL", "Power BI"],
  },

  {
    id: 3,
    company: "CloudSystems Arg",
    role: "DevOps / Cloud Jr.",
    stack: ["AWS", "Docker", "Terraform"],
  },

  {
    id: 4,
    company: "Nexus Software",
    role: "Desarrollador Backend",
    stack: ["Node.js", "PostgreSQL", "REST"],
  },

  {
    id: 5,
    company: "SecureNet",
    role: "Analista de Ciberseguridad Jr.",
    stack: ["Kali Linux", "Wireshark", "Python"],
  },

  {
    id: 6,
    company: "AppMobile Studio",
    role: "Desarrollador Mobile",
    stack: ["Flutter", "Dart", "Firebase"],
  },
]

/**
 * Descripcion:
 * Muestra las pasantias disponibles.
 *
 * Retorno:
 * Devuelve la seccion de pasantias.
 */
export function Pasantias() {
  return (
    <section
      id="pasantias"
      style={{ padding: "6rem 1.5rem", background: "#0b0f1a" }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div className="section-label">Oportunidades Laborales</div>
        <div style={{ marginBottom: "2.5rem" }}>
          <div>
            <h2
              style={{
                fontFamily: "Orbitron, sans-serif",
                fontWeight: 700,
                fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
                margin: 0,
              }}
            >
              Bolsa de <span className="gradient-text">Pasantías</span>
            </h2>
            <p
              style={{
                color: "rgba(255,255,255,0.5)",
                marginTop: "0.5rem",
                fontFamily: "Poppins, sans-serif",
                fontSize: "0.9rem",
              }}
            >
              Oportunidades exclusivas para miembros del CDI
            </p>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {pasantias.map((p) => (
            <div key={p.id} className="card-cdi" style={{ padding: "1.5rem" }}>
              <h3
                style={{
                  fontFamily: "Rajdhani, sans-serif",
                  fontWeight: 700,
                  fontSize: "1.15rem",
                  margin: "0 0 0.2rem",
                  color: "#fff",
                }}
              >
                {p.role}
              </h3>
              <p
                style={{
                  fontFamily: "Poppins, sans-serif",
                  fontSize: "0.82rem",
                  color: "#0d6efd",
                  margin: "0 0 1rem",
                  fontWeight: 600,
                }}
              >
                {p.company}
              </p>
              <div
                style={{
                  display: "flex",
                  gap: "0.5rem",
                  flexWrap: "wrap",
                  marginBottom: "1.25rem",
                }}
              >
                {p.stack.map((s) => (
                  <span
                    key={s}
                    style={{
                      fontFamily: "Rajdhani, sans-serif",
                      fontSize: "0.72rem",
                      padding: "0.15rem 0.55rem",
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: 6,
                      color: "rgba(255,255,255,0.6)",
                      letterSpacing: "0.05em",
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>
              <div style={{ display: "flex", gap: "0.75rem" }}>
                <button
                  className="btn-primary"
                  style={{
                    flex: 1,
                    justifyContent: "center",
                    fontSize: "0.8rem",
                    padding: "0.5rem",
                  }}
                >
                  Postular
                </button>
                <button
                  className="btn-outline"
                  style={{ fontSize: "0.8rem", padding: "0.5rem 0.85rem" }}
                >
                  Ver más
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const eventos = [
  {
    id: 1,
    type: "Expo",
    title: "Expo Tech CDI-DIRAC 2026",
    date: "18 Ago 2026",
    time: "10:00",
    location: "UCA Santa Librada-Plaza Techada",
    color: "#0d6efd",
    endDate: "2026-08-18T12:00",
  },

  {
    id: 2,
    type: "Viaje",
    title: "Viaje a JAIIO 2026",
    date: "9–14 Ago 2026",
    time: "",
    location: "Argentina",
    color: "#6e40f2",
    endDate: "2026-08-14T23:59",
  },

  {
    id: 3,
    type: "Apertura",
    title: "Apertura del CDI",
    date: "5 Jun 2026",
    time: "13:00",
    location: "UCA Santa Librada-Sala Manfred",
    color: "#088ce9",
    endDate: "2026-06-05T13:00",
  },
]

const gallery = [
  "https://images.unsplash.com/photo-1631350397792-8e0c2de5b637?w=500&h=350&fit=crop&auto=format",

  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=500&h=350&fit=crop&auto=format",

  "https://images.unsplash.com/photo-1504384764586-bb4cdc1707b0?w=500&h=350&fit=crop&auto=format",

  "https://images.unsplash.com/photo-1637073849667-91120a924221?w=500&h=350&fit=crop&auto=format",

  "https://images.unsplash.com/photo-1719159381981-1327b22aff9b?w=500&h=350&fit=crop&auto=format",

  "https://images.unsplash.com/photo-1568333261345-0918efdce2d9?w=500&h=350&fit=crop&auto=format",
]

/**
 * Descripcion:
 * Muestra los datos de un evento y si ya termino.
 *
 * Parametros:
 * e - Datos del evento que se va a mostrar.
 *
 * Retorno:
 * Devuelve una tarjeta de evento.
 */
function EventoCard({
  e,
}: {
  e: typeof eventos[number] & { spots?: number registered?: number }
}) {
  const isPast = new Date(e.endDate) < new Date()

  return (
    <div
      className="card-cdi"
      style={{
        padding: "1.25rem",
        display: "grid",
        gridTemplateColumns: "auto 1fr auto",
        gap: "1rem",
        alignItems: "center",
        opacity: isPast ? 0.7 : 1,
      }}
    >
      <div
        style={{
          textAlign: "center",
          padding: "0.5rem 0.75rem",
          background: isPast
            ? "rgba(255,255,255,0.04)"
            : "rgba(13,110,253,0.08)",
          borderRadius: 10,
          border: `1px solid ${
            isPast ? "rgba(255,255,255,0.1)" : e.color + "33"
          }`,
          minWidth: 64,
        }}
      >
        <div
          style={{
            fontFamily: "Orbitron, sans-serif",
            fontWeight: 700,
            fontSize: "1.1rem",
            color: isPast ? "rgba(255,255,255,0.5)" : e.color,
            lineHeight: 1,
          }}
        >
          {e.date.split(" ")[0]}
        </div>
        <div
          style={{
            fontFamily: "Rajdhani, sans-serif",
            fontSize: "0.68rem",
            color: "rgba(255,255,255,0.45)",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
          }}
        >
          {e.date.split(" ")[1]}
        </div>
      </div>
      <div>
        {isPast ? (
          <span
            style={{
              display: "inline-block",
              marginBottom: "0.4rem",
              fontFamily: "Rajdhani, sans-serif",
              fontWeight: 600,
              fontSize: "0.7rem",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              padding: "0.15rem 0.6rem",
              borderRadius: 6,
              background: "rgba(255,255,255,0.06)",
              color: "rgba(255,255,255,0.45)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            {e.type}
          </span>
        ) : (
          <span className="badge badge-blue" style={{ marginBottom: "0.4rem" }}>
            {e.type}
          </span>
        )}
        <h4
          style={{
            fontFamily: "Rajdhani, sans-serif",
            fontWeight: 700,
            fontSize: "1rem",
            margin: "0 0 0.2rem",
            color: "#fff",
          }}
        >
          {e.title}
        </h4>
        <div
          style={{
            fontFamily: "Poppins, sans-serif",
            fontSize: "0.75rem",
            color: "rgba(255,255,255,0.4)",
          }}
        >
          {e.time ? `${e.time} · ` : ""}
          {e.location}
        </div>
        {!isPast && e.spots != null && e.registered != null && (
          <>
            <div
              style={{
                marginTop: "0.5rem",
                height: 4,
                borderRadius: 2,
                background: "rgba(255,255,255,0.06)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${(e.registered / e.spots) * 100}%`,
                  background: `linear-gradient(90deg, ${e.color}, #6e40f2)`,
                  borderRadius: 2,
                }}
              />
            </div>
            <div
              style={{
                fontFamily: "Rajdhani, sans-serif",
                fontSize: "0.7rem",
                color: "rgba(255,255,255,0.35)",
                marginTop: "0.2rem",
              }}
            >
              {e.registered}/{e.spots} inscriptos
            </div>
          </>
        )}
      </div>
      {!isPast ? (
        <button
          className="btn-primary"
          style={{
            fontSize: "0.75rem",
            padding: "0.45rem 0.85rem",
            whiteSpace: "nowrap",
          }}
        >
          Inscribirse
        </button>
      ) : (
        <span
          style={{
            fontFamily: "Rajdhani, sans-serif",
            fontSize: "0.7rem",
            color: "rgba(255,255,255,0.35)",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            whiteSpace: "nowrap",
          }}
        >
          Finalizado
        </span>
      )}
    </div>
  )
}

/**
 * Descripcion:
 * Separa y muestra los eventos proximos y anteriores.
 *
 * Retorno:
 * Devuelve la seccion de eventos.
 */
export function Eventos() {
  const now = new Date()

  const proximos = eventos
    .filter((e) => new Date(e.endDate) >= now)
    .sort(
      (a, b) => new Date(a.endDate).getTime() - new Date(b.endDate).getTime(),
    )

  const pasados = eventos
    .filter((e) => new Date(e.endDate) < now)
    .sort(
      (a, b) => new Date(b.endDate).getTime() - new Date(a.endDate).getTime(),
    )

  return (
    <section
      id="eventos"
      style={{ padding: "6rem 1.5rem", background: "#0a1220" }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div className="section-label">Agenda CDI</div>
        <h2
          style={{
            fontFamily: "Orbitron, sans-serif",
            fontWeight: 700,
            fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
            marginBottom: "0.5rem",
          }}
        >
          Eventos & <span className="gradient-text">Galería</span>
        </h2>
        <p
          style={{
            color: "rgba(255,255,255,0.5)",
            marginBottom: "2.5rem",
            fontFamily: "Poppins, sans-serif",
            fontSize: "0.9rem",
          }}
        >
          Próximas actividades y recuerdos de la comunidad
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "2rem",
          }}
        >
          <div>
            {proximos.length > 0 && (
              <div style={{ marginBottom: "2rem" }}>
                <h3
                  style={{
                    fontFamily: "Rajdhani, sans-serif",
                    fontWeight: 700,
                    fontSize: "1.05rem",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.5)",
                    marginBottom: "1.25rem",
                  }}
                >
                  Próximos Eventos
                </h3>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "1rem",
                  }}
                >
                  {proximos.map((e) => (
                    <EventoCard key={e.id} e={e} />
                  ))}
                </div>
              </div>
            )}

            {pasados.length > 0 && (
              <div>
                <h3
                  style={{
                    fontFamily: "Rajdhani, sans-serif",
                    fontWeight: 700,
                    fontSize: "1.05rem",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.5)",
                    marginBottom: "1.25rem",
                  }}
                >
                  Eventos Anteriores
                </h3>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "1rem",
                  }}
                >
                  {pasados.map((e) => (
                    <EventoCard key={e.id} e={e} />
                  ))}
                </div>
              </div>
            )}
          </div>

          <div>
            <h3
              style={{
                fontFamily: "Rajdhani, sans-serif",
                fontWeight: 700,
                fontSize: "1.05rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.5)",
                marginBottom: "1.25rem",
              }}
            >
              Galería de Eventos
            </h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: "0.6rem",
              }}
            >
              {gallery.map((img, i) => (
                <div
                  key={i}
                  style={{
                    aspectRatio: "4/3",
                    background: `url(${img}) center/cover`,
                    borderRadius: 10,
                    backgroundColor: "#0f1c30",
                    border: "1px solid rgba(13,110,253,0.12)",
                    cursor: "pointer",
                    transition: "transform 0.2s, border-color 0.2s",
                    overflow: "hidden",
                  }}
                  onMouseEnter={(e) => {
                    ;(e.currentTarget as HTMLElement).style.transform =
                      "scale(1.04)"
                    ;(e.currentTarget as HTMLElement).style.borderColor =
                      "rgba(13,110,253,0.4)"
                  }}
                  onMouseLeave={(e) => {
                    ;(e.currentTarget as HTMLElement).style.transform =
                      "scale(1)"
                    ;(e.currentTarget as HTMLElement).style.borderColor =
                      "rgba(13,110,253,0.12)"
                  }}
                />
              ))}
            </div>
            <button
              className="btn-outline"
              style={{
                width: "100%",
                justifyContent: "center",
                marginTop: "1rem",
              }}
            >
              Ver galería completa
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #eventos > div > div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

const guias = [
  {
    icon: "🐙",

    title: "Curso de GitHub",

    description:
      "Aprendé a gestionar cambios, colaborar con equipos y mantener el historial de tus proyectos de software.",

    color: "#0d6efd",

    steps: [
      "Control de versiones",
      "Repositorios",
      "Commits y ramas",
      "Colaboración en equipo",
      "Historial de proyectos",
    ],

    resources: 1,

    level: "Principiante → Intermedio",

    url: "https://edutin.com/curso-de-github",
  },

  {
    icon: "🌐",

    title: "Curso de introducción a la web",

    description:
      "Conocé los fundamentos de Internet, redes, ciberseguridad y programación web con HTML, CSS, Python y JavaScript.",

    color: "#088ce9",

    steps: [
      "Internet y protocolos",
      "Direccionamiento IP y DNS",
      "Ciberseguridad básica",
      "HTML y CSS",
      "Python y JavaScript",
      "SQL y MVC",
    ],

    resources: 1,

    level: "Principiante",

    url: "https://edutin.com/curso-de-introduccion-a-la-web-4222",
  },

  {
    icon: "🗄️",

    title: "Curso de Oracle",

    description:
      "Aprendé a gestionar bases de datos Oracle, crear y consultar información, trabajar con múltiples tablas y optimizar el rendimiento de sistemas empresariales.",

    color: "#2563eb",

    steps: [
      "Fundamentos y arquitectura de Oracle",

      "Creación y gestión de tablas",

      "Consultas y manipulación de datos",

      "Joins y subconsultas",

      "Funciones avanzadas",

      "Administración y optimización",
    ],

    resources: 1,

    level: "Principiante → Intermedio",

    url: "https://edutin.com/curso-de-oracle",
  },

  {
    icon: "📱",

    title: "Curso de React Native",

    description:
      "Aprendé a desarrollar aplicaciones móviles multiplataforma con React Native, creando componentes, gestionando entradas de usuario y construyendo navegaciones modernas.",

    color: "#3b82f6",

    steps: [
      "Fundamentos de React Native",

      "Componentes y listas",

      "Entrada y gestión de usuarios",

      "Componentes avanzados y depuración",

      "React Navigation",

      "Desarrollo de apps multiplataforma",
    ],

    resources: 1,

    level: "Principiante → Intermedio",

    url: "https://edutin.com/curso-de-react-native",
  },

  {
    icon: "🤖",

    title: "Curso de IA para tecnología",

    description:
      "Aprendé a utilizar inteligencia artificial para automatizar tareas, analizar código, diagnosticar errores, documentar procesos y mejorar flujos de trabajo técnicos.",

    color: "#6366f1",

    steps: [
      "Fundamentos de IA generativa",

      "Flujos de prompts",

      "Prompts para código y datos",

      "Automatización de tareas",

      "Documentación y revisión",

      "Análisis y diagnóstico técnico",
    ],

    resources: 1,

    level: "Principiante → Intermedio",

    url: "https://edutin.com/curso-de-ia-para-tecnologia",
  },

  {
    icon: "📊",

    title: "Curso de ciencia de datos con Python",

    description:
      "Aprendé a analizar, visualizar e interpretar datos con Python, aplicando modelos estadísticos y técnicas de aprendizaje automático para obtener información útil y tomar mejores decisiones.",

    color: "#0ea5e9",

    steps: [
      "Fundamentos de ciencia de datos",

      "Análisis y visualización de datos",

      "Modelos y técnicas estadísticas",

      "Validación y evaluación de modelos",

      "Clasificación y regresión",

      "Inferencia y optimización de modelos",
    ],

    resources: 1,

    level: "Intermedio",

    url: "https://edutin.com/curso-de-ciencia-de-datos",
  },

  {
    icon: "🎮",

    title: "Curso de videojuegos",

    description:
      "Aprendé a desarrollar videojuegos con Lua y LÖVE2D mediante proyectos prácticos como Pong, Flappy Bird y Breakout.",

    color: "#2563eb",

    steps: [
      "Fundamentos de Lua y LÖVE2D",

      "Desarrollo de Pong",

      "Desarrollo de Flappy Bird",

      "Desarrollo de Breakout",

      "Programación y mecánicas de juego",

      "Proyecto práctico de videojuegos",
    ],

    resources: 1,

    level: "Principiante → Intermedio",

    url: "https://edutin.com/curso-de-videojuegos",
  },

  {
    icon: "💼",

    title: "Curso de lenguajes de programación para empresarios",

    description:
      "Aprendé los fundamentos de la programación y conocé cómo aplicar lenguajes como Scratch, C y Python para comprender y resolver problemas del ámbito empresarial.",

    color: "#1d4ed8",

    steps: [
      "Fundamentos de programación",

      "Variables y operadores",

      "Estructuras de control",

      "Funciones y resolución de problemas",

      "Introducción a Scratch, C y Python",

      "Aplicaciones en el ámbito empresarial",
    ],

    resources: 1,

    level: "Principiante",

    url: "https://edutin.com/curso-de-lenguajes-de-programacion-para-empresarios",
  },

  {
    icon: "🐘",

    title: "Curso de PHP",

    description:
      "Aprendé a programar con PHP utilizando variables, estructuras de control, manejo de formularios, estructuras de datos y programación orientada a objetos.",

    color: "#0284c7",

    steps: [
      "Fundamentos y sintaxis de PHP",

      "Variables y operadores",

      "Condicionales y ciclos",

      "Estructuras de datos",

      "Formularios y bases de datos",

      "Programación orientada a objetos",
    ],

    resources: 1,

    level: "Principiante → Intermedio",

    url: "https://edutin.com/curso-de-php",
  },

  {
    icon: "🧠",

    title: "Curso de IA para desarrollo de software",

    description:
      "Aprendé a integrar inteligencia artificial en el desarrollo de software para automatizar tareas, analizar requerimientos, mejorar código y generar pruebas de forma eficiente.",

    color: "#4f46e5",

    steps: [
      "IA aplicada al desarrollo de software",

      "Prompts para requerimientos y documentación",

      "Análisis y revisión de código",

      "Refactorización y optimización",

      "Generación de pruebas automatizadas",

      "Automatización del ciclo de desarrollo",
    ],

    resources: 1,

    level: "Intermedio",

    url: "https://edutin.com/curso-de-ia-para-desarrollo-de-software",
  },
]

/**
 * Descripcion:
 * Muestra las guias y abre sus pasos al seleccionarlas.
 *
 * Retorno:
 * Devuelve la seccion de guias.
 */
export function Guias() {
  const [expanded, setExpanded] = useState<number | null>(null)

  return (
    <section
      id="guias"
      style={{ padding: "6rem 1.5rem", background: "#0b0f1a" }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div className="section-label">Rutas de Aprendizaje</div>
        <h2
          style={{
            fontFamily: "Orbitron, sans-serif",
            fontWeight: 700,
            fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
            marginBottom: "0.5rem",
          }}
        >
          Guías de <span className="gradient-text">Aprendizaje</span>
        </h2>
        <p
          style={{
            color: "rgba(255,255,255,0.5)",
            marginBottom: "2.5rem",
            fontFamily: "Poppins, sans-serif",
            fontSize: "0.9rem",
          }}
        >
          Recorridos de aprendizaje diseñados por la comunidad CDI para
          aprender, practicar y avanzar en tecnología paso a paso.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {guias.map((guide, index) => (
            <div
              key={guide.title}
              className="card-cdi"
              role="button"
              tabIndex={0}
              aria-expanded={expanded === index}
              style={{ padding: "1.75rem", cursor: "pointer" }}
              onClick={() =>
                setExpanded((current) => (current === index ? null : index))
              }
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault()
                  setExpanded((current) => (current === index ? null : index))
                }
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                  marginBottom: "1rem",
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: `${guide.color}18`,
                    border: `1px solid ${guide.color}33`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.4rem",
                  }}
                >
                  {guide.icon}
                </div>
                <div>
                  <h3
                    style={{
                      fontFamily: "Rajdhani, sans-serif",
                      fontWeight: 700,
                      fontSize: "1.1rem",
                      margin: 0,
                      color: "#fff",
                    }}
                  >
                    {guide.title}
                  </h3>
                  <span
                    className="badge badge-blue"
                    style={{ marginTop: "0.2rem" }}
                  >
                    {guide.resources} curso
                  </span>
                </div>
              </div>
              <p
                style={{
                  fontFamily: "Poppins, sans-serif",
                  fontSize: "0.83rem",
                  color: "rgba(255,255,255,0.55)",
                  lineHeight: 1.65,
                  margin: "0 0 1rem",
                }}
              >
                {guide.description}
              </p>
              <div
                style={{
                  fontFamily: "Rajdhani, sans-serif",
                  fontSize: "0.75rem",
                  color: "rgba(255,255,255,0.35)",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  marginBottom: "0.75rem",
                }}
              >
                {guide.level}
              </div>

              {expanded === index && (
                <div
                  style={{
                    marginTop: "1rem",
                    borderTop: "1px solid rgba(13,110,253,0.12)",
                    paddingTop: "1rem",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.5rem",
                    }}
                  >
                    {guide.steps.map((step, stepIndex) => (
                      <div
                        key={step}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "0.75rem",
                        }}
                      >
                        <div
                          style={{
                            width: 22,
                            height: 22,
                            borderRadius: "50%",
                            background: `${guide.color}18`,
                            border: `1px solid ${guide.color}44`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                          }}
                        >
                          <span
                            style={{
                              fontFamily: "Orbitron, sans-serif",
                              fontSize: "0.6rem",
                              color: guide.color,
                            }}
                          >
                            {stepIndex + 1}
                          </span>
                        </div>
                        <span
                          style={{
                            fontFamily: "Poppins, sans-serif",
                            fontSize: "0.82rem",
                            color: "rgba(255,255,255,0.7)",
                          }}
                        >
                          {step}
                        </span>
                      </div>
                    ))}
                  </div>
                  <a
                    href={guide.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                    onClick={(event) => event.stopPropagation()}
                    style={{
                      width: "100%",
                      justifyContent: "center",
                      marginTop: "1.25rem",
                      fontSize: "0.82rem",
                    }}
                  >
                    Ir al curso →
                  </a>
                </div>
              )}

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  marginTop: expanded === index ? 0 : "0.5rem",
                }}
              >
                <span
                  style={{
                    fontFamily: "Rajdhani, sans-serif",
                    fontSize: "0.8rem",
                    color: guide.color,
                  }}
                >
                  {expanded === index ? "▲ Colapsar" : "▼ Ver roadmap"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const institutionalBenefits = [
  {
    name: "GitHub Student Developer Pack",
    desc: "Herramientas y recursos seleccionados para estudiantes desarrolladores.",
    icon: "🐙",
    category: "Desarrollo",
  },
  {
    name: "GitHub Copilot",
    desc: "Asistencia de IA para escribir y entender código.",
    icon: "🤖",
    category: "Desarrollo",
  },
  {
    name: "JetBrains",
    desc: "IDEs profesionales como IntelliJ IDEA, PyCharm, WebStorm y más.",
    icon: "💡",
    category: "Desarrollo",
  },
  {
    name: "Microsoft Azure for Students",
    desc: "Servicios cloud de Microsoft para aprender y crear proyectos.",
    icon: "☁️",
    category: "Cloud",
  },
  {
    name: "AWS Educate / AWS Academy",
    desc: "Cursos y laboratorios para aprender servicios de AWS.",
    icon: "🌐",
    category: "Cloud",
  },
  {
    name: "Google Cloud for Students",
    desc: "Recursos de Google Cloud para proyectos y aprendizaje.",
    icon: "☁️",
    category: "Cloud",
  },
  {
    name: "Oracle Cloud",
    desc: "Servicios cloud y recursos de Oracle Free Tier.",
    icon: "🔶",
    category: "Cloud",
  },
  {
    name: "Heroku",
    desc: "Plataforma para desplegar aplicaciones web.",
    icon: "🟣",
    category: "Cloud",
  },
  {
    name: "DigitalOcean",
    desc: "Infraestructura cloud para alojar proyectos.",
    icon: "💧",
    category: "Cloud",
  },
  {
    name: "MongoDB Atlas",
    desc: "Base de datos cloud para tus aplicaciones.",
    icon: "🍃",
    category: "Datos",
  },
  {
    name: "Datadog",
    desc: "Monitoreo y observabilidad de aplicaciones.",
    icon: "🐶",
    category: "Datos",
  },
  {
    name: "Sentry",
    desc: "Seguimiento de errores y rendimiento de software.",
    icon: "🔎",
    category: "Desarrollo",
  },
  {
    name: "Figma",
    desc: "Diseño colaborativo de interfaces y prototipos.",
    icon: "🎨",
    category: "Diseño",
  },
  {
    name: "Autodesk",
    desc: "Herramientas como Fusion 360, AutoCAD, Maya y 3ds Max.",
    icon: "📐",
    category: "Diseño",
  },
  {
    name: "Unity",
    desc: "Motor para crear videojuegos y experiencias interactivas.",
    icon: "🎮",
    category: "Diseño",
  },
  {
    name: "Notion",
    desc: "Organización de notas, documentos y proyectos.",
    icon: "📝",
    category: "Productividad",
  },
  {
    name: "Microsoft 365",
    desc: "Word, Excel, PowerPoint, Teams y OneDrive.",
    icon: "📚",
    category: "Productividad",
  },
  {
    name: "Tableau",
    desc: "Visualización y análisis de datos.",
    icon: "📊",
    category: "Datos",
  },
  {
    name: "MATLAB / Simulink",
    desc: "Cálculo técnico, simulación y análisis científico.",
    icon: "📈",
    category: "Datos",
  },
  {
    name: "Postman",
    desc: "Pruebas y documentación de APIs.",
    icon: "📮",
    category: "Desarrollo",
  },
  {
    name: "Docker / Docker Hub",
    desc: "Contenedores para crear y distribuir aplicaciones.",
    icon: "🐳",
    category: "Desarrollo",
  },
  {
    name: "GitLab",
    desc: "Repositorio de código y herramientas DevOps.",
    icon: "🦊",
    category: "Desarrollo",
  },
  {
    name: "Insomnia",
    desc: "Cliente para probar y organizar APIs.",
    icon: "💤",
    category: "Desarrollo",
  },
  {
    name: "Paw",
    desc: "Herramienta para diseñar y probar APIs.",
    icon: "🐾",
    category: "Desarrollo",
  },
  {
    name: "CrowdSec",
    desc: "Protección colaborativa frente a amenazas.",
    icon: "🛡️",
    category: "Seguridad",
  },
  {
    name: "Shodan",
    desc: "Motor de búsqueda para dispositivos conectados.",
    icon: "🔭",
    category: "Seguridad",
  },
  {
    name: "Hack The Box",
    desc: "Laboratorios prácticos de ciberseguridad.",
    icon: "🧩",
    category: "Seguridad",
  },
  {
    name: "TryHackMe",
    desc: "Rutas guiadas para aprender ciberseguridad.",
    icon: "🔐",
    category: "Seguridad",
  },
  {
    name: "Namecheap",
    desc: "Dominios y servicios web para proyectos.",
    icon: "🌍",
    category: "Web",
  },
  {
    name: "Name.com",
    desc: "Registro de dominios y servicios web.",
    icon: "🔗",
    category: "Web",
  },
  {
    name: "Porkbun",
    desc: "Dominios y herramientas para tu presencia web.",
    icon: "🌐",
    category: "Web",
  },
  {
    name: "Adobe Creative Cloud",
    desc: "Photoshop, Illustrator, Premiere, XD y más.",
    icon: "🅰️",
    category: "Diseño",
  },
  {
    name: "Canva Pro",
    desc: "Diseño de presentaciones y piezas visuales.",
    icon: "✨",
    category: "Diseño",
  },
  {
    name: "Miro",
    desc: "Pizarras colaborativas para equipos y clases.",
    icon: "🗺️",
    category: "Productividad",
  },
  {
    name: "Lucidchart",
    desc: "Diagramas y flujos de trabajo visuales.",
    icon: "🔀",
    category: "Productividad",
  },
  {
    name: "Draw.io",
    desc: "Diagramas y esquemas para tus proyectos.",
    icon: "✏️",
    category: "Productividad",
  },
  {
    name: "Termius",
    desc: "Acceso remoto y gestión de servidores por SSH.",
    icon: "⌨️",
    category: "Desarrollo",
  },
  {
    name: "DataCamp",
    desc: "Cursos prácticos de datos, IA y programación.",
    icon: "🏕️",
    category: "Aprendizaje",
  },
  {
    name: "Educative",
    desc: "Cursos interactivos para aprender tecnología.",
    icon: "📖",
    category: "Aprendizaje",
  },
  {
    name: "Frontend Masters",
    desc: "Cursos avanzados de desarrollo web.",
    icon: "🖥️",
    category: "Aprendizaje",
  },
  {
    name: "Pluralsight",
    desc: "Formación tecnológica y rutas de habilidades.",
    icon: "🎓",
    category: "Aprendizaje",
  },
  {
    name: "Coursera",
    desc: "Cursos y certificaciones de universidades.",
    icon: "🏛️",
    category: "Aprendizaje",
  },
  {
    name: "One Month",
    desc: "Cursos cortos para aprender habilidades digitales.",
    icon: "🗓️",
    category: "Aprendizaje",
  },
  {
    name: "Skillshare",
    desc: "Clases creativas y profesionales en línea.",
    icon: "✍️",
    category: "Aprendizaje",
  },
  {
    name: "Apple Education Store",
    desc: "Beneficios educativos en productos Apple.",
    icon: "🍎",
    category: "Descuentos",
  },
  {
    name: "Spotify",
    desc: "Beneficios para estudiantes en música y podcasts.",
    icon: "🎵",
    category: "Descuentos",
  },
  {
    name: "Apple Music",
    desc: "Beneficios para estudiantes en Apple Music.",
    icon: "🎧",
    category: "Descuentos",
  },
  {
    name: "YouTube Premium",
    desc: "Beneficios para estudiantes en YouTube Premium.",
    icon: "▶️",
    category: "Descuentos",
  },
]

const benefitCategoryStyles: Record<string, {
  color: string
  background: string
  border: string
}> = {
  Desarrollo: {
    color: "#34d399",
    background: "rgba(16,185,129,0.12)",
    border: "rgba(16,185,129,0.35)",
  },

  Cloud: {
    color: "#38bdf8",
    background: "rgba(14,165,233,0.12)",
    border: "rgba(14,165,233,0.35)",
  },

  Datos: {
    color: "#a78bfa",
    background: "rgba(139,92,246,0.12)",
    border: "rgba(139,92,246,0.35)",
  },

  Diseño: {
    color: "#f472b6",
    background: "rgba(236,72,153,0.12)",
    border: "rgba(236,72,153,0.35)",
  },

  Productividad: {
    color: "#60a5fa",
    background: "rgba(59,130,246,0.12)",
    border: "rgba(59,130,246,0.35)",
  },

  Seguridad: {
    color: "#fb923c",
    background: "rgba(249,115,22,0.12)",
    border: "rgba(249,115,22,0.35)",
  },

  Web: {
    color: "#2dd4bf",
    background: "rgba(20,184,166,0.12)",
    border: "rgba(20,184,166,0.35)",
  },

  Aprendizaje: {
    color: "#facc15",
    background: "rgba(234,179,8,0.12)",
    border: "rgba(234,179,8,0.35)",
  },

  Descuentos: {
    color: "#fb7185",
    background: "rgba(244,63,94,0.12)",
    border: "rgba(244,63,94,0.35)",
  },
}

/**
 * Descripcion:
 * Muestra los beneficios y permite filtrarlos por categoria.
 *
 * Retorno:
 * Devuelve la seccion de beneficios.
 */
export function Beneficios() {
  const [catFilter, setCatFilter] = useState("Todos")

  const cats = [
    "Todos",
    ...Array.from(
      new Set(institutionalBenefits.map((benefit) => benefit.category)),
    ),
  ]

  const filtered = institutionalBenefits.filter(
    (benefit) => catFilter === "Todos" || benefit.category === catFilter,
  )

  return (
    <section
      id="beneficios"
      style={{ padding: "6rem 1.5rem", background: "#0a1220" }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div className="section-label">Correo institucional</div>
        <h2
          style={{
            fontFamily: "Orbitron, sans-serif",
            fontWeight: 700,
            fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
            marginBottom: "0.5rem",
          }}
        >
          Beneficios del{" "}
          <span className="gradient-text">correo institucional</span>
        </h2>
        <p
          style={{
            color: "rgba(255,255,255,0.5)",
            marginBottom: "2rem",
            fontFamily: "Poppins, sans-serif",
            fontSize: "0.9rem",
          }}
        >
          Explorá herramientas, plataformas y descuentos que podés consultar con
          tu correo institucional.
        </p>

        <div
          style={{
            display: "flex",
            gap: "0.6rem",
            flexWrap: "wrap",
            marginBottom: "1.75rem",
          }}
        >
          {cats.map((c) => {
            const style = benefitCategoryStyles[c] ?? {
              color: "#5ca0ff",
              background: "rgba(13,110,253,0.15)",
              border: "rgba(13,110,253,0.35)",
            }

            return (
              <button
                key={c}
                onClick={() => setCatFilter(c)}
                style={{
                  fontFamily: "Rajdhani, sans-serif",
                  fontWeight: 600,
                  fontSize: "0.8rem",

                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                  padding: "0.35rem 0.9rem",

                  borderRadius: 8,
                  border: "1.5px solid",
                  cursor: "pointer",
                  transition: "all 0.2s",

                  borderColor:
                    catFilter === c ? style.border : "rgba(255,255,255,0.12)",

                  background:
                    catFilter === c ? style.background : "transparent",

                  color:
                    catFilter === c ? style.color : "rgba(255,255,255,0.5)",
                }}
              >
                {c}
              </button>
            )
          })}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "1.1rem",
          }}
        >
          {filtered.map((benefit) => (
            <div
              key={benefit.name}
              className="card-cdi"
              style={{ padding: "1.5rem" }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: "1rem",
                }}
              >
                <div style={{ fontSize: "2rem" }}>{benefit.icon}</div>
                <span
                  className="badge"
                  style={{
                    color: benefitCategoryStyles[benefit.category].color,
                    background:
                      benefitCategoryStyles[benefit.category].background,
                    border: `1px solid ${benefitCategoryStyles[benefit.category].border}`,
                  }}
                >
                  {benefit.category}
                </span>
              </div>
              <h3
                style={{
                  fontFamily: "Rajdhani, sans-serif",
                  fontWeight: 700,
                  fontSize: "1.1rem",
                  margin: "0 0 0.4rem",
                  color: "#fff",
                }}
              >
                {benefit.name}
              </h3>
              <p
                style={{
                  fontFamily: "Poppins, sans-serif",
                  fontSize: "0.8rem",
                  color: "rgba(255,255,255,0.5)",
                  lineHeight: 1.65,
                  margin: "0 0 1rem",
                }}
              >
                {benefit.desc}
              </p>
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  alignItems: "center",
                }}
              >
                <button
                  type="button"
                  className="btn-outline"
                  style={{ fontSize: "0.75rem", padding: "0.35rem 0.75rem" }}
                >
                  Ver beneficio →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const proyectos = [
  {
    id: 1,
    title: "EduTrack UCA",
    desc: "Plataforma para seguimiento de avance académico con dashboards y alertas inteligentes para estudiantes y tutores.",
    stack: ["React", "Node.js", "MongoDB"],
    category: "Web App",
    author: "Equipo Alpha CDI",
    stars: 87,
    img: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=500&h=300&fit=crop&auto=format",
  },

  {
    id: 2,
    title: "CyberShield Scanner",
    desc: "Herramienta de análisis de vulnerabilidades para aplicaciones web, con reportes automatizados en PDF.",
    stack: ["Python", "FastAPI", "SQLite"],
    category: "Seguridad",
    author: "Nicole & Marcos",
    stars: 64,
    img: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=500&h=300&fit=crop&auto=format",
  },

  {
    id: 3,
    title: "FlowML",
    desc: "Dashboard interactivo para entrenar y visualizar modelos de ML sin escribir código, ideal para principiantes.",
    stack: ["Vue.js", "Python", "Scikit-learn"],
    category: "IA / ML",
    author: "Sebastián Morales",
    stars: 112,
    img: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=500&h=300&fit=crop&auto=format",
  },

  {
    id: 4,
    title: "Campus Connect",
    desc: "Red social universitaria para conectar estudiantes por intereses, materias y búsqueda de equipo de proyecto.",
    stack: ["Flutter", "Firebase", "Dart"],
    category: "Mobile",
    author: "Valentina & Bruno",
    stars: 93,
    img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=500&h=300&fit=crop&auto=format",
  },

  {
    id: 5,
    title: "InfraBot",
    desc: "Bot de Telegram para monitoreo de servidores con alertas en tiempo real, logs y métricas de rendimiento.",
    stack: ["Python", "Telegram API", "Docker"],
    category: "DevOps",
    author: "Tomás Gutiérrez",
    stars: 56,
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=500&h=300&fit=crop&auto=format",
  },

  {
    id: 6,
    title: "ARCampus",
    desc: "App de realidad aumentada para navegar el campus universitario con información en tiempo real de aulas y eventos.",
    stack: ["Unity", "AR Foundation", "C#"],
    category: "AR / VR",
    author: "Equipo Beta CDI",
    stars: 78,
    img: "https://images.unsplash.com/photo-1504384764586-bb4cdc1707b0?w=500&h=300&fit=crop&auto=format",
  },
]

const categoryColor: Record<string, string> = {
  "Web App": "badge-blue",
  Seguridad: "badge-orange",
  "IA / ML": "badge-violet",

  Mobile: "badge-cyan",
  DevOps: "badge-green",
  "AR / VR": "badge-violet",
}

/**
 * Descripcion:
 * Muestra los proyectos creados por la comunidad.
 *
 * Retorno:
 * Devuelve la seccion de proyectos.
 */
export function Proyectos() {
  return (
    <section
      id="proyectos"
      style={{ padding: "6rem 1.5rem", background: "#0b0f1a" }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div className="section-label">Innovación CDI</div>
        <h2
          style={{
            fontFamily: "Orbitron, sans-serif",
            fontWeight: 700,
            fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
            marginBottom: "0.5rem",
          }}
        >
          Showcase de <span className="gradient-text">Proyectos</span>
        </h2>
        <p
          style={{
            color: "rgba(255,255,255,0.5)",
            marginBottom: "2.5rem",
            fontFamily: "Poppins, sans-serif",
            fontSize: "0.9rem",
          }}
        >
          Proyectos construidos por los miembros de la comunidad CDI
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {proyectos.map((p) => (
            <div key={p.id} className="card-cdi" style={{ overflow: "hidden" }}>
              <div
                style={{
                  height: 170,
                  background: `url(${p.img}) center/cover`,
                  backgroundColor: "#0f1c30",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, rgba(10,18,32,0.95) 0%, transparent 60%)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    top: "0.75rem",
                    right: "0.75rem",
                  }}
                >
                  <span className={`badge ${categoryColor[p.category]}`}>
                    {p.category}
                  </span>
                </div>
              </div>
              <div style={{ padding: "1.25rem" }}>
                <h3
                  style={{
                    fontFamily: "Rajdhani, sans-serif",
                    fontWeight: 700,
                    fontSize: "1.15rem",
                    margin: "0 0 0.4rem",
                    color: "#fff",
                  }}
                >
                  {p.title}
                </h3>
                <p
                  style={{
                    fontFamily: "Poppins, sans-serif",
                    fontSize: "0.8rem",
                    color: "rgba(255,255,255,0.5)",
                    lineHeight: 1.65,
                    margin: "0 0 0.75rem",
                  }}
                >
                  {p.desc}
                </p>
                <div
                  style={{
                    display: "flex",
                    gap: "0.4rem",
                    flexWrap: "wrap",
                    marginBottom: "1rem",
                  }}
                >
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      style={{
                        fontFamily: "Rajdhani, sans-serif",
                        fontSize: "0.7rem",
                        padding: "0.1rem 0.5rem",
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        borderRadius: 6,
                        color: "rgba(255,255,255,0.55)",
                        letterSpacing: "0.04em",
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: "Poppins, sans-serif",
                        fontSize: "0.72rem",
                        color: "rgba(255,255,255,0.35)",
                      }}
                    >
                      {p.author}
                    </div>
                    <div
                      style={{
                        fontFamily: "Rajdhani, sans-serif",
                        fontSize: "0.8rem",
                        color: "#fbbf24",
                      }}
                    >
                      ★ {p.stars}
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <button
                      className="btn-outline"
                      style={{ fontSize: "0.75rem", padding: "0.35rem 0.7rem" }}
                    >
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                      </svg>
                      GitHub
                    </button>
                    <button
                      className="btn-primary"
                      style={{ fontSize: "0.75rem", padding: "0.35rem 0.7rem" }}
                    >
                      Demo →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
          <button className="btn-outline">Ver todos los proyectos</button>
        </div>
      </div>
    </section>
  )
}

/**
 * Descripcion:
 * Invita a las personas a contactar al club.
 *
 * Retorno:
 * Devuelve la seccion de contacto.
 */
export function JoinCTA() {
  return (
    <section
      id="contacto"
      style={{
        padding: "6rem 1.5rem",
        background: "#0a1220",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(13,110,253,0.08) 0%, transparent 70%)",
        }}
      />
      <div
        style={{
          maxWidth: 700,
          margin: "0 auto",
          textAlign: "center",
          position: "relative",
          zIndex: 1,
        }}
      >
        <h2
          style={{
            fontFamily: "Orbitron, sans-serif",
            fontWeight: 800,
            fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
            marginBottom: "1rem",
            lineHeight: 1.15,
          }}
        >
          ¿Listo para{" "}
          <span className="gradient-text">
            conectar, desarrollar e innovar?
          </span>
        </h2>
        <p
          style={{
            fontFamily: "Poppins, sans-serif",
            color: "rgba(255,255,255,0.6)",
            fontSize: "1rem",
            lineHeight: 1.75,
            marginBottom: "2rem",
          }}
        >
          Sumate a la comunidad tecnológica de la Universidad Católica y accedé
          a todos los recursos, eventos, pasantías y beneficios exclusivos para
          estudiantes de informática.
        </p>
        <div
          style={{
            display: "flex",
            gap: "1rem",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <a
            href="mailto:clubdeinformatica.cdi@gmail.com"
            className="btn-primary"
            style={{ fontSize: "0.95rem" }}
          >
            Unirse al Club CDI
          </a>
          <a
            href="https://www.instagram.com/clubdeinformatica_uc?igsh=MWdwN3d1bXdyMG1ueQ=="
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
            style={{ fontSize: "0.95rem" }}
          >
            Seguirnos en Instagram
          </a>
        </div>
      </div>
    </section>
  )
}

/**
 * Descripcion:
 * Muestra los enlaces y datos finales de la web.
 *
 * Retorno:
 * Devuelve el pie de pagina.
 */
export function Footer() {
  const links = {
    Recursos: [
      { label: "Apuntes", href: "/apuntes" },

      { label: "Guías de Aprendizaje", href: "/guias" },

      { label: "Beneficios & Licencias", href: "/beneficios" },

      { label: "Proyectos", href: "/proyectos" },
    ],

    Comunidad: [
      { label: "Noticias", href: "/noticias" },

      { label: "Eventos", href: "/eventos" },

      { label: "Galería", upcoming: true },

      { label: "Bolsa de Pasantías", href: "/pasantias" },
    ],

    Club: [
      { label: "Quiénes somos", upcoming: true },

      { label: "Unirse al CDI", href: "/#contacto" },

      { label: "Reglamento", upcoming: true },
    ],
  }

  return (
    <footer
      style={{
        background: "#050c18",
        borderTop: "1px solid rgba(13,110,253,0.12)",
        padding: "4rem 1.5rem 2rem",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1fr",
            gap: "3rem",
            marginBottom: "3rem",
          }}
        >
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                marginBottom: "1.25rem",
              }}
            >
              <img
                src={cdiLogoImg}
                alt="Identidad visual CDI"
                style={{
                  width: 58,
                  height: 58,
                  objectFit: "contain",
                  mixBlendMode: "lighten",
                }}
              />
              <div>
                <div
                  style={{
                    fontFamily: "Orbitron, sans-serif",
                    fontWeight: 700,
                    fontSize: "1.1rem",
                    background: "linear-gradient(90deg,#0d6efd,#6e40f2)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  CDI
                </div>
                <div
                  style={{
                    fontFamily: "Rajdhani, sans-serif",
                    fontSize: "0.62rem",
                    letterSpacing: "0.15em",
                    color: "rgba(255,255,255,0.35)",
                    textTransform: "uppercase",
                  }}
                >
                  Club de Informática UCA
                </div>
              </div>
            </div>
            <p
              style={{
                fontFamily: "Poppins, sans-serif",
                fontSize: "0.83rem",
                color: "rgba(255,255,255,0.4)",
                lineHeight: 1.75,
                maxWidth: 280,
                margin: "0 0 1.5rem",
              }}
            >
              Compilando el futuro de la informática. La comunidad estudiantil
              creada por y para futuros desarrolladores, ingenieros y creadores.
            </p>
            <div style={{ display: "flex", gap: "0.75rem" }}>
              {[
                {
                  label: "Instagram",
                  href: "https://www.instagram.com/clubdeinformatica_uc?igsh=MWdwN3d1bXdyMG1ueQ==",
                  icon: (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  ),
                },

                {
                  label: "Gmail",
                  href: "mailto:clubdeinformatica.cdi@gmail.com",
                  icon: (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="m22 7-10 6L2 7" />
                    </svg>
                  ),
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.label === "Gmail" ? undefined : "_blank"}
                  rel={s.label === "Gmail" ? undefined : "noopener noreferrer"}
                  aria-label={s.label}
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 8,
                    border: "1px solid rgba(13,110,253,0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "rgba(255,255,255,0.5)",
                    transition: "all 0.2s",
                    textDecoration: "none",
                  }}
                  onMouseEnter={(e) => {
                    ;(e.currentTarget as HTMLElement).style.borderColor =
                      "#0d6efd"
                    ;(e.currentTarget as HTMLElement).style.color = "#0d6efd"
                    ;(e.currentTarget as HTMLElement).style.background =
                      "rgba(13,110,253,0.1)"
                  }}
                  onMouseLeave={(e) => {
                    ;(e.currentTarget as HTMLElement).style.borderColor =
                      "rgba(13,110,253,0.2)"
                    ;(e.currentTarget as HTMLElement).style.color =
                      "rgba(255,255,255,0.5)"
                    ;(e.currentTarget as HTMLElement).style.background =
                      "transparent"
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {Object.entries(links).map(([cat, items]) => (
            <div key={cat}>
              <div
                style={{
                  fontFamily: "Orbitron, sans-serif",
                  fontWeight: 600,
                  fontSize: "0.7rem",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "#0d6efd",
                  marginBottom: "1.25rem",
                }}
              >
                {cat}
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.65rem",
                }}
              >
                {items.map((item) =>
                  item.href ? (
                    <a
                      key={item.label}
                      href={item.href}
                      style={{
                        fontFamily: "Poppins, sans-serif",
                        fontSize: "0.83rem",
                        color: "rgba(255,255,255,0.45)",
                        textDecoration: "none",
                        transition: "color 0.2s",
                      }}
                      onMouseEnter={(e) =>
                        ((e.currentTarget as HTMLElement).style.color = "#fff")
                      }
                      onMouseLeave={(e) =>
                        ((e.currentTarget as HTMLElement).style.color =
                          "rgba(255,255,255,0.45)")
                      }
                    >
                      {item.label}
                    </a>
                  ) : (
                    <span
                      key={item.label}
                      title="Próximamente"
                      style={{
                        fontFamily: "Poppins, sans-serif",
                        fontSize: "0.83rem",
                        color: "rgba(255,255,255,0.25)",
                        cursor: "default",
                      }}
                    >
                      {item.label}
                    </span>
                  ),
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="divider-gradient" style={{ marginBottom: "1.5rem" }} />

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <div
            style={{
              fontFamily: "Poppins, sans-serif",
              fontSize: "0.78rem",
              color: "rgba(255,255,255,0.3)",
            }}
          >
            © 2026 Club de Informática UCA · Todos los derechos reservados
          </div>
          <div
            style={{
              fontFamily: "Rajdhani, sans-serif",
              fontSize: "0.78rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            <span style={{ color: "rgba(255,255,255,0.3)" }}>Hecho por </span>
            <span className="gradient-text" style={{ fontWeight: 700 }}>
              Thomas Basualdo
            </span>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          footer > div > div[style*="grid-template-columns: 2fr"] { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          footer > div > div[style*="grid-template-columns: 2fr"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  )
}
