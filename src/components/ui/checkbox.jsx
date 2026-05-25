import React from 'react'

const Checkbox = React.forwardRef(({ className = '', ...props }, ref) => {
  return (
    <span className="relative inline-flex h-5 w-5 items-center justify-center">
      <input
        ref={ref}
        type="checkbox"
        className={`peer h-5 w-5 cursor-pointer appearance-none rounded-[6px] border border-white/18 bg-white/6 shadow-[0_8px_18px_rgba(2,8,23,0.14)] transition checked:border-cyan-300/70 checked:bg-cyan-400/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/60 ${className}`}
        {...props}
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="pointer-events-none absolute h-3.5 w-3.5 text-slate-950 opacity-0 transition peer-checked:opacity-100"
      >
        <path d="M20 6L9 17l-5-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  )
})

Checkbox.displayName = 'Checkbox'

export { Checkbox }
