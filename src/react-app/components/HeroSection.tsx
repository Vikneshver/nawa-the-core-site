import GlowingOrb from './GlowingOrb';
import periyarLogo from '../../../images/Periyar_Maniammai_Institute_of_Science_&_Technology_logo.png';
import studioD from '../../../images/studiod.jfif';
import shreepathy from '../../../images/shreepathy.jfif';
import teaBoy from '../../../images/teaboy.jfif';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1c] via-[#0d1425] to-[#0a0f1c]" />

      {/* Radial glow behind content */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-blue-500/10 via-violet-500/5 to-transparent rounded-full blur-3xl" />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 py-32 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left - Text Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-white/10">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-sm font-medium text-white/80">Now accepting new clients</span>
              {/* <span className="text-sm font-medium text-white/80">
                Helping businesses grow & scale 🚀
              </span> */}
            </div>

            {/* Headline */}
            {/* <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] tracking-tight">
              <span className="text-white">A New Beginning</span>
              <br />
              <span className="text-white">for </span>
              <span className="text-gradient">Digital Growth</span>
            </h1> */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
              <span className="text-white">
                Get More Customers. Scale Your Business.
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
                We Build Everything You Need.
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-white/60 max-w-xl leading-relaxed">
              From digital marketing to custom-built systems — we help businesses generate leads, automate operations, and grow faster.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="#contact"
                className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-base font-semibold text-white overflow-hidden"
              >
                {/* Gradient background */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-violet-500 transition-transform duration-300 group-hover:scale-105" />
                {/* Shimmer effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />

                <span className="relative">Get a Free Consultation</span>
                <svg className="relative w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>

              <a
                href="#services"
                className="group inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-base font-semibold text-white border-2 border-white/20 hover:border-white/40 hover:bg-white/5 transition-all duration-300"
              >
                <span>View Services</span>
                <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-y-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </a>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-6 pt-8 border-t border-white/10">
              <div className="flex -space-x-3">
                {[
                  periyarLogo,
                  shreepathy,
                  teaBoy,
                  studioD,
                ].map((src, i) => (
                  <div key={i} className="relative group hover:z-50">
                    <img
                      src={src}
                      alt="Client Logo"
                      className="relative z-10 w-10 h-10 rounded-full border-2 border-white object-cover transition-transform duration-300 group-hover:scale-110 cursor-pointer"
                    />
                    {/* Full Image Popover */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 z-50">
                      <div className="bg-[#0f172a]/95 backdrop-blur-md p-3 rounded-2xl border border-white/10 shadow-2xl flex items-center justify-center min-w-[120px]">
                        <img
                          src={src}
                          alt="Full Logo"
                          className="w-auto h-auto max-w-[200px] max-h-[100px] object-contain rounded-lg"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div>
                <p className="text-white font-semibold">20+ Businesses Served</p>
                <p className="text-white/50 text-sm">Across marketing & custom systems</p>
              </div>
            </div>
          </div>

          {/* Right - Animated Orb */}
          {/* <div className="relative h-[400px] lg:h-[500px]">
            <GlowingOrb />
          </div> */}
          <div className="relative h-[420px] lg:h-[520px] flex items-center justify-center">
            <div className="absolute w-[420px] h-[420px] bg-blue-500/20 blur-[120px] rounded-full" />
            <GlowingOrb />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-white/40 text-xs font-medium tracking-widest uppercase">Scroll</span>
        <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-white/40 rounded-full" />
        </div>
      </div>
    </section>
  );
}
