export default function GlowingOrb() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Outer glow layers */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-gradient-to-br from-blue-500/20 to-violet-500/20 blur-3xl animate-pulse-glow" />
      <div className="absolute w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-violet-500/30 to-blue-500/30 blur-2xl animate-pulse-glow" style={{ animationDelay: '-2s' }} />
      
      {/* Main orb container */}
      <div className="relative w-[320px] h-[320px] animate-float">
        {/* Rotating gradient ring */}
        <div className="absolute inset-0 rounded-full animate-orb-rotate">
          <div className="absolute inset-0 rounded-full bg-gradient-conic from-blue-500 via-violet-500 via-purple-500 via-blue-400 to-blue-500 opacity-60 blur-sm" 
               style={{ background: 'conic-gradient(from 0deg, #3B82F6, #8B5CF6, #A855F7, #60A5FA, #3B82F6)' }} />
        </div>
        
        {/* Inner orb with glass effect */}
        <div className="absolute inset-4 rounded-full bg-gradient-to-br from-slate-900/90 via-slate-800/80 to-slate-900/90 backdrop-blur-xl border border-white/10 overflow-hidden">
          {/* Highlight reflections */}
          <div className="absolute top-6 left-8 w-20 h-20 bg-gradient-to-br from-white/20 to-transparent rounded-full blur-xl" />
          <div className="absolute top-10 left-12 w-8 h-8 bg-white/30 rounded-full blur-md" />
          
          {/* Inner glow */}
          <div className="absolute inset-0 bg-gradient-to-t from-blue-500/20 via-transparent to-violet-500/10" />
          
          {/* Animated inner particles */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-400/60 rounded-full animate-ping" style={{ animationDuration: '3s' }} />
            <div className="absolute top-1/2 right-1/4 w-1.5 h-1.5 bg-violet-400/60 rounded-full animate-ping" style={{ animationDuration: '4s', animationDelay: '1s' }} />
            <div className="absolute bottom-1/3 left-1/3 w-1 h-1 bg-blue-300/60 rounded-full animate-ping" style={{ animationDuration: '3.5s', animationDelay: '0.5s' }} />
          </div>
        </div>

        {/* Orbiting dots */}
        <div className="absolute inset-0 animate-orb-rotate" style={{ animationDuration: '15s' }}>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-blue-400 rounded-full glow-blue" />
        </div>
        <div className="absolute inset-0 animate-orb-rotate" style={{ animationDuration: '12s', animationDirection: 'reverse' }}>
          <div className="absolute bottom-0 right-1/4 w-2 h-2 bg-violet-400 rounded-full glow-violet" />
        </div>
      </div>
    </div>
  );
}
