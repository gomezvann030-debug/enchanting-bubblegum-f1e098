'use client'

import { useEffect, useRef, useState } from 'react'
import { CARTA } from '@/lib/carta-data'
import { LluviaDeAmor, Particulas } from '@/components/particulas'

/**
 * CAPÍTULO 5 · Carta final.
 * Fondo turquesa profundo, pergamino que se desenrolla y final cinematográfico.
 */
export function CapCarta() {
  const [final, setFinal] = useState(false)
  const finalRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const mostrarFinal = window.setTimeout(() => setFinal(true), 4300)
    const bajar = window.setTimeout(() => {
      window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' })
    }, 1200)
    return () => {
      window.clearTimeout(mostrarFinal)
      window.clearTimeout(bajar)
    }
  }, [])

  useEffect(() => {
    if (!final) return
    const bajarAlFinal = window.setTimeout(() => {
      finalRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 180)
    return () => window.clearTimeout(bajarAlFinal)
  }, [final])

  return (
    <section className="relative flex min-h-dvh flex-col items-center gap-10 bg-primary px-5 pb-24 pt-20">
      <Particulas tema="noche" cantidad={30} />
      <LluviaDeAmor activa intensidad={52} />

      {/* Pergamino */}
      <article
        className="paper-texture anim-curtain relative z-10 w-full max-w-xl rounded-lg border-4 border-accent bg-card px-6 py-10 shadow-2xl sm:px-10"
        style={{
          backgroundImage:
            'linear-gradient(180deg, rgba(246,196,83,0.14) 0%, transparent 12%, transparent 88%, rgba(246,196,83,0.14) 100%)',
        }}
      >
        {/* Rodillos del pergamino */}
        <span
          aria-hidden="true"
          className="absolute -left-3 -right-3 top-0 h-4 rounded-full bg-wine shadow-lg"
        />
        <span
          aria-hidden="true"
          className="absolute -left-3 -right-3 bottom-0 h-4 rounded-full bg-wine shadow-lg"
        />

        <div className="flex flex-col gap-4">
          {CARTA.map((linea, i) => (
            <p
              key={i}
              className={`anim-rise text-pretty ${
                i === 0
                  ? 'font-serif text-4xl text-wine'
                  : i === CARTA.length - 1
                    ? 'font-serif text-3xl text-wine'
                    : 'font-sans text-[1.02rem] leading-relaxed text-foreground'
              }`}
              style={{ animationDelay: `${0.4 + i * 0.7}s` }}
            >
              {linea}
            </p>
          ))}
        </div>
      </article>

      {/* Final cinematográfico */}
      {final && (
        <footer ref={finalRef} className="anim-rise relative z-10 flex flex-col items-center gap-2 text-center">
          <p className="font-serif text-6xl text-accent drop-shadow-lg sm:text-7xl">Te amo</p>
          <p className="max-w-md font-hand text-xl leading-relaxed text-pretty text-secondary">
            Te amo mi niño lindo, hermoso, precioso, divino, celoso.
          </p>
          <p className="font-serif text-3xl text-secondary">Para Karoll y Francisco</p>
          <p className="max-w-md font-hand text-xl text-accent">
            por siempre y para siempre, muajaja ♡♡♡♡♡(¬◡¬)✧
          </p>
          <p className="mt-2 font-sans text-xs uppercase tracking-[0.3em] text-secondary/70">
            7 meses
          </p>
        </footer>
      )}
    </section>
  )
}
