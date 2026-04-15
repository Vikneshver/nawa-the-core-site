import { Code2, Megaphone, Server } from 'lucide-react';
import { useScrollAnimation, useStaggeredAnimation } from '@/react-app/hooks/useScrollAnimation';

const services = [
  {
    icon: Code2,
    title: 'Website Development',
    description: 'Custom-built, high-performance websites that captivate your audience and drive conversions. From sleek landing pages to complex web applications.',
    features: ['Custom Design', 'Responsive Layout', 'SEO Optimized', 'Fast Loading'],
    gradient: 'from-blue-500 to-cyan-400',
    glowColor: 'group-hover:shadow-blue-500/30',
  },
  {
    icon: Megaphone,
    title: 'Digital Marketing',
    description: 'Data-driven marketing strategies that amplify your brand presence and generate qualified leads. We turn clicks into customers.',
    features: ['Social Media', 'PPC Campaigns', 'Content Strategy', 'Analytics'],
    gradient: 'from-violet-500 to-purple-400',
    glowColor: 'group-hover:shadow-violet-500/30',
  },
  {
    icon: Server,
    title: 'Secure Server Storage',
    description: 'Enterprise-grade cloud infrastructure with military-level security. Your data, protected and accessible 24/7.',
    features: ['99.9% Uptime', 'Auto Backups', 'DDoS Protection', 'Scalable'],
    gradient: 'from-emerald-500 to-teal-400',
    glowColor: 'group-hover:shadow-emerald-500/30',
    comingSoon: true,
  },
];

export default function ServicesSection() {
  const headerAnimation = useScrollAnimation();
  const { ref: gridRef, isVisible: gridVisible, getItemStyle } = useStaggeredAnimation(services.length, { staggerDelay: 150 });

  return (
    <section id="services" className="relative py-[120px] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1c] via-[#0d1425] to-[#0a0f1c]" />
      
      {/* Subtle glow accents */}
      <div className="absolute top-1/4 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-40 w-80 h-80 bg-violet-500/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6">
        {/* Section Header */}
        <div 
          ref={headerAnimation.ref}
          className={`text-center max-w-2xl mx-auto mb-16 animate-on-scroll ${headerAnimation.isVisible ? 'is-visible' : ''}`}
        >
          <span className="inline-block px-4 py-2 rounded-full glass text-sm font-medium text-blue-400 mb-6">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Everything You Need to{' '}
            <span className="text-gradient">Dominate Online</span>
          </h2>
          <p className="text-lg text-white/60">
            Comprehensive digital solutions tailored to your business goals. We handle the tech, you focus on growth.
          </p>
        </div>

        {/* Services Grid */}
        <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard 
              key={service.title} 
              {...service} 
              isVisible={gridVisible}
              style={getItemStyle(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface ServiceCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
  features: string[];
  gradient: string;
  glowColor: string;
  comingSoon?: boolean;
  isVisible?: boolean;
  style?: React.CSSProperties;
}

function ServiceCard({ icon: Icon, title, description, features, gradient, glowColor, comingSoon, isVisible, style }: ServiceCardProps) {
  return (
    <div 
      className={`group relative p-[1px] rounded-2xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${glowColor} animate-slide-up ${isVisible ? 'is-visible' : ''}`}
      style={style}
    >
      {/* Animated gradient border */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/10 via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-20 blur-xl transition-all duration-500`} />
      
      {/* Card content */}
      <div className="relative h-full rounded-2xl glass-strong p-8 flex flex-col">
        {/* Coming Soon Badge */}
        {comingSoon && (
          <div className="absolute top-4 right-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold">
              <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse" />
              Coming Soon
            </span>
          </div>
        )}

        {/* Icon */}
        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${gradient} p-[1px] mb-6`}>
          <div className="w-full h-full rounded-xl bg-[#0d1425] flex items-center justify-center">
            <Icon className={`w-6 h-6 bg-gradient-to-br ${gradient} bg-clip-text`} style={{ color: 'transparent', backgroundImage: `linear-gradient(to bottom right, var(--tw-gradient-stops))` }} />
            <Icon className={`w-6 h-6 text-white absolute`} strokeWidth={1.5} />
          </div>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-white mb-3">{title}</h3>

        {/* Description */}
        <p className="text-white/60 mb-6 flex-grow">{description}</p>

        {/* Features */}
        <div className="flex flex-wrap gap-2 mb-6">
          {features.map((feature) => (
            <span
              key={feature}
              className="px-3 py-1 rounded-lg bg-white/5 text-white/70 text-sm"
            >
              {feature}
            </span>
          ))}
        </div>

        {/* CTA */}
        <button 
          className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${
            comingSoon 
              ? 'bg-white/5 text-white/40 cursor-not-allowed' 
              : `bg-gradient-to-r ${gradient} text-white hover:opacity-90 hover:shadow-lg`
          }`}
          disabled={comingSoon}
        >
          {comingSoon ? 'Notify Me' : 'Learn More'}
        </button>
      </div>
    </div>
  );
}
