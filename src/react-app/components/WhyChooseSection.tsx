import { Zap, Shield, Clock, HeartHandshake } from 'lucide-react';
import { useScrollAnimation, useStaggeredAnimation } from '@/react-app/hooks/useScrollAnimation';

const features = [
  {
    icon: Zap,
    title: 'Growth-Focused Approach',
    description: 'Everything we build is designed to generate leads, increase sales, and grow your business.',
    gradient: 'from-amber-400 to-orange-500',
    glowColor: 'rgba(251, 191, 36, 0.4)',
  },
  {
    icon: Shield,
    title: 'Marketing + Systems',
    description: 'We combine digital marketing with custom-built systems to manage and scale your operations.',
    gradient: 'from-emerald-400 to-teal-500',
    glowColor: 'rgba(52, 211, 153, 0.4)',
  },
  {
    icon: Clock,
    title: 'Built for Efficiency',
    description: 'Automate workflows, manage customers, and streamline operations with powerful custom solutions.',
    gradient: 'from-blue-400 to-cyan-500',
    glowColor: 'rgba(96, 165, 250, 0.4)',
  },
  {
    icon: HeartHandshake,
    title: 'Long-Term Partnership',
    description: 'We grow with you — continuously optimizing your marketing and systems for better results.',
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
          {/* <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Why Choose{' '}
            <span className="text-gradient">NAWA</span>
          </h2>
          <p className="text-lg text-white/60">
            We combine innovation, expertise, and dedication to deliver exceptional results that set you apart from the competition.
          </p> */}
          {/* <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Built for Growth. Designed to Scale.
          </h2> */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Get Customers. Manage Them.{' '}
            <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
              Scale Your Business.
            </span>
          </h2>{ }

          <p className="text-lg text-white/60">
            We don’t just market your business — we help you grow, automate, and scale with the right systems in place.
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

        <div className="mt-16 text-center max-w-2xl mx-auto">
          <p className="text-white/70 text-lg">
            Most agencies help you get customers.
            We help you handle them, manage them, and scale your entire business.
          </p>
        </div>

        {/* Stats Row */}
        <div
          ref={statsAnimation.ref}
          className={`mt-20 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 animate-on-scroll ${statsAnimation.isVisible ? 'is-visible' : ''}`}
        >
          {[
            { value: '20+', label: 'Projects Delivered' },
            { value: 'Growing', label: 'Active Clients' },
            { value: '2 Teams', label: 'Tech + Marketing' },
            { value: 'Oman + India', label: 'Operating Markets' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-gradient opacity-90 mb-1">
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
