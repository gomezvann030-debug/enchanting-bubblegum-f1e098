'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Tocadiscos vintage fijo en una esquina.
 * Reproduce la canción enviada con la tarjeta.
 */
export function Tocadiscos({ mostrarInvitacion }: { mostrarInvitacion: boolean }) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [sonando, setSonando] = useState(false)
  const [yaTocado, setYaTocado] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    const onEnded = () => setSonando(false)
    audio.addEventListener('ended', onEnded)
    return () => audio.removeEventListener('ended', onEnded)
  }, [])

  const alternar = async () => {
    setYaTocado(true)
    const audio = audioRef.current
    if (!audio) return
    try {
      if (sonando) {
        audio.pause()
        setSonando(false)
      } else {
        await audio.play()
        setSonando(true)
      }
    } catch {
      // Si el mp3 todavía no está subido, dejamos el disco girando igual
      setSonando((s) => !s)
    }
  }

  return (
    <>
      <audio ref={audioRef} src="/assets/audio/gone.aac" loop preload="metadata" />

      <div className="fixed left-4 right-auto top-4 bottom-auto z-50 flex flex-col items-start gap-2">
        <button
          type="button"
          onClick={alternar}
          aria-pressed={sonando}
          aria-label={sonando ? 'Pausar la música' : 'Poner la música'}
          className={`group relative flex h-20 w-20 items-center justify-center rounded-2xl border border-border bg-card shadow-xl transition-transform duration-300 hover:scale-105 active:scale-95 ${
            mostrarInvitacion && !yaTocado ? 'anim-pulse-soft' : ''
          }`}
        >
          {/* Plato + disco */}
          <span className="relative block h-16 w-16 overflow-hidden rounded-full bg-foreground/90 shadow-inner">
            <img
              src="/assets/images/disco.png"
              alt=""
              className={`h-full w-full object-cover ${sonando ? 'anim-spin-disc' : ''}`}
            />
          </span>

          {/* Aguja */}
          <span
            className="absolute right-1.5 top-2 h-11 w-1.5 origin-top rounded-full bg-accent shadow-md transition-transform duration-500"
            style={{ transform: sonando ? 'rotate(-24deg)' : 'rotate(10deg)' }}
          />
          <span className="absolute right-1 top-1 h-3 w-3 rounded-full border border-accent-foreground/30 bg-accent" />

          <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 font-hand text-sm text-wine">
            muakkk
          </span>
        </button>

        {mostrarInvitacion && !yaTocado && (
          <div className="glass anim-rise max-w-[13rem] rounded-2xl border border-border px-3 py-2 text-left shadow-lg">
            <p className="font-hand text-[0.95rem] leading-snug text-primary">
              Antes de empezar: ¡presiona el tocadiscos! Pon música, porque todo es mejor con
              música, lo sabes bien.
            </p>
          </div>
        )}
      </div>
    </>
  )
}
