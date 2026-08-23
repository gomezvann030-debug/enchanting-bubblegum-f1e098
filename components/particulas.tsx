'use client'

import { useMemo } from 'react'

type Props = {
  /** 'crema' para los capítulos claros, 'noche' para la carta final */
  tema?: 'crema' | 'noche'
  cantidad?: number
}

type Particula = {
  left: number
  delay: number
  duration: number
  size: number
  driftX: number
  opacity: number
  tipo: 'estrella' | 'corazon' | 'burbuja'
}

/** Estrellas, corazoncitos y burbujas flotando muy despacio de fondo. */
export function Particulas({ tema = 'crema', cantidad = 26 }: Props) {
  const particulas = useMemo<Particula[]>(() => {
    const tipos: Particula['tipo'][] = ['estrella', 'corazon', 'burbuja']
    return Array.from({ length: cantidad }, (_, i) => {
      // Distribución pseudoaleatoria estable (sin hidratación desalineada)
      const r = (n: number) => ((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1
      return {
        left: r(1) * 100,
        delay: r(2) * 22,
        duration: 20 + r(3) * 22,
        size: 8 + r(4) * 16,
        driftX: (r(5) - 0.5) * 90,
        opacity: 0.3 + r(6) * 0.5,
        tipo: tipos[i % 3],
      }
    })
  }, [cantidad])

  const color =
    tema === 'noche'
      ? { estrella: '#FFD21C', corazon: '#FF5E91', burbuja: 'rgba(94,227,220,0.5)' }
      : { estrella: '#FFD21C', corazon: '#E71D45', burbuja: 'rgba(7,159,154,0.25)' }

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {particulas.map((p, i) => (
        <span
          key={i}
          className="absolute bottom-0 block"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            animation: `drift-up ${p.duration}s linear ${p.delay}s infinite`,
            ['--drift-x' as string]: `${p.driftX}px`,
            ['--peak-opacity' as string]: `${p.opacity}`,
          }}
        >
          {p.tipo === 'estrella' && (
            <svg viewBox="0 0 24 24" fill={color.estrella} className="h-full w-full">
              <path d="M12 1.6l2.9 6.4 6.9.7-5.2 4.6 1.5 6.8L12 16.6l-6.1 3.5 1.5-6.8L2.2 8.7l6.9-.7z" />
            </svg>
          )}
          {p.tipo === 'corazon' && (
            <svg viewBox="0 0 32 29.6" fill={color.corazon} className="h-full w-full">
              <path d="M23.6 0c-3.4 0-6.3 2.7-7.6 5.6C14.7 2.7 11.8 0 8.4 0 3.8 0 0 3.8 0 8.4c0 9.4 9.5 11.9 16 21.2 6.1-9.3 16-12.1 16-21.2C32 3.8 28.2 0 23.6 0z" />
            </svg>
          )}
          {p.tipo === 'burbuja' && (
            <span
              className="block h-full w-full rounded-full"
              style={{
                background: color.burbuja,
                boxShadow: 'inset 0 0 6px rgba(255,255,255,0.8)',
              }}
            />
          )}
        </span>
      ))}
    </div>
  )
}

/** Lluvia de corazones y estrellas para los momentos grandes. */
export function LluviaDeAmor({ activa, intensidad = 34 }: { activa: boolean; intensidad?: number }) {
  const piezas = useMemo(() => {
    return Array.from({ length: intensidad }, (_, i) => {
      const r = (n: number) => ((Math.sin(i * 45.233 + n * 91.7) * 21374.1) % 1 + 1) % 1
      return {
        left: r(1) * 100,
        delay: r(2) * 5,
        duration: 4.5 + r(3) * 5,
        size: 12 + r(4) * 22,
        driftX: (r(5) - 0.5) * 130,
        estrella: i % 3 === 0,
      }
    })
  }, [intensidad])

  if (!activa) return null

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      {piezas.map((p, i) => (
        <span
          key={i}
          className="absolute top-0 block"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            animation: `fall-down ${p.duration}s linear ${p.delay}s infinite`,
            ['--drift-x' as string]: `${p.driftX}px`,
          }}
        >
          {p.estrella ? (
            <svg viewBox="0 0 24 24" fill="#FFD21C" className="h-full w-full">
              <path d="M12 1.6l2.9 6.4 6.9.7-5.2 4.6 1.5 6.8L12 16.6l-6.1 3.5 1.5-6.8L2.2 8.7l6.9-.7z" />
            </svg>
          ) : (
            <svg viewBox="0 0 32 29.6" fill="#FF5E91" className="h-full w-full">
              <path d="M23.6 0c-3.4 0-6.3 2.7-7.6 5.6C14.7 2.7 11.8 0 8.4 0 3.8 0 0 3.8 0 8.4c0 9.4 9.5 11.9 16 21.2 6.1-9.3 16-12.1 16-21.2C32 3.8 28.2 0 23.6 0z" />
            </svg>
          )}
        </span>
      ))}
    </div>
  )
}
