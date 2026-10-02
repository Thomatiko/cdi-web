import PageLayout from "../PageLayout"

import { Apuntes } from "../SiteSections"

/**
 * Descripcion:
 * Muestra la pagina de apuntes dentro de la estructura comun.
 *
 * Retorno:
 * Devuelve la pagina de apuntes.
 */
export default function ApuntesPage() {
  return (
    <PageLayout>
      <Apuntes />
    </PageLayout>
  )
}
