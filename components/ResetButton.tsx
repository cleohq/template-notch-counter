'use client'

interface ResetButtonProps {
  onClick: () => void
  disabled?: boolean
}

export default function ResetButton({ onClick, disabled = false }: ResetButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      data-testid="reset-button"
      aria-label="Reset counter to zero"
      className="
        w-full sm:flex-1 sm:w-auto
        min-h-[56px] md:min-h-[60px]
        px-8 py-4
        bg-slate-gray hover:bg-slate-600 active:bg-slate-700
        disabled:bg-light-gray disabled:text-medium-gray disabled:cursor-not-allowed
        text-white font-semibold text-lg md:text-xl
        rounded-xl
        transition-colors duration-150 ease-in-out
        shadow-sm hover:shadow-md active:shadow-none
        focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2
        active:scale-[0.97] transform
        select-none
      "
    >
      Reset
    </button>
  )
}
