import { ArrowRight, Eye, EyeOff, Lock, Mail, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import bgImage from '../../assets/bg.png'
import HeroSection from '../../components/auth/HeroSection'
function SocialIcon({ provider }) {
	if (provider === 'google') {
		return (
			<svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" aria-hidden="true">
				<path d="M22.5 12.23c0-.7-.06-1.27-.16-1.83H12v3.47h5.95c-.13.88-.74 2.2-2.12 3.09l-.02.12 3.06 2.39.21.02c1.93-1.79 3.42-4.43 3.42-7.26Z" fill="#4285F4" />
				<path d="M12 22c2.76 0 5.08-.91 6.77-2.48l-3.22-2.5c-.86.58-2.01.99-3.55.99-2.72 0-5.03-1.79-5.85-4.26l-.11.01-3.18 2.47-.04.1C4.49 19.34 7.99 22 12 22Z" fill="#34A853" />
				<path d="M6.15 13.75a7.4 7.4 0 0 1 0-4.74V8.9L2.94 6.41l-.1.04a9.97 9.97 0 0 0 0 8.04l3.31-2.74Z" fill="#FBBC05" />
				<path d="M12 5.02c1.92 0 3.21.83 3.95 1.52l2.88-2.82C17.07 1.99 14.76 1 12 1 7.99 1 4.49 3.66 2.84 7.35l3.3 2.58C6.97 6.81 9.28 5.02 12 5.02Z" fill="#EA4335" />
			</svg>
		)
	}

	if (provider === 'linkedin') {
		return (
			<svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" aria-hidden="true">
				<path fill="#0A66C2" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM2.9 8.9h4.16V21H2.9zM10.08 8.9h3.98v1.66h.06c.55-1.05 1.9-2.16 3.93-2.16 4.2 0 4.98 2.76 4.98 6.35V21h-4.15v-5.35c0-1.28-.02-2.93-1.8-2.93-1.81 0-2.09 1.42-2.09 2.84V21h-4.15z" />
			</svg>
		)
	}

	return (
		<svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" aria-hidden="true">
			<path fill="#F25022" d="M3 3h8.8v8.8H3z" />
			<path fill="#7FBA00" d="M12.2 3H21v8.8h-8.8z" />
			<path fill="#00A4EF" d="M3 12.2h8.8V21H3z" />
			<path fill="#FFB900" d="M12.2 12.2H21V21h-8.8z" />
		</svg>
	)
}

function LoginPage({ onNavigate }) {
	const [showPassword, setShowPassword] = useState(false)
	const [rememberMe, setRememberMe] = useState(false)

	const handleSubmit = (event) => {
		event.preventDefault()
	}

	return (
		<main className="relative h-screen w-screen overflow-hidden bg-[#031525] text-white select-none">
			{/* Ocean logistics, ship, paths, and right-side features */}
			<HeroSection />


			{/* Decorative torn-paper overlay anchored to the left corner on large screens */}
			<img
				src={bgImage}
				alt="Wavy Coastline Overlay"
				className="absolute top-0 h-screen z-10 select-none pointer-events-none hidden lg:block"
				style={{
					left: '-32%',
					width: '84%',
					filter: 'drop-shadow(12px 0 25px rgba(6, 182, 212, 0.55)) drop-shadow(4px 0 10px rgba(6, 182, 212, 0.35))',
					objectFit: 'cover',
					objectPosition: 'center center',
				}}
			/>

			{/* Left Login Form Content Overlay */}
			<section className="relative z-20 h-screen w-full flex overflow-hidden">
				<div className="w-full lg:w-[44%] xl:w-[39%] text-slate-900 h-full relative flex flex-col justify-center px-6 py-6 sm:px-12 md:px-16 lg:px-10 xl:px-14 bg-white lg:bg-transparent transition-all duration-300 overflow-visible">
					
					{/* Core Login Panel Container */}
					<div className="relative z-30 w-full max-w-[390px] mx-auto flex flex-col justify-center h-full">
						
						{/* Logo and Identity */}
						<div className="mb-6 flex items-center gap-3.5">
							<svg viewBox="0 0 120 120" className="h-[60px] w-[60px] shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg">
								{/* Globe Background with detailed grid lines */}
								<circle cx="60" cy="55" r="32" fill="#0b2240" stroke="#1d4ed8" strokeWidth="1.5" className="opacity-90" />
								{/* Grid lines: Parallels */}
								<path d="M28 55 H92" stroke="#3b82f6" strokeWidth="1" className="opacity-80" />
								<path d="M33 40 C45 45 75 45 87 40" stroke="#3b82f6" strokeWidth="1" className="opacity-60" />
								<path d="M33 70 C45 65 75 65 87 70" stroke="#3b82f6" strokeWidth="1" className="opacity-60" />
								{/* Grid lines: Meridians */}
								<path d="M60 23 C60 23 42 39 42 55 C42 71 60 87 60 87" stroke="#3b82f6" strokeWidth="1" className="opacity-80" />
								<path d="M60 23 C60 23 78 39 78 55 C78 71 60 87 60 87" stroke="#3b82f6" strokeWidth="1" className="opacity-80" />
								<path d="M60 23 V87" stroke="#3b82f6" strokeWidth="1" className="opacity-80" />
								
								{/* Container Ship Silhouette on the globe */}
								<path d="M30 65 L38 75 L82 75 L89 65 Z" fill="#0f172a" stroke="#3b82f6" strokeWidth="1.5" />
								{/* Deckhouse / Cabin */}
								<rect x="35" y="52" width="10" height="13" fill="#ffffff" rx="1" />
								<rect x="37" y="47" width="6" height="5" fill="#3b82f6" rx="0.5" />
								<line x1="43" y1="47" x2="43" y2="52" stroke="#0f172a" strokeWidth="1" />
								{/* Cargo Containers stack */}
								<rect x="47" y="56" width="7" height="9" fill="#ef4444" rx="0.5" /> {/* Red */}
								<rect x="55" y="56" width="7" height="9" fill="#3b82f6" rx="0.5" /> {/* Blue */}
								<rect x="63" y="56" width="7" height="9" fill="#10b981" rx="0.5" /> {/* Green */}
								<rect x="71" y="56" width="7" height="9" fill="#f59e0b" rx="0.5" /> {/* Yellow */}
								
								<rect x="51" y="48" width="7" height="8" fill="#f59e0b" rx="0.5" /> {/* Yellow */}
								<rect x="59" y="48" width="7" height="8" fill="#ef4444" rx="0.5" /> {/* Red */}
								<rect x="67" y="48" width="7" height="8" fill="#3b82f6" rx="0.5" /> {/* Blue */}
								
								<rect x="55" y="42" width="7" height="6" fill="#10b981" rx="0.5" /> {/* Green */}
								<rect x="63" y="42" width="7" height="6" fill="#f59e0b" rx="0.5" /> {/* Yellow */}
								
								{/* Dynamic Swooping Turquoise/Teal Arrow */}
								<path
									d="M20 82 C 32 94, 82 94, 98 70 C 106 58, 107 46, 101 36"
									stroke="url(#arrowGradLogin)"
									strokeWidth="5"
									strokeLinecap="round"
									fill="none"
									className="drop-shadow-[0_2px_4px_rgba(6,182,212,0.3)]"
								/>
								{/* Arrow head */}
								<path d="M96 35 L106 36 L102 46 Z" fill="#06b6d4" />
								
								<defs>
									<linearGradient id="arrowGradLogin" x1="0%" y1="100%" x2="100%" y2="0%">
										<stop offset="0%" stopColor="#0891b2" />
										<stop offset="60%" stopColor="#06b6d4" />
										<stop offset="100%" stopColor="#22d3ee" />
									</linearGradient>
								</defs>
							</svg>
							<div>
								<div className="flex items-center gap-0.5 font-black tracking-wider text-xl sm:text-22px leading-none font-sans">
									<span className="text-cyan-500">i</span>
									<span className="text-slate-800">MPORT</span>
									<span className="text-cyan-500 ml-1">EXPORT</span>
								</div>
								<p className="mt-1.5 text-[9.5px] font-bold tracking-wide text-slate-400 uppercase leading-none">
									Global Trade, Boundless Opportunities
								</p>
							</div>
						</div>

						{/* Welcome Section */}
						<div className="mb-6">
							<h2 className="text-3xl font-black tracking-tight text-slate-800 leading-none uppercase">SIGN IN</h2>
							<p className="mt-2 text-[13px] font-bold text-slate-400">
								Welcome back! Please sign in to your account.
							</p>
						</div>

						{/* Login Form */}
						<form onSubmit={handleSubmit} className="space-y-4">
							<div className="space-y-3.5">
								
								{/* Email Input */}
								<div className="relative">
									<span className="absolute left-4.5 top-1/2 -translate-y-1/2 text-slate-400">
										<Mail className="h-5 w-5 stroke-[2.2]" />
									</span>
									<input
										type="email"
										placeholder="E-mail"
										className="h-[48px] w-full rounded-xl bg-[#e9f1fa] border border-transparent pl-12 pr-4 text-slate-800 placeholder:text-slate-400 outline-none transition-all duration-200 focus:border-cyan-500 focus:bg-white focus:ring-2 focus:ring-cyan-200/50"
										required
									/>
								</div>

								{/* Password Input */}
								<div className="relative">
									<span className="absolute left-4.5 top-1/2 -translate-y-1/2 text-slate-400">
										<Lock className="h-5 w-5 stroke-[2.2]" />
									</span>
									<input
										type={showPassword ? 'text' : 'password'}
										placeholder="Password"
										className="h-[48px] w-full rounded-xl bg-[#e9f1fa] border border-transparent pl-12 pr-12 text-slate-800 placeholder:text-slate-400 outline-none transition-all duration-200 focus:border-cyan-500 focus:bg-white focus:ring-2 focus:ring-cyan-200/50"
										required
									/>
									<button
										type="button"
										onClick={() => setShowPassword((current) => !current)}
										aria-label={showPassword ? 'Hide password' : 'Show password'}
										className="absolute right-4.5 top-1/2 -translate-y-1/2 rounded-lg text-slate-400 transition hover:text-slate-600"
									>
										{showPassword ? <EyeOff className="h-5 w-5 stroke-[2]" /> : <Eye className="h-5 w-5 stroke-[2]" />}
									</button>
								</div>
							</div>

							{/* Remember me & Forgot Password */}
							<div className="flex items-center justify-between gap-4 text-sm font-medium pt-1">
								<label className="flex items-center gap-2.5 cursor-pointer select-none text-slate-500 hover:text-slate-700 transition">
									<div className="relative flex items-center justify-center h-4.5 w-4.5 cursor-pointer">
										<input
											type="checkbox"
											checked={rememberMe}
											onChange={() => setRememberMe(!rememberMe)}
											className="peer h-4.5 w-4.5 cursor-pointer appearance-none rounded-[5px] border border-slate-300 bg-[#e2edf8]/60 shadow-sm transition checked:border-cyan-500 checked:bg-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-100"
										/>
										<svg
											aria-hidden="true"
											viewBox="0 0 24 24"
											className="pointer-events-none absolute h-3 w-3 text-white opacity-0 transition peer-checked:opacity-100"
										>
											<path d="M20 6L9 17l-5-5" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
										</svg>
									</div>

									<span className="text-[12.5px] font-bold">Remember me</span>
								</label>

								<a href="#" className="text-[12.5px] text-cyan-600 hover:text-cyan-700 underline underline-offset-2 transition font-bold">
									Forgot Password?
								</a>
							</div>

							{/* Submit Sign In Button */}
							<button
								type="submit"
								className="h-[48px] w-full rounded-xl bg-[#009fb6] hover:bg-[#00899d] text-[14.5px] font-bold uppercase tracking-wider text-white shadow-[0_8px_16px_rgba(0,159,182,0.2)] transition-all duration-300 hover:scale-[1.01] hover:shadow-[0_12px_24px_rgba(0,159,182,0.3)] active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer"
							>
								SIGN IN
							</button>
						</form>

						{/* Social Sign-in Divider */}
						<div className="my-6 flex items-center gap-4 text-xs tracking-wider text-slate-450 font-bold">
							<span className="h-[1px] flex-1 bg-slate-200" />
							<span className="text-slate-400 font-semibold lowercase">or sign in with</span>
							<span className="h-[1px] flex-1 bg-slate-200" />
						</div>

						{/* Social Buttons */}
						<div className="flex items-center justify-center gap-5">
							{['google', 'linkedin', 'microsoft'].map((provider) => (
								<button
									key={provider}
									type="button"
									aria-label={`Continue with ${provider}`}
									className="flex h-[48px] w-[64px] items-center justify-center rounded-xl border border-slate-200 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-slate-350 active:scale-[0.96] cursor-pointer"
								>
									<SocialIcon provider={provider} />
								</button>
							))}
						</div>

						{/* Already have an account footer toggle */}
						<div className="mt-7 text-center text-sm font-semibold text-slate-500">
							Don't have an account?{' '}
							<button
								onClick={onNavigate}
								className="text-cyan-600 hover:text-cyan-700 underline underline-offset-2 cursor-pointer font-extrabold transition"
							>
								Sign Up
							</button>
						</div>

						{/* Footer Secure Label */}
						<div className="mt-7 flex items-center justify-center gap-2 text-[12px] font-semibold text-slate-400">
							<ShieldCheck className="h-4.5 w-4.5 text-cyan-600 stroke-[2.2]" />
							<span>Secure login | Your data is protected</span>
						</div>
					</div>
				</div>

			</section>
		</main>
	)
}

export default LoginPage