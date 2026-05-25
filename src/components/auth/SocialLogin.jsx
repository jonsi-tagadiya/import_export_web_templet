import React from 'react'

function SocialIcon({ provider }) {
	if (provider === 'google') {
		return (
			<svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
				<path d="M22.5 12.23c0-.7-.06-1.27-.16-1.83H12v3.47h5.95c-.13.88-.74 2.2-2.12 3.09l-.02.12 3.06 2.39.21.02c1.93-1.79 3.42-4.43 3.42-7.26Z" fill="#4285F4" />
				<path d="M12 22c2.76 0 5.08-.91 6.77-2.48l-3.22-2.5c-.86.58-2.01.99-3.55.99-2.72 0-5.03-1.79-5.85-4.26l-.11.01-3.18 2.47-.04.1C4.49 19.34 7.99 22 12 22Z" fill="#34A853" />
				<path d="M6.15 13.75a7.4 7.4 0 0 1 0-4.74V8.9L2.94 6.41l-.1.04a9.97 9.97 0 0 0 0 8.04l3.31-2.74Z" fill="#FBBC05" />
				<path d="M12 5.02c1.92 0 3.21.83 3.95 1.52l2.88-2.82C17.07 1.99 14.76 1 12 1 7.99 1 4.49 3.66 2.84 7.35l3.3 2.58C6.97 6.81 9.28 5.02 12 5.02Z" fill="#EA4335" />
			</svg>
		)
	}

	if (provider === 'linkedin') {
		return (
			<svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
				<path fill="#0A66C2" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM2.9 8.9h4.16V21H2.9zM10.08 8.9h3.98v1.66h.06c.55-1.05 1.9-2.16 3.93-2.16 4.2 0 4.98 2.76 4.98 6.35V21h-4.15v-5.35c0-1.28-.02-2.93-1.8-2.93-1.81 0-2.09 1.42-2.09 2.84V21h-4.15z" />
			</svg>
		)
	}

	return (
		<svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
			<path fill="#F25022" d="M3 3h8.8v8.8H3z" />
			<path fill="#7FBA00" d="M12.2 3H21v8.8h-8.8z" />
			<path fill="#00A4EF" d="M3 12.2h8.8V21H3z" />
			<path fill="#FFB900" d="M12.2 12.2H21V21h-8.8z" />
		</svg>
	)
}

function SocialLogin() {
	const providers = ['google', 'linkedin', 'microsoft']

	return (
		<div className="flex items-center justify-center gap-5">
			{providers.map((provider) => (
				<button
					key={provider}
					type="button"
					aria-label={`Continue with ${provider}`}
					className="flex h-[52px] w-[52px] items-center justify-center rounded-2xl border border-white/10 bg-white/4 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.1)] transition-all duration-200 hover:-translate-y-1 hover:border-white/20 hover:bg-white/8 active:scale-[0.97] cursor-pointer"
				>
					<SocialIcon provider={provider} />
				</button>
			))}
		</div>
	)
}

export default SocialLogin
