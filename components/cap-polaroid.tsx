'use client'

import { useState } from 'react'
import { Camera, X } from 'lucide-react'
import { FOTOS } from '@/lib/carta-data'

type Props = {
  /** Cuántas fotos se han revelado (vive en la página para no perderse al ir y volver) */
  reveladas: number
  onRevelar: () => void
  onSiguiente: () => void
}

/**
 * CAPÍTULO 3 · Polaroid.
 * Marco más grande y foto centrada (aspect 3/4 + object-position afinado por foto),
 * así ya no salimos recortados. Al tocar cualquier polaroid se ve completa.
 */
export function CapPolaroid({ reveladas, onRevelar, onSiguiente }: Props) {
  const [ampliada, setAmpliada] = useState<number | null>(null)
  const [pregunta, setPregunta] = useState(false)
  const [escapesNo, setEscapesNo] = useState(0)
  const [dijoNo, setDijoNo] = useState(false)
  const [destello, setDestello] = useState(0)

  const completo = reveladas >= FOTOS.length
  const ultima = reveladas > 0 ? FOTOS[reveladas - 1] : null
  const posicionesNo = [
    'translate3d(0, 0, 0)',
    'translate3d(72px, -42px, 0) rotate(4deg)',
    'translate3d(-74px, 44px, 0) rotate(-5deg)',
    'translate3d(68px, 46px, 0) rotate(3deg)',
    'translate3d(-66px, -40px, 0) rotate(-3deg)',
    'translate3d(82px, 2px, 0) rotate(5deg)',
    'translate3d(-48px, 65px, 0) rotate(-4deg)',
    'translate3d(45px, -62px, 0) rotate(4deg)',
  ]
  const maxEscapesNo = posicionesNo.length - 1

  const escaparNo = () => {
    if (escapesNo < maxEscapesNo) setEscapesNo((n) => n + 1)
  }

  const responderNo = () => {
    if (escapesNo < maxEscapesNo) {
      escaparNo()
      return
    }
    setDijoNo(true)
  }

  const tomarFoto = () => {
    setDestello((actual) => actual + 1)
    onRevelar()
  }

  return (
    <section className="relative flex min-h-dvh flex-col items-center gap-8 px-5 pb-16 pt-20">
      {!pregunta && (
        <>
          {/* Cámara + foto recién salida */}
          <div className="flex w-full max-w-md flex-col items-center gap-4">
            <div className="relative w-52 sm:w-60">
              {destello > 0 && (
                <span key={destello} aria-hidden="true" className="camera-flash" />
              )}
              <img
                src="/assets/images/polaroid-camara.png"
                alt="Cámara Polaroid azul"
                className="w-full drop-shadow-2xl"
              />
            </div>

            {!completo ? (
              <div className="flex flex-col items-center gap-2 text-center">
                <button
                  type="button"
                  onClick={tomarFoto}
                  className="shine relative flex items-center gap-2 overflow-hidden rounded-full bg-primary px-7 py-3 text-primary-foreground shadow-xl transition-transform duration-200 hover:scale-105 active:scale-95"
                >
                  <Camera className="h-5 w-5" aria-hidden="true" />
                  <span className="font-sans text-base font-medium">Tomar una foto</span>
                </button>
                <p className="max-w-[18rem] font-hand text-sm text-wine">
                  Toca para revelar un mini recuerdo(。•̀ᴗ-)و ̑̑✧
                </p>
              </div>
            ) : null}

            {ultima && (
              <div key={ultima.id} className="anim-eject">
                <Polaroid
                  foto={ultima}
                  ancho="w-[15rem] sm:w-[17rem]"
                  onClick={() => setAmpliada(reveladas - 1)}
                />
              </div>
            )}
          </div>

          {/* Tendedero con las anteriores */}
          {reveladas > 1 && (
            <div className="relative w-full max-w-3xl pt-10">
              <div
                aria-hidden="true"
                className="absolute left-0 right-0 top-8 h-[2px] rounded-full bg-primary/30"
              />
              <div className="flex flex-wrap items-start justify-center gap-4">
                {FOTOS.slice(0, Math.max(0, reveladas - 1)).map((f, i) => (
                  <div
                    key={f.id}
                    className="anim-sway relative pt-2"
                    style={{
                      ['--tilt' as string]: `${i % 2 === 0 ? -2.5 : 2.5}deg`,
                      animationDelay: `${i * 0.3}s`,
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute left-1/2 top-0 z-10 h-4 w-2 -translate-x-1/2 rounded-sm bg-accent shadow"
                    />
                    <Polaroid foto={f} ancho="w-[9.5rem]" onClick={() => setAmpliada(i)} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {completo && (
            <button
              type="button"
              onClick={() => setPregunta(true)}
              className="shine relative mt-2 overflow-hidden rounded-full bg-wine px-7 py-3 font-sans text-base font-medium text-primary-foreground shadow-xl transition-transform duration-200 hover:scale-105 active:scale-95"
            >
              Tengo una pregunta…
            </button>
          )}
        </>
      )}

      {/* ¿Me amas? */}
      {pregunta && (
        <div className="anim-pop relative flex min-h-[30rem] w-full max-w-md flex-col items-center justify-center gap-7 overflow-hidden rounded-[2.5rem] border-4 border-secondary bg-card px-6 py-10 text-center shadow-2xl">
          <span aria-hidden="true" className="absolute left-7 top-7 text-4xl">✨</span>
          <span aria-hidden="true" className="absolute right-8 top-14 text-4xl">🌟</span>
          <span aria-hidden="true" className="absolute bottom-8 left-8 text-4xl">🐱</span>
          <span aria-hidden="true" className="absolute bottom-9 right-8 text-4xl">🐰</span>
          <span aria-hidden="true" className="absolute left-1/2 top-4 -translate-x-1/2 text-3xl">⋆｡°✩</span>
          <p className="relative z-10 font-serif text-5xl text-wine">¿Me amas?</p>
          <div className="relative z-10 flex h-40 w-full items-center justify-center gap-5">
            <button
              type="button"
              onClick={onSiguiente}
              className="rounded-full bg-primary px-8 py-3 font-sans font-medium text-primary-foreground shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95"
            >
              Sí ♡
            </button>
            <button
              type="button"
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse') escaparNo()
              }}
              onClick={responderNo}
              className="rounded-full border border-border bg-muted px-8 py-3 font-sans font-medium text-muted-foreground shadow-lg transition-transform duration-300"
              style={{ transform: posicionesNo[escapesNo] }}
            >
              No
            </button>
          </div>
          {dijoNo && (
            <div className="anim-rise flex flex-col items-center gap-2">
              <p className="font-hand text-2xl text-wine">(｡•́︿•̀｡)</p>
              <p className="max-w-xs font-hand text-lg text-muted-foreground">
                Nooo, ¿cómo así? Mejor inténtalo de nuevo, ¿por qué no?
              </p>
            </div>
          )}
        </div>
      )}

      {/* Foto ampliada, completa y sin recortes */}
      {ampliada !== null && FOTOS[ampliada] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Foto ampliada"
          onClick={() => setAmpliada(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-primary/80 p-5 backdrop-blur-sm"
        >
          <div className="anim-pop relative max-h-full">
            <img
              src={FOTOS[ampliada].src || '/placeholder.svg'}
              alt={FOTOS[ampliada].alt}
              className="max-h-[80dvh] w-auto rounded-xl border-8 border-card object-contain shadow-2xl"
            />
            <p className="mt-3 text-center font-hand text-2xl text-accent">
              {FOTOS[ampliada].pie}
            </p>
            <button
              type="button"
              onClick={() => setAmpliada(null)}
              aria-label="Cerrar"
              className="absolute -right-2 -top-2 rounded-full bg-card p-2 text-primary shadow-lg"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </section>
  )
}

/** Marco Polaroid: ventana 3/4 (retrato) para que las caras entren completas. */
function Polaroid({
  foto,
  ancho,
  onClick,
}: {
  foto: (typeof FOTOS)[number]
  ancho: string
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${ancho} block rounded-sm border-[5px] border-wine bg-card p-[5%] pb-[18%] shadow-[0_18px_40px_rgba(231,29,69,0.25)] transition-transform duration-300 hover:-translate-y-1 hover:rotate-1`}
    >
      <span className="block aspect-[3/4] w-full overflow-hidden bg-muted">
        <img
          src={foto.src || '/placeholder.svg'}
          alt={foto.alt}
          className="h-full w-full object-cover"
          style={{ objectPosition: foto.posicion }}
        />
      </span>
      <span className="mt-[6%] block text-center font-hand text-lg leading-none text-wine">
        {foto.pie}
      </span>
    </button>
  )
}
