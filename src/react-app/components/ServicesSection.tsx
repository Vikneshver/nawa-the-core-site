import { Code2, Megaphone, Server } from 'lucide-react';
import {
  useScrollAnimation,
  useStaggeredAnimation,
} from '@/react-app/hooks/useScrollAnimation';

const services = [
  {
    icon: Megaphone,
    title: 'Growth Marketing',
    ctaText: 'Get More Customers',
    description:
      'We help businesses get more customers using data-driven marketing strategies.',
    features: ['Social Media', 'Paid Ads', 'SEO', 'Lead Generation'],
    gradient: 'from-violet-500 to-purple-400',
    glowColor: 'group-hover:shadow-violet-500/30',
    whatsappMessage:
      'Hi NAWA, I want to get more customers for my business. Can I get a free audit?',
  },
  {
    icon: Code2,
    title: 'Website Development',
    ctaText: 'Build My Website',
    description:
      'High-converting websites designed to turn visitors into leads and customers.',
    features: ['Landing Pages', 'Business Sites', 'SEO Optimized', 'Fast Loading'],
    gradient: 'from-blue-500 to-cyan-400',
    glowColor: 'group-hover:shadow-blue-500/30',
    whatsappMessage:
      'Hi NAWA, I need a website for my business. Can you guide me?',
  },
  {
    icon: Server,
    title: 'Business Systems',
    ctaText: 'Automate My Business',
    description:
      'Custom-built platforms to manage, automate, and scale your business.',
    features: ['CRM Systems', 'ERP Solutions', 'Automation Tools', 'Custom Platforms'],
    gradient: 'from-emerald-500 to-teal-400',
    glowColor: 'group-hover:shadow-emerald-500/30',
    whatsappMessage:
      'Hi NAWA, I am interested in a CRM/ERP system for my business. Can we discuss?',
  },
];

export default function ServicesSection() {
  const headerAnimation = useScrollAnimation();
  const {
    ref: gridRef,
    isVisible: gridVisible,
    getItemStyle,
  } = useStaggeredAnimation(services.length, { staggerDelay: 150 });

  return (
    <section id="services" className="relative overflow-hidden py-[120px]">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1c] via-[#0d1425] to-[#0a0f1c]" />

      <div className="absolute top-1/4 -left-40 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="absolute bottom-1/4 -right-40 h-80 w-80 rounded-full bg-violet-500/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6">
        <div
          ref={headerAnimation.ref}
          className={`animate-on-scroll mx-auto mb-16 max-w-2xl text-center ${headerAnimation.isVisible ? 'is-visible' : ''
            }`}
        >
          <span className="glass mb-6 inline-block rounded-full px-4 py-2 text-sm font-medium text-blue-400">
            Our Services
          </span>
          <h2 className="mb-6 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            From Getting Customers to{' '}
            <span className="text-gradient">Scaling Your Business</span>
          </h2>
          <p className="text-lg text-white/60">
            We combine marketing and custom-built systems to help your business
            grow, automate, and scale efficiently.
          </p>
        </div>

        <div ref={gridRef} className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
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
  whatsappMessage: string;
  comingSoon?: boolean;
  isVisible?: boolean;
  style?: React.CSSProperties;
  ctaText: string;
}

function ServiceCard({
  icon: Icon,
  title,
  description,
  features,
  gradient,
  glowColor,
  whatsappMessage,
  comingSoon,
  isVisible,
  style,
  ctaText, // ✅ ADD THIS
}: ServiceCardProps) {
  return (
    <div
      className={`group relative animate-slide-up rounded-2xl p-[1px] transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl ${glowColor} ${isVisible ? 'is-visible' : ''
        }`}
      style={style}
    >
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/10 via-white/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div
        className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${gradient} opacity-0 blur-xl transition-all duration-500 group-hover:opacity-20`}
      />

      <div className="glass-strong relative flex h-full flex-col rounded-2xl p-8">
        {comingSoon && (
          <div className="absolute right-4 top-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-400">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-400" />
              Coming Soon
            </span>
          </div>
        )}

        <div className="flex items-center gap-4 mb-6">
          {/* Icon */}
          <div className={`h-14 w-14 rounded-xl bg-gradient-to-br ${gradient} p-[1px]`}>
            <div className="flex h-full w-full items-center justify-center rounded-xl bg-[#0d1425]">
              <Icon
                className={`w-6 h-6 bg-gradient-to-br ${gradient} bg-clip-text`}
                style={{
                  color: 'transparent',
                  backgroundImage:
                    'linear-gradient(to bottom right, var(--tw-gradient-stops))',
                }}
              />
              <Icon className="absolute h-6 w-6 text-white" strokeWidth={1.5} />
            </div>
          </div>

          {/* Title */}
          <h3 className="text-lg md:text-xl font-semibold text-white leading-tight">{title}</h3>
        </div>
        <p className="mb-5 flex-grow text-white/60 leading-relaxed">{description}</p>

        <div className="mb-6 flex flex-wrap gap-2">
          {features.map((feature) => (
            <span
              key={feature}
              className="rounded-lg bg-white/5 px-3 py-1 text-sm text-white/70"
            >
              {feature}
            </span>
          ))}
        </div>

        <a
          href={`https://wa.me/96877375403?text=${encodeURIComponent(whatsappMessage)}`}
          target="_blank"
          rel="noopener noreferrer"
          /* className={`w-full rounded-xl py-3 text-center font-semibold transition-all duration-300 ${comingSoon
              ? 'cursor-not-allowed bg-white/5 text-white/40'
              : `bg-gradient-to-r ${gradient} text-white hover:opacity-90 hover:shadow-lg`
            }`} */
          className={`w-full rounded-xl py-3 text-center font-semibold transition-all duration-300 ${comingSoon
            ? 'cursor-not-allowed bg-white/5 text-white/40'
            : `bg-gradient-to-r ${gradient} text-white hover:opacity-95 hover:shadow-xl hover:scale-[1.03]`
            }`}
        >
          {comingSoon ? 'Notify Me' : ctaText}
        </a>
      </div>
    </div>
  );
}
