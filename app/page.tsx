'use client'

import { useState } from 'react'
import { BotonAtras } from '@/components/boton-atras'
import { CapCarta } from '@/components/cap-carta'
import { CapNotitas } from '@/components/cap-notitas'
import { CapPolaroid } from '@/components/cap-polaroid'
import { CapSobre } from '@/components/cap-sobre'
import { CapTarjetas } from '@/components/cap-tarjetas'
import { Particulas } from '@/components/particulas'
import { Tocadiscos } from '@/components/tocadiscos'
import { FOTOS } from '@/lib/carta-data'

type Capitulo = 'sobre' | 'tarjetas' | 'polaroid' | 'notitas' | 'carta'

export default function Page() {
  /**
   * Pila de navegación: "atrás" solo saca el último capítulo.
   * Cada vista se vuelve a montar al navegar (key), así nunca queda estado
   * viejo pegado y volver hasta la portada siempre funciona.
   */
  const [pila, setPila] = useState<Capitulo[]>(['sobre'])
  const [fotosReveladas, setFotosReveladas] = useState(0)

  const actual = pila[pila.length - 1]
  const claveVista = `${actual}-${pila.length}`
  const esNoche = actual === 'carta'

  const ir = (c: Capitulo) => {
    setPila((p) => [...p, c])
    window.scrollTo({ top: 0 })
  }

  const atras = () => {
    setPila((p) => (p.length > 1 ? p.slice(0, -1) : p))
    window.scrollTo({ top: 0 })
  }

  return (
    <main
      className={`relative min-h-dvh overflow-x-hidden transition-colors duration-700 ${
        esNoche ? 'bg-primary' : 'paper-texture bg-background'
      }`}
    >
      {!esNoche && <Particulas tema="crema" cantidad={24} />}

      {actual !== 'sobre' && <BotonAtras onClick={atras} oscuro={esNoche} />}

      <div key={claveVista} className="relative z-10">
        {actual === 'sobre' && <CapSobre onAbrir={() => ir('tarjetas')} />}
        {actual === 'tarjetas' && <CapTarjetas onSiguiente={() => ir('polaroid')} />}
        {actual === 'polaroid' && (
          <CapPolaroid
            reveladas={fotosReveladas}
            onRevelar={() => setFotosReveladas((n) => Math.min(n + 1, FOTOS.length))}
            onSiguiente={() => ir('notitas')}
          />
        )}
        {actual === 'notitas' && <CapNotitas onSiguiente={() => ir('carta')} />}
        {actual === 'carta' && <CapCarta />}
      </div>

      <Tocadiscos mostrarInvitacion={actual === 'sobre'} />
    </main>
  )
}
