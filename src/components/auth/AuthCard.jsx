import { ArrowRight, Eye, EyeOff, Lock, Mail, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import SocialLogin from './SocialLogin'
import { Button } from '../ui/button'
import { Checkbox } from '../ui/checkbox'
import { Input } from '../ui/input'

function AuthCard() {
	const [showPassword, setShowPassword] = useState(false)

	const handleSubmit = (event) => {
		event.preventDefault()
	}

	return (
		<div className="w-full max-w-[440px] rounded-[36px] border border-white/10 bg-white/[0.04] p-8 text-white shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-[24px] sm:p-9">
			{/* Logo Identity */}
			<div className="mb-8 flex items-center gap-3.5">
				<div className="flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-full bg-cyan-500/10 border border-cyan-400/20 shadow-[0_0_15px_rgba(34,211,238,0.15)]">
					<svg viewBox="0 0 100 100" className="h-10 w-10 text-cyan-400" fill="none" stroke="currentColor" strokeWidth="2">
						{/* Globe lines */}
						<circle cx="50" cy="50" r="32" stroke="currentColor" strokeWidth="2" className="opacity-80" />
						<ellipse cx="50" cy="50" rx="32" ry="10" stroke="currentColor" className="opacity-60" />
						<ellipse cx="50" cy="50" rx="10" ry="32" stroke="currentColor" className="opacity-60" />
						{/* Orbiting ship path */}
						<path
							d="M18 72 C 10 50, 25 22, 55 18 C 82 14, 88 32, 75 52 C 62 68, 40 82, 20 78"
							stroke="#00e1d9"
							strokeWidth="3.5"
							strokeLinecap="round"
							className="drop-shadow-[0_0_8px_#00e1d9]"
						/>
						{/* Orbiting cargo ship arrow */}
						<polygon points="18,78 12,70 20,68" fill="#00e1d9" />
					</svg>
				</div>
				<div>
					<div className="flex items-center gap-1 font-extrabold tracking-wider text-xl leading-none">
						<span className="text-white font-sans">IMPORT</span>
						<span className="text-cyan-400 font-sans">EXPORT</span>
					</div>
					<p className="mt-1 text-[11px] font-medium tracking-wide text-slate-300/80">
						Global Trade, Boundless Opportunities
					</p>
				</div>
			</div>

			{/* Welcome Message */}
			<div className="mb-7">
				<h2 className="text-2xl font-bold tracking-tight text-white leading-tight">Welcome Back!</h2>
				<p className="mt-1.5 text-[13.5px] text-slate-300/75">
					Please sign in to your account to continue
				</p>
			</div>

			{/* Login Form */}
			<form onSubmit={handleSubmit} className="space-y-5">
				<div className="space-y-4">
					<div className="relative">
						<span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300/60">
							<Mail className="h-5 w-5 stroke-[1.75]" />
						</span>
						<Input
							id="email"
							type="email"
							placeholder="E-mail"
							className="h-[52px] w-full rounded-2xl border border-white/12 bg-white/4 pl-12 pr-4 text-white placeholder:text-slate-300/50 shadow-[0_4px_30px_rgba(0,0,0,0.1)] outline-none transition-all duration-200 focus:border-cyan-400/50 focus:bg-white/8 focus:ring-2 focus:ring-cyan-400/15"
							required
						/>
					</div>

					<div className="relative">
						<span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300/60">
							<Lock className="h-5 w-5 stroke-[1.75]" />
						</span>
						<Input
							id="password"
							type={showPassword ? 'text' : 'password'}
							placeholder="Password"
							className="h-[52px] w-full rounded-2xl border border-white/12 bg-white/4 pl-12 pr-12 text-white placeholder:text-slate-300/50 shadow-[0_4px_30px_rgba(0,0,0,0.1)] outline-none transition-all duration-200 focus:border-cyan-400/50 focus:bg-white/8 focus:ring-2 focus:ring-cyan-400/15"
							required
						/>
						<button
							type="button"
							onClick={() => setShowPassword((current) => !current)}
							aria-label={showPassword ? 'Hide password' : 'Show password'}
							className="absolute right-4 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-300/60 transition hover:bg-white/10 hover:text-white"
						>
							{showPassword ? <EyeOff className="h-5 w-5 stroke-[1.75]" /> : <Eye className="h-5 w-5 stroke-[1.75]" />}
						</button>
					</div>
				</div>

				<div className="flex items-center justify-between gap-4 text-sm font-medium">
					<label className="flex items-center gap-2.5 cursor-pointer select-none text-slate-200/90 hover:text-white transition">
						<Checkbox id="remember-me" className="checked:bg-cyan-500 checked:border-cyan-400 rounded-[6px] border-white/20 bg-white/4" />
						<span className="text-[13px]">Remember me</span>
					</label>

					<a href="#" className="text-[13px] text-cyan-400 hover:text-cyan-300 hover:underline transition-all duration-150">
						Forgot Password?
					</a>
				</div>

				<Button
					type="submit"
					className="h-[52px] w-full rounded-2xl bg-gradient-to-r from-teal-400 to-cyan-500 text-[15px] font-bold uppercase tracking-wider text-slate-950 shadow-[0_12px_24px_rgba(6,182,212,0.25)] transition-all duration-300 hover:scale-[1.01] hover:shadow-[0_16px_32px_rgba(6,182,212,0.35)] active:scale-[0.99] flex items-center justify-center gap-2 hover:from-teal-300 hover:to-cyan-400"
				>
					SIGN IN <ArrowRight className="h-5 w-5 stroke-[2.5]" />
				</Button>
			</form>

			{/* Social Sign-in divider */}
			<div className="my-6 flex items-center gap-4 text-xs uppercase tracking-[0.2em] text-slate-300/40">
				<span className="h-px flex-1 bg-white/10" />
				<span>or sign in with</span>
				<span className="h-px flex-1 bg-white/10" />
			</div>

			{/* Social Buttons */}
			<SocialLogin />

			{/* Footer Secure Label */}
			<div className="mt-8 flex items-center justify-center gap-2 text-[12.5px] font-medium text-slate-300/60">
				<ShieldCheck className="h-4.5 w-4.5 text-cyan-400/80 stroke-[2]" />
				<span>Secure login | Your data is protected</span>
			</div>
		</div>
	)
}

export default AuthCard
