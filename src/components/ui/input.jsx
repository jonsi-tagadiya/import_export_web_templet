import React from 'react'

const Input = React.forwardRef(({ className = '', type = 'text', ...props }, ref) => {
  return (
    <input
      ref={ref}
      type={type}
      className={`flex h-12 w-full rounded-xl border border-white/12 bg-white/6 px-4 text-sm text-white placeholder:text-slate-300/55 shadow-[0_10px_24px_rgba(2,8,23,0.1)] outline-none ring-offset-slate-950 transition focus:border-cyan-300/60 focus:bg-white/8 focus:ring-2 focus:ring-cyan-300/15 ${className}`}
      {...props}
    />
  )
})

Input.displayName = 'Input'

export { Input }
