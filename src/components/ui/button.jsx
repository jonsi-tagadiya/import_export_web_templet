import React from 'react'

const buttonVariants = {
  default:
    'bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 text-white shadow-[0_16px_36px_rgba(14,165,233,0.28)] hover:shadow-[0_22px_46px_rgba(14,165,233,0.36)]',
  outline: 'border border-white/15 bg-white/5 text-white/90 hover:bg-white/10',
}

const Button = React.forwardRef(({ className = '', variant = 'default', ...props }, ref) => {
  return (
    <button
      ref={ref}
      className={`inline-flex items-center justify-center rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70 disabled:pointer-events-none disabled:opacity-50 ${buttonVariants[variant] ?? buttonVariants.default} ${className}`}
      {...props}
    />
  )
})

Button.displayName = 'Button'

export { Button }
