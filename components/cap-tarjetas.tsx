'use client'

import { useState } from 'react'
import { TARJETAS } from '@/lib/carta-data'

/**
 * CAPÍTULO 2 · Tarjetitas en forma de corazón.
 * Cada corazón se voltea al tocarlo y muestra el mensaje.
 * La última, al tocarla por segunda vez, lleva a la Polaroid.
 */
export function CapTarjetas({ onSiguiente }: { onSiguiente: () => void }) {
  const [volteadas, setVolteadas] = useState<Record<string, boolean>>({})
  const estilosTitulo = [
    'font-serif text-[1.75rem]',
    'font-hand text-[1.35rem] tracking-wide',
    'font-sans text-[0.95rem] font-semibold uppercase tracking-[0.14em]',
    'font-serif text-[1.55rem] italic',
  ]

  const tocar = (id: string, esUltima: boolean) => {
    if (esUltima && volteadas[id]) {
      onSiguiente()
      return
    }
    setVolteadas((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <section className="relative flex min-h-dvh flex-col items-center justify-center gap-8 px-5 py-20">
      <h2 className="anim-rise text-center font-hand text-4xl text-accent drop-shadow-[0_2px_0_rgba(231,29,69,0.35)] sm:text-5xl">
        toca cada corazóncito♡
      </h2>

      <div className="flex w-full max-w-3xl flex-wrap items-center justify-center gap-6">
        {TARJETAS.map((t, i) => {
          const abierta = !!volteadas[t.id]
          const esUltima = i === TARJETAS.length - 1
          return (
            <div
              key={t.id}
              className="anim-pop scene h-[15rem] w-[13rem] sm:h-[16.5rem] sm:w-[14.5rem]"
              style={{ animationDelay: `${i * 0.16}s` }}
            >
              <button
                type="button"
                onClick={() => tocar(t.id, esUltima)}
                aria-expanded={abierta}
                className="block h-full w-full cursor-pointer text-left"
              >
                <div className={`flip-inner ${abierta ? 'is-flipped' : ''}`}>
                  {/* Cara: corazón con el gatito */}
                  <div className="flip-face flex items-center justify-center">
                    <div className="relative h-full w-full">
                      <svg
                        viewBox="0 0 32 29.6"
                        className="absolute inset-0 h-full w-full drop-shadow-xl"
                        aria-hidden="true"
                      >
                        <defs>
                          <linearGradient id={`grad-${t.id}`} x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#FF5E91" />
                            <stop offset="55%" stopColor="#FF9DBB" />
                            <stop offset="100%" stopColor="#5EE3DC" />
                          </linearGradient>
                        </defs>
                        <path
                          fill={`url(#grad-${t.id})`}
                          stroke="#E71D45"
                          strokeWidth="0.6"
                          d="M23.6 0c-3.4 0-6.3 2.7-7.6 5.6C14.7 2.7 11.8 0 8.4 0 3.8 0 0 3.8 0 8.4c0 9.4 9.5 11.9 16 21.2 6.1-9.3 16-12.1 16-21.2C32 3.8 28.2 0 23.6 0z"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center pb-7 pt-3 text-center">
                        <span
                          className={`${estilosTitulo[i]} max-w-[9.5rem] leading-none text-wine drop-shadow-[0_1px_0_rgba(255,255,255,0.75)]`}
                        >
                          {t.titulo}
                        </span>
                        <img
                          src={t.gato || '/placeholder.svg'}
                          alt=""
                          className="-my-1 h-24 w-24 object-contain drop-shadow-md"
                        />
                        <span className="font-hand text-sm text-wine">tócame</span>
                      </div>
                    </div>
                  </div>

                  {/* Cara trasera: el mensaje */}
                  <div className="flip-face flip-face-back">
                    <div className="paper-texture flex h-full w-full flex-col items-center justify-center gap-2 rounded-3xl border border-border bg-card px-4 py-5 text-center shadow-xl">
                      <p className="font-hand text-[1.05rem] leading-relaxed text-pretty text-foreground">
                        {t.texto}
                      </p>
                      {t.nota && (
                        <p className="mt-1 font-hand text-sm leading-tight text-wine">
                          {t.nota}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </button>
            </div>
          )
        })}
      </div>

    </section>
  )
}
