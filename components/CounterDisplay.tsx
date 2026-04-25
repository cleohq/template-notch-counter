'use client'

interface CounterDisplayProps {
  value: number;
  isAnimating?: boolean;
}

export default function CounterDisplay({ value, isAnimating = false }: CounterDisplayProps) {
  const digitCount = value.toLocaleString().length;
  let sizeClasses = 'text-8xl sm:text-9xl md:text-10xl lg:text-11xl';
  if (digitCount > 7) {
    sizeClasses = 'text-5xl sm:text-6xl md:text-7xl lg:text-8xl';
  } else if (digitCount > 5) {
    sizeClasses = 'text-6xl sm:text-7xl md:text-8xl lg:text-9xl';
  } else if (digitCount > 3) {
    sizeClasses = 'text-7xl sm:text-8xl md:text-9xl lg:text-10xl';
  }

  return (
    <div className="flex items-center justify-center w-full px-4">
      <div
        className={`
          ${sizeClasses}
          font-bold
          text-dark-charcoal
          select-none
          tracking-tighter
          leading-none
          text-center
          break-all
          landscape-compact-counter
          ${isAnimating ? 'transition-transform duration-100' : ''}
        `}
        data-testid="counter-display"
        role="status"
        aria-label={`Current count: ${value}`}
        aria-live="polite"
      >
        {value.toLocaleString()}
      </div>
    </div>
  )
}
