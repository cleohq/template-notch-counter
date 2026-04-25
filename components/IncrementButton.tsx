'use client'

interface IncrementButtonProps {
  onClick: () => void
  disabled?: boolean
}

export default function IncrementButton({ onClick, disabled = false }: IncrementButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      data-testid="increment-button"
      aria-label="Increment counter by 1"
      className="
        w-full sm:flex-1 sm:w-auto
        min-h-[56px] md:min-h-[60px]
        px-8 py-4
        bg-warm-orange hover:brightness-110 active:brightness-95
        disabled:bg-light-gray disabled:cursor-not-allowed
        text-white font-semibold text-lg md:text-xl
        rounded-xl
        transition-all duration-150 ease-in-out
        shadow-sm hover:shadow-md active:shadow-none
        focus:outline-none focus:ring-2 focus:ring-offset-2
        active:scale-[0.97] transform
        select-none
      "
      style={{ ['--tw-ring-color' as string]: '{{ACCENT_HEX}}' }}
    >
      +1
    </button>
  )
}
