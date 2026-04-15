import { Zap, Shield, Clock, HeartHandshake } from 'lucide-react';
import { useScrollAnimation, useStaggeredAnimation } from '@/react-app/hooks/useScrollAnimation';

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Our optimized workflows and cutting-edge tech stack deliver projects 3x faster than industry average.',
    gradient: 'from-amber-400 to-orange-500',
    glowColor: 'rgba(251, 191, 36, 0.4)',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Bank-level encryption and security protocols protect your data and your customers\' privacy.',
    gradient: 'from-emerald-400 to-teal-500',
    glowColor: 'rgba(52, 211, 153, 0.4)',
  },
  {
    icon: Clock,
    title: '24/7 Support',
    description: 'Round-the-clock expert support ensures your digital presence never skips a beat.',
    gradient: 'from-blue-400 to-cyan-500',
    glowColor: 'rgba(96, 165, 250, 0.4)',
  },
  {
    icon: HeartHandshake,
    title: 'Trusted Partnership',
    description: 'We don\'t just build products — we build lasting relationships focused on your long-term success.',
    gradient: 'from-pink-400 to-rose-500',
    glowColor: 'rgba(244, 114, 182, 0.4)',
  },
];

export default function WhyChooseSection() {
  const headerAnimation = useScrollAnimation();
  const { ref: featuresRef, isVisible: featuresVisible, getItemStyle } = useStaggeredAnimation(features.length, { staggerDelay: 120 });
  const statsAnimation = useScrollAnimation();

  return (
    <section id="about" className="relative py-[120px] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1c] via-[#080c17] to-[#0a0f1c]" />
      
      {/* Decorative elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-radial from-blue-500/5 via-transparent to-transparent rounded-full" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6">
        {/* Section Header */}
        <div 
          ref={headerAnimation.ref}
          className={`text-center max-w-2xl mx-auto mb-20 animate-on-scroll ${headerAnimation.isVisible ? 'is-visible' : ''}`}
        >
          <span className="inline-block px-4 py-2 rounded-full glass text-sm font-medium text-violet-400 mb-6">
            Why Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Why Choose{' '}
            <span className="text-gradient">NAWA</span>
          </h2>
          <p className="text-lg text-white/60">
            We combine innovation, expertise, and dedication to deliver exceptional results that set you apart from the competition.
          </p>
        </div>

        {/* Features Grid */}
        <div ref={featuresRef} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <FeatureCard 
              key={feature.title} 
              {...feature} 
              index={index}
              isVisible={featuresVisible}
              style={getItemStyle(index)}
            />
          ))}
        </div>

        {/* Stats Row */}
        <div 
          ref={statsAnimation.ref}
          className={`mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8 animate-on-scroll ${statsAnimation.isVisible ? 'is-visible' : ''}`}
        >
          {[
            { value: '50+', label: 'Projects Delivered' },
            { value: '98%', label: 'Client Satisfaction' },
            { value: '50+', label: 'Team Experts' },
            { value: '12+', label: 'Years Experience' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gradient mb-2">
                {stat.value}
              </div>
              <div className="text-white/50 text-sm font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

interface FeatureCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
  gradient: string;
  glowColor: string;
  index: number;
  isVisible?: boolean;
  style?: React.CSSProperties;
}

function FeatureCard({ icon: Icon, title, description, gradient, glowColor, isVisible, style }: FeatureCardProps) {
  return (
    <div 
      className={`group relative text-center animate-scale-in ${isVisible ? 'is-visible' : ''}`}
      style={style}
    >
      {/* Glowing icon container */}
      <div className="relative w-20 h-20 mx-auto mb-6">
        {/* Glow effect */}
        <div 
          className="absolute inset-0 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ backgroundColor: glowColor }}
        />
        
        {/* Icon circle */}
        <div className={`relative w-full h-full rounded-full bg-gradient-to-br ${gradient} p-[2px]`}>
          <div className="w-full h-full rounded-full bg-[#0a0f1c] flex items-center justify-center group-hover:bg-[#0d1425] transition-colors duration-300">
            <Icon className="w-8 h-8 text-white" strokeWidth={1.5} />
          </div>
        </div>

        {/* Animated ring */}
        <div 
          className={`absolute inset-0 rounded-full border-2 border-transparent bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-30 scale-100 group-hover:scale-125 transition-all duration-500`}
          style={{ 
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
            padding: '2px'
          }}
        />
      </div>

      {/* Content */}
      <h3 className="text-lg font-bold text-white mb-3 group-hover:text-gradient transition-all duration-300">
        {title}
      </h3>
      <p className="text-white/50 text-sm leading-relaxed">
        {description}
      </p>
    </div>
  );
}
