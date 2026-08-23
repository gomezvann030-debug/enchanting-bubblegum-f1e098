'use client'

import { ChevronLeft } from 'lucide-react'

/** Botón de "atrás" siempre visible mientras no estemos en la portada. */
export function BotonAtras({ onClick, oscuro = false }: { onClick: () => void; oscuro?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`fixed right-4 top-4 z-50 flex items-center gap-1 rounded-full border px-3 py-2 text-sm shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95 ${
        oscuro
          ? 'border-accent/40 bg-primary/70 text-primary-foreground backdrop-blur'
          : 'glass border-border text-primary'
      }`}
    >
      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
      <span className="font-hand text-base leading-none">atrás</span>
    </button>
  )
}
