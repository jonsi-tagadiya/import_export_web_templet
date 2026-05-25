import { ArrowRight, Building2, Eye, EyeOff, Lock, Mail, ShieldCheck, User } from 'lucide-react'
import { useState } from 'react'
import bgImage from '../../assets/bg2.png'
import HeroSection from '../../components/auth/HeroSection'

function RegisterPage({ onNavigate }) {
	const [showPassword, setShowPassword] = useState(false)
	const [showConfirmPassword, setShowConfirmPassword] = useState(false)
	const [agreed, setAgreed] = useState(false)

	const handleSubmit = (event) => {
		event.preventDefault()
	}

	return (
		<main className="relative h-screen w-screen overflow-hidden bg-[#031525] text-white select-none">
			{/* Ocean logistics, ship, paths, and right-side features */}
			<HeroSection />

			{/* Solid white background layer underneath the wave, seamlessly hidden behind the wave's opaque center to cover all far-left corner gaps */}
			<div className="absolute inset-y-0 left-0 w-full lg:w-[44%] xl:w-[39%] bg-white z-10 hidden lg:block pointer-events-none" />

			{/* Full-viewport absolute white wavy coastline overlay, using the custom bg2.png asset, stretched horizontally to hide the left boundary completely off-screen and center inputs seamlessly */}
			<img 
				src={bgImage} 
				alt="Wavy Coastline Overlay" 
				className="absolute top-0 bottom-0 h-full w-[220%] -left-[85%] lg:w-[245%] lg:-left-[98%] xl:w-[255%] xl:-left-[104%] object-fill object-left z-10 select-none pointer-events-none hidden lg:block"
				style={{ filter: 'drop-shadow(8px 0 20px rgba(14, 165, 233, 0.45))' }}
			/>

			{/* Left Registration Form Content Overlay */}
			<section className="relative z-20 h-screen w-full flex overflow-hidden">
				<div className="w-full lg:w-[44%] xl:w-[39%] text-slate-900 h-full relative flex flex-col justify-center px-6 py-6 sm:px-12 md:px-16 lg:px-10 xl:px-14 bg-white lg:bg-transparent transition-all duration-300 overflow-hidden">
					
					{/* Core Registration Panel Container */}
					<div className="relative z-30 w-full max-w-[390px] mx-auto flex flex-col justify-center h-full">
						
						{/* Logo and Identity */}
						<div className="mb-5 flex items-center gap-3.5">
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
									stroke="url(#arrowGradRegister)"
									strokeWidth="5"
									strokeLinecap="round"
									fill="none"
									className="drop-shadow-[0_2px_4px_rgba(6,182,212,0.3)]"
								/>
								{/* Arrow head */}
								<path d="M96 35 L106 36 L102 46 Z" fill="#06b6d4" />
								
								<defs>
									<linearGradient id="arrowGradRegister" x1="0%" y1="100%" x2="100%" y2="0%">
										<stop offset="0%" stopColor="#0891b2" />
										<stop offset="60%" stopColor="#06b6d4" />
										<stop offset="100%" stopColor="#22d3ee" />
									</linearGradient>
								</defs>
							</svg>
							<div>
								<div className="flex items-center gap-1 font-extrabold tracking-wider text-lg leading-none">
									<span className="text-slate-800 font-sans">IMPORT</span>
									<span className="text-cyan-600 font-sans">EXPORT</span>
								</div>
								<p className="mt-1 text-[10px] font-semibold tracking-wide text-slate-500">
									Global Trade, Boundless Opportunities
								</p>
							</div>
						</div>

						{/* Welcome Section */}
						<div className="mb-5">
							<h2 className="text-2xl font-black tracking-tight text-slate-800 leading-tight">CREATE YOUR ACCOUNT</h2>
							<p className="mt-1 text-[13px] font-semibold text-slate-500">
								Sign up to start your journey in global trade.
							</p>
						</div>

						{/* Register Form */}
						<form onSubmit={handleSubmit} className="space-y-3.5">
							<div className="space-y-2.5">
								
								{/* Full Name Input */}
								<div className="relative">
									<span className="absolute left-4.5 top-1/2 -translate-y-1/2 text-slate-400">
										<User className="h-[18px] w-[18px] stroke-[2]" />
									</span>
									<input
										type="text"
										placeholder="Full Name"
										className="h-[48px] w-full rounded-xl border border-slate-200 bg-[#e2edf8]/40 pl-12 pr-4 text-slate-800 placeholder:text-slate-400 shadow-[inset_0_1px_3px_rgba(0,0,0,0.02)] outline-none transition-all duration-200 focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-100/50"
										required
									/>
								</div>

								{/* Email Input */}
								<div className="relative">
									<span className="absolute left-4.5 top-1/2 -translate-y-1/2 text-slate-400">
										<Mail className="h-[18px] w-[18px] stroke-[2]" />
									</span>
									<input
										type="email"
										placeholder="Email Address"
										className="h-[48px] w-full rounded-xl border border-slate-200 bg-[#e2edf8]/40 pl-12 pr-4 text-slate-800 placeholder:text-slate-400 shadow-[inset_0_1px_3px_rgba(0,0,0,0.02)] outline-none transition-all duration-200 focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-100/50"
										required
									/>
								</div>

								{/* Company Name Input */}
								<div className="relative">
									<span className="absolute left-4.5 top-1/2 -translate-y-1/2 text-slate-400">
										<Building2 className="h-[18px] w-[18px] stroke-[2]" />
									</span>
									<input
										type="text"
										placeholder="Company Name"
										className="h-[48px] w-full rounded-xl border border-slate-200 bg-[#e2edf8]/40 pl-12 pr-4 text-slate-800 placeholder:text-slate-400 shadow-[inset_0_1px_3px_rgba(0,0,0,0.02)] outline-none transition-all duration-200 focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-100/50"
										required
									/>
								</div>

								{/* Password Input */}
								<div className="relative">
									<span className="absolute left-4.5 top-1/2 -translate-y-1/2 text-slate-400">
										<Lock className="h-[18px] w-[18px] stroke-[2]" />
									</span>
									<input
										type={showPassword ? 'text' : 'password'}
										placeholder="Password"
										className="h-[48px] w-full rounded-xl border border-slate-200 bg-[#e2edf8]/40 pl-12 pr-12 text-slate-800 placeholder:text-slate-400 shadow-[inset_0_1px_3px_rgba(0,0,0,0.02)] outline-none transition-all duration-200 focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-100/50"
										required
									/>
									<button
										type="button"
										onClick={() => setShowPassword((current) => !current)}
										className="absolute right-4.5 top-1/2 -translate-y-1/2 rounded-lg text-slate-400 transition hover:text-slate-600"
									>
										{showPassword ? <EyeOff className="h-[18px] w-[18px] stroke-[2]" /> : <Eye className="h-[18px] w-[18px] stroke-[2]" />}
									</button>
								</div>

								{/* Confirm Password Input */}
								<div className="relative">
									<span className="absolute left-4.5 top-1/2 -translate-y-1/2 text-slate-400">
										<Lock className="h-[18px] w-[18px] stroke-[2]" />
									</span>
									<input
										type={showConfirmPassword ? 'text' : 'password'}
										placeholder="Confirm Password"
										className="h-[48px] w-full rounded-xl border border-slate-200 bg-[#e2edf8]/40 pl-12 pr-12 text-slate-800 placeholder:text-slate-400 shadow-[inset_0_1px_3px_rgba(0,0,0,0.02)] outline-none transition-all duration-200 focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-100/50"
										required
									/>
									<button
										type="button"
										onClick={() => setShowConfirmPassword((current) => !current)}
										className="absolute right-4.5 top-1/2 -translate-y-1/2 rounded-lg text-slate-400 transition hover:text-slate-600"
									>
										{showConfirmPassword ? <EyeOff className="h-[18px] w-[18px] stroke-[2]" /> : <Eye className="h-[18px] w-[18px] stroke-[2]" />}
									</button>
								</div>
							</div>

							{/* Terms and Conditions Checkbox */}
							<div className="flex items-start gap-2.5 pt-1 text-[12.5px] font-medium text-slate-600">
								<label className="relative flex items-center justify-center h-4.5 w-4.5 mt-0.5 cursor-pointer">
									<input
										type="checkbox"
										checked={agreed}
										onChange={() => setAgreed(!agreed)}
										className="peer h-4.5 w-4.5 cursor-pointer appearance-none rounded-[5px] border border-slate-300 bg-[#e2edf8]/60 shadow-sm transition checked:border-cyan-500 checked:bg-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-100"
									/>
									<svg
										aria-hidden="true"
										viewBox="0 0 24 24"
										className="pointer-events-none absolute h-3 w-3 text-white opacity-0 transition peer-checked:opacity-100"
									>
										<path d="M20 6L9 17l-5-5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
									</svg>
								</label>
								<span className="leading-snug select-none font-bold">
									I agree to the <a href="#" className="text-cyan-600 hover:text-cyan-700 underline underline-offset-2">Terms & Conditions</a> and <a href="#" className="text-cyan-600 hover:text-cyan-700 underline underline-offset-2">Privacy Policy</a>
								</span>
							</div>

							{/* Sign Up Action Button */}
							<button
								type="submit"
								className="h-[48px] w-full mt-2 rounded-xl bg-gradient-to-r from-cyan-500 to-sky-700 text-[14.5px] font-bold uppercase tracking-wider text-white shadow-[0_8px_16px_rgba(6,182,212,0.2)] transition-all duration-300 hover:scale-[1.01] hover:shadow-[0_12px_24px_rgba(6,182,212,0.3)] active:scale-[0.99] flex items-center justify-center gap-2 hover:from-cyan-400 hover:to-sky-600 cursor-pointer"
							>
								SIGN UP <ArrowRight className="h-5 w-5 stroke-[2.5]" />
							</button>
						</form>

						{/* Already have an account footer toggle */}
						<div className="mt-6 text-center text-sm font-semibold text-slate-500">
							Already have an account?{' '}
							<button
								onClick={onNavigate}
								className="text-cyan-600 hover:text-cyan-700 underline underline-offset-2 cursor-pointer font-extrabold transition animate-pulse"
							>
								Sign In
							</button>
						</div>
					</div>
				</div>
			</section>
		</main>
	)
}

export default RegisterPage
