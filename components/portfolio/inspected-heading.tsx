'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Hero headline wrapped in a "DevTools inspector" overlay — a dashed
 * outline plus a live width × height tag, like hovering an element in
 * the browser inspector. The dimensions update as the viewport resizes.
 */
export function InspectedHeading({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null)
  const [size, setSize] = useState<{ w: number; h: number } | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.target.getBoundingClientRect()
      setSize({ w: Math.round(width), h: Math.round(height) })
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="relative inline-block max-w-4xl">
      {/* Inspector tag */}
      <div
        aria-hidden="true"
        className="absolute -top-8 left-0 flex items-center gap-2 rounded-md bg-primary px-2 py-1 font-mono text-xs text-primary-foreground animate-in fade-in slide-in-from-bottom-1 duration-700"
      >
        <span>h1.headline</span>
        <span className="opacity-70">
          {size ? `${size.w} × ${size.h}` : '— × —'}
        </span>
      </div>

      <h1
        ref={ref}
        className="relative text-balance text-5xl leading-[1.02] font-semibold tracking-tight outline-2 outline-offset-4 outline-primary outline-dashed sm:text-6xl lg:text-7xl"
      >
        {/* Padding highlight band, echoing the inspector's box-model tint */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-primary/5" />
        {children}
      </h1>
    </div>
  )
}
