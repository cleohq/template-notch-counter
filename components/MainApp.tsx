'use client'

import { useState } from 'react'
import CounterDisplay from './CounterDisplay'
import IncrementButton from './IncrementButton'
import ResetButton from './ResetButton'

export default function MainApp() {
  const [count, setCount] = useState<number>(0)

  const increment = () => {
    setCount(prev => prev + 1)
  }

  const reset = () => {
    setCount(0)
  }

  return (
    <main
      className="
        min-h-screen min-h-[100dvh]
        flex flex-col
        items-center
        px-4 sm:px-6 md:px-8
        bg-off-white
        select-none
      "
    >
      {/* Header */}
      <header
        className="
          w-full max-w-3xl
          pt-6 sm:pt-8 md:pt-10 lg:pt-12
          pb-2 sm:pb-3
          text-center
          flex-shrink-0
          landscape-compact-header
        "
      >
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-dark-charcoal tracking-tight">
          {{APP_NAME}}
        </h1>
        <p className="text-sm sm:text-base md:text-lg text-medium-gray mt-1">
          {{HERO_SUBHEAD}}
        </p>
      </header>

      {/* Counter */}
      <section
        className="
          flex-1
          flex items-center justify-center
          w-full max-w-3xl
          py-4 sm:py-8 md:py-12
        "
      >
        <CounterDisplay value={count} />
      </section>

      {/* Buttons */}
      <div
        className="
          w-full max-w-md lg:max-w-lg
          flex flex-col sm:flex-row
          gap-3 sm:gap-4
          pb-4 sm:pb-6 md:pb-8
          flex-shrink-0
        "
      >
        <IncrementButton onClick={increment} />
        <ResetButton onClick={reset} disabled={count === 0} />
      </div>

      {/* Footer */}
      <footer
        className="
          w-full max-w-3xl
          pb-6 sm:pb-8
          text-center
          flex-shrink-0
          landscape-compact-footer
        "
        style={{
          paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))'
        }}
      >
        <p
          className="text-xs sm:text-sm text-medium-gray"
          dangerouslySetInnerHTML={{ __html: `{{FOOTER_HTML}}` }}
        />
      </footer>
    </main>
  )
}
