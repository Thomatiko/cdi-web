import PageLayout from "../PageLayout"

import { Noticias } from "../SiteSections"

/**
 * Descripcion:
 * Muestra la pagina de noticias dentro de la estructura comun.
 *
 * Retorno:
 * Devuelve la pagina de noticias.
 */
export default function NoticiasPage() {
  return (
    <PageLayout>
      <Noticias />
    </PageLayout>
  )
}
