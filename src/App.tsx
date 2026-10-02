import ApuntesPage from "./pages/ApuntesPage"

import BeneficiosPage from "./pages/BeneficiosPage"

import EventosPage from "./pages/EventosPage"

import GuiasPage from "./pages/GuiasPage"

import HomePage from "./pages/HomePage"

import NoticiasPage from "./pages/NoticiasPage"

import PasantiasPage from "./pages/PasantiasPage"

import ProyectosPage from "./pages/ProyectosPage"

const pages = {
  "/apuntes": ApuntesPage,

  "/noticias": NoticiasPage,

  "/pasantias": PasantiasPage,

  "/eventos": EventosPage,

  "/guias": GuiasPage,

  "/beneficios": BeneficiosPage,

  "/proyectos": ProyectosPage,
}

/**
 * Descripcion:
 * Elige la pagina segun la direccion actual.
 *
 * Retorno:
 * Devuelve la pagina que corresponde mostrar.
 */
export default function App() {
  const Page =
    pages[(window.location.pathname as keyof typeof pages)] ?? HomePage

  return <Page />
}
