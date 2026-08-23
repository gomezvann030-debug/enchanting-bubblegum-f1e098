'use client'

import { useState } from 'react'

/**
 * CAPÍTULO 1 · Portada.
 * Solo la imagen del sobre (sin sello ni bolita con la F).
 * Se abre al presionar el sobre mismo, sin botón debajo.
 */
export function CapSobre({ onAbrir }: { onAbrir: () => void }) {
  const [abriendo, setAbriendo] = useState(false)

  const abrir = () => {
    if (abriendo) return
    setAbriendo(true)
    window.setTimeout(onAbrir, 1100)
  }

  return (
    <section className="relative flex min-h-dvh flex-col items-center justify-center gap-8 px-6 py-16">
      <header className="anim-rise flex flex-col items-center gap-1 text-center">
        <p className="flex items-center justify-center gap-3 font-serif text-5xl leading-tight text-wine sm:text-6xl">
          <span aria-hidden="true" className="anim-star inline-block text-4xl text-accent sm:text-5xl">
            ★
          </span>
          <span>Para mi estrellita</span>
        </p>
        <p className="font-sans text-2xl font-medium tracking-wide text-primary sm:text-3xl">
          francisssss
        </p>
        <p className="font-hand text-lg text-muted-foreground">7 meses de nosotros ♡</p>
      </header>

      {/* La mesa crema */}
      <div className="scene relative flex w-full max-w-md flex-col items-center">
        <div
          aria-hidden="true"
          className="absolute bottom-2 h-8 w-[78%] rounded-full bg-primary/15 blur-xl"
        />

        <button
          type="button"
          onClick={abrir}
          aria-label="Abrir el sobre"
          className="group relative block w-full max-w-sm rounded-2xl transition-transform duration-500 hover:-translate-y-1 active:scale-[0.97]"
          style={{
            transform: abriendo ? 'rotateX(18deg) scale(1.14)' : undefined,
            opacity: abriendo ? 0 : 1,
            transition: 'transform 1s cubic-bezier(0.22,1,0.36,1), opacity 1s ease 0.35s',
          }}
        >
          <span className="shine relative block overflow-hidden rounded-2xl shadow-2xl">
            <img
              src="/assets/images/sobre.png"
              alt="Sobre color crema con un sello dorado de rosa"
              className="block w-full"
            />
          </span>
        </button>

        {/* Luz que sale del sobre al abrirlo */}
        {abriendo && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-accent/70 blur-3xl"
            style={{ animation: 'soft-pulse 1.1s ease-out both' }}
          />
        )}
      </div>

      {!abriendo && (
        <p className="anim-pulse-soft font-hand text-lg text-wine">
          presióname(≧∇≦)/
        </p>
      )}
    </section>
  )
}
