import type { ReactNode } from "react"

import { Footer, Navbar } from "./SiteSections"

/**
 * Descripcion:
 * Envuelve cada pagina con el menu y el pie de pagina.
 *
 * Parametros:
 * children - Contenido propio de la pagina.
 *
 * Retorno:
 * Devuelve la estructura comun de las paginas.
 */
export default function PageLayout({ children }: { children: ReactNode }) {
  return (
    <div style={{ minHeight: "100vh", background: "#0a1220" }}>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  )
}
