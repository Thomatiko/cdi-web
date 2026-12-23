import PageLayout from "../PageLayout"

import { Colaboradores, Hero, JoinCTA } from "../SiteSections"

/**
 * Descripcion:
 * Muestra la pagina principal del club.
 *
 * Retorno:
 * Devuelve la pagina de inicio.
 */
export default function HomePage() {
  return (
    <PageLayout>
      <Hero />
      <div className="divider-gradient" />
      <JoinCTA />
      <div className="divider-gradient" />
      <Colaboradores />
    </PageLayout>
  )
}
