import { Globe, ShieldCheck, Zap, BarChart3 } from 'lucide-react'
import oceanBackground from '../../assets/ocen2.png'
import shipImage from '../../assets/ship.png'
import worldMap from '../../assets/map.png'

function MapPin({ className }) {
	return (
		<div className={`absolute flex items-center justify-center ${className} z-20`}>
			{/* Outer ripple ring */}
			<span className="absolute inline-flex h-6 w-6 animate-ping rounded-full bg-cyan-400/40 opacity-75" />
			{/* Inner glow ring */}
			<span className="absolute inline-flex h-4 w-4 rounded-full bg-cyan-500/60 blur-[2px]" />
			{/* Center solid pin dot */}
			<span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-300 border border-white/50 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
		</div>
	)
}

function HeroSection() {
	return (
		<aside className="absolute inset-0 hidden min-h-screen overflow-hidden lg:block z-0 pointer-events-none">
			{/* Ocean Logistics Background Image */}
			<img 
				src={oceanBackground} 
				alt="Ocean logistics background" 
				className="absolute inset-0 h-full w-full object-cover z-0" 
			/>
			
			{/* Soft Deep Blue Gradient Overlay for High Contrast */}
			<div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(3,19,37,0.72)_0%,rgba(3,25,48,0.45)_40%,rgba(4,48,82,0.25)_100%)] z-0" />
			
			{/* Radial glowing lights */}
			<div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.08),transparent_25%),radial-gradient(circle_at_70%_50%,rgba(14,165,233,0.12),transparent_35%)] z-0" />

			{/* World Map Dotted Overlay */}
			<img 
				src={worldMap} 
				alt="World map overlay" 
				className="absolute left-[40%] top-[4%] w-[58%] h-auto opacity-55 mix-blend-screen pointer-events-none z-0" 
			/>

			{/* Glowing Trade Path Pins - Aligned with the world map */}
			<MapPin className="left-[50%] top-[20%]" />
			<MapPin className="left-[88%] top-[21%]" />
			<MapPin className="left-[94%] top-[46%]" />
			<MapPin className="left-[49%] top-[70%]" />

			{/* Curved Trade Paths Dotted Lines SVG - Matches map pins */}
			<svg className="absolute inset-0 h-full w-full pointer-events-none z-0 opacity-45" viewBox="0 0 1440 1024" preserveAspectRatio="none">
				<path
					d="M 720 205 Q 990 130 1267 216"
					fill="none"
					stroke="rgba(34, 211, 238, 0.45)"
					strokeWidth="2"
					strokeDasharray="6,6"
				/>
				<path
					d="M 1267 216 Q 1310 340 1353 472"
					fill="none"
					stroke="rgba(34, 211, 238, 0.45)"
					strokeWidth="2"
					strokeDasharray="6,6"
				/>
				<path
					d="M 705 718 Q 990 780 1353 472"
					fill="none"
					stroke="rgba(34, 211, 238, 0.45)"
					strokeWidth="2"
					strokeDasharray="6,6"
				/>
				<path
					d="M 720 205 Q 660 450 705 718"
					fill="none"
					stroke="rgba(34, 211, 238, 0.35)"
					strokeWidth="2"
					strokeDasharray="6,6"
				/>
			</svg>

			{/* Cargo Ship Silhoutte Image */}
			<div className="absolute right-[5%] top-[10%] w-[50%] h-[52%] flex items-center justify-center pointer-events-none z-10">
				<img
					src={shipImage}
					alt="Cargo ship"
					className="h-full max-h-[480px] w-auto object-contain drop-shadow-[0_28px_56px_rgba(0,0,0,0.65)]"
				/>
			</div>

			{/* Main Right Side Layout Centered Under The Ship */}
			<div className="absolute right-0 bottom-[6%] left-[40%] flex flex-col items-center z-20 pointer-events-auto">
				
				{/* Top: Text Section */}
				<div className="flex flex-col items-center text-center px-4">
					<h2 className="text-white font-black text-[30px] sm:text-[34px] tracking-[0.24em] uppercase leading-tight font-sans drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]">
						GLOBAL TRADE
					</h2>
					<h3 className="mt-1.5 text-cyan-400 font-black italic text-[20px] sm:text-[24px] tracking-[0.16em] uppercase font-sans drop-shadow-[0_0_15px_rgba(34,211,238,0.3)]">
						BOUNDLESS OPPORTUNITIES
					</h3>
				</div>

				{/* Bottom: Horizontal Features list with vertical dividers matching target image */}
				<div className="mt-9 flex items-center justify-center gap-6 text-[12.5px] text-white font-bold tracking-wide font-sans">
					<div className="flex items-center gap-2">
						<Globe className="h-[18px] w-[18px] text-white stroke-[2.2]" />
						<span>Global Network</span>
					</div>
					<span className="text-white/40 font-light">|</span>
					<div className="flex items-center gap-2">
						<ShieldCheck className="h-[18px] w-[18px] text-white stroke-[2.2]" />
						<span>Secure & Reliable</span>
					</div>
					<span className="text-white/40 font-light">|</span>
					<div className="flex items-center gap-2">
						<Zap className="h-[18px] w-[18px] text-white stroke-[2.2]" />
						<span>Fast & Efficient</span>
					</div>
				</div>	
			</div>
		</aside>
	)
}

export default HeroSection
