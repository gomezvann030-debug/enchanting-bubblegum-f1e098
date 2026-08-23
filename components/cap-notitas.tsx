'use client'

import { FOTO_PRINCIPAL, NOTITAS } from '@/lib/carta-data'
import { LluviaDeAmor } from '@/components/particulas'

/**
 * CAPÍTULO 4 · Lo que me enamora de ti.
 * Scrapbook: nuestra foto en el marquito de corazones y las notitas alrededor.
 */
export function CapNotitas({ onSiguiente }: { onSiguiente: () => void }) {
  const colores = ['bg-[#8cf0eb]', 'bg-[#ffe45b]', 'bg-[#ffabc5]', 'bg-[#fffdfb]']

  return (
    <section className="relative flex min-h-dvh flex-col items-center gap-10 px-5 pb-20 pt-20">
      <LluviaDeAmor activa intensidad={18} />

      <h2 className="anim-rise text-center font-serif text-4xl text-wine sm:text-5xl">
        Lo que me enamora de ti
      </h2>

      {/* Foto principal */}
      <div className="anim-pop relative w-full max-w-sm">
        <div className="rotate-[-1.5deg] rounded-lg border-8 border-card bg-card p-1 shadow-2xl">
          <img
            src={FOTO_PRINCIPAL.src || '/placeholder.svg'}
            alt={FOTO_PRINCIPAL.alt}
            className="block w-full rounded-sm object-contain"
          />
        </div>
        <span
          aria-hidden="true"
          className="absolute -left-3 -top-3 h-10 w-16 rotate-[-18deg] rounded-sm bg-accent/70 shadow"
        />
      </div>

      {/* Notitas adhesivas */}
      <div className="flex max-w-4xl flex-wrap items-start justify-center gap-3">
        {NOTITAS.map((n, i) => (
          <p
            key={n}
            className={`anim-pop paper-texture max-w-[10.5rem] rounded-md border border-border ${colores[i % colores.length]} px-3 py-2 font-hand text-[1rem] leading-snug text-pretty text-foreground shadow-md transition-transform duration-300 hover:-translate-y-1 hover:rotate-0`}
            style={{
              ['--tilt' as string]: `${(i % 5) - 2}deg`,
              transform: `rotate(${(i % 5) - 2}deg)`,
              animationDelay: `${i * 0.06}s`,
            }}
          >
            {n}
          </p>
        ))}
      </div>

      {/* Nota final grande */}
      <div
        className="anim-pop paper-texture max-w-md rounded-2xl border border-border bg-card px-6 py-6 text-center shadow-xl"
        style={{ animationDelay: `${NOTITAS.length * 0.06 + 0.2}s` }}
      >
        <p className="font-hand text-xl leading-relaxed text-pretty text-wine">
          Contigo olvido todos mis problemas. Y eso también es amor. ♡
        </p>
      </div>

      <button
        type="button"
        onClick={onSiguiente}
        className="shine relative overflow-hidden rounded-full bg-wine px-8 py-3 font-hand text-lg text-primary-foreground shadow-xl transition-transform duration-200 hover:scale-105 active:scale-95"
      >
        lee mi cartita ﮩ٨ـﮩﮩ٨ـ♡ﮩ٨ـﮩﮩ٨ـ
      </button>
    </section>
  )
}
