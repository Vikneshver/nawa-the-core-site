import { useState } from 'react';
import { Send, Mail, MapPin, Phone, Sparkles } from 'lucide-react';
import { useScrollAnimation } from '@/react-app/hooks/useScrollAnimation';

export default function ContactSection() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const headerAnimation = useScrollAnimation();
  const contentLeftAnimation = useScrollAnimation();
  const contentRightAnimation = useScrollAnimation();
  const footerAnimation = useScrollAnimation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-[120px] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1c] via-[#080c17] to-[#050810]" />
      
      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-radial from-violet-500/10 via-transparent to-transparent rounded-full translate-y-1/2 -translate-x-1/4" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-radial from-blue-500/10 via-transparent to-transparent rounded-full -translate-y-1/2 translate-x-1/4" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6">
        {/* Section Header */}
        <div 
          ref={headerAnimation.ref}
          className={`text-center max-w-2xl mx-auto mb-16 animate-on-scroll ${headerAnimation.isVisible ? 'is-visible' : ''}`}
        >
          <span className="inline-block px-4 py-2 rounded-full glass text-sm font-medium text-violet-400 mb-6">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Let's Build Something{' '}
            <span className="text-gradient">Amazing</span>
          </h2>
          <p className="text-lg text-white/60">
            Ready to transform your digital presence? We'd love to hear about your project.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Contact Info */}
          <div 
            ref={contentLeftAnimation.ref}
            className={`lg:col-span-2 space-y-8 animate-slide-left ${contentLeftAnimation.isVisible ? 'is-visible' : ''}`}
          >
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
              <p className="text-white/60 mb-8">
                Fill out the form and our team will get back to you within 24 hours.
              </p>
            </div>

            <div className="space-y-6">
              <ContactInfo 
                icon={Mail} 
                label="Email Us" 
                value="hello@nawa.com" 
                href="mailto:hello@nawa.com"
              />
              <ContactInfo 
                icon={Phone} 
                label="Call Us" 
                value="+968 7737 5403" 
                href="tel:+96877375403"
              />
              <ContactInfo 
                icon={MapPin} 
                label="Visit Us" 
                value={
                  <>
                    Masar Al Afiya LLC, Building 2865, Al Khoud, Seeb 113, Muscat, Oman
                  </>
                }
                href="https://maps.google.com/?q=Masar+Al+Afiya+LLC,+Building+2865,+Al+Khoud,+Seeb+113,+Muscat,+Oman"
              />
            </div>

            {/* Trust Statement */}
            <div className="pt-8 border-t border-white/10">
              <div className="flex items-center gap-2 text-white/80 font-medium text-sm mb-3">
                <Sparkles className="w-4 h-4 text-blue-400" />
                Our Commitment
              </div>
              <p className="text-white/50 text-sm leading-relaxed">
                We believe in building lasting relationships founded on trust, transparency, and technical excellence. When you partner with NAWA, you choose a dedicated team that prioritizes your success and data security above all else.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div 
            ref={contentRightAnimation.ref}
            className={`lg:col-span-3 animate-slide-right ${contentRightAnimation.isVisible ? 'is-visible' : ''}`}
          >
            <div className="glass rounded-2xl p-8 border border-white/10 relative overflow-hidden">
              {/* Gradient accent */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-violet-500/20 blur-3xl" />
              
              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center mx-auto mb-6">
                    <Send className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">Message Sent!</h3>
                  <p className="text-white/60">
                    Thank you for reaching out. We'll be in touch within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="relative space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <FormInput
                      label="Your Name"
                      placeholder="John Doe"
                      value={formState.name}
                      onChange={(v) => setFormState({ ...formState, name: v })}
                      required
                    />
                    <FormInput
                      label="Email Address"
                      type="email"
                      placeholder="john@company.com"
                      value={formState.email}
                      onChange={(v) => setFormState({ ...formState, email: v })}
                      required
                    />
                  </div>
                  <FormInput
                    label="Company"
                    placeholder="Your Company Name"
                    value={formState.company}
                    onChange={(v) => setFormState({ ...formState, company: v })}
                  />
                  <FormTextarea
                    label="Your Message"
                    placeholder="Tell us about your project..."
                    value={formState.message}
                    onChange={(v) => setFormState({ ...formState, message: v })}
                    required
                  />
                  
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-8 rounded-xl bg-gradient-to-r from-blue-500 to-violet-500 text-white font-semibold text-lg flex items-center justify-center gap-3 hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed group"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer 
          ref={footerAnimation.ref}
          className={`mt-24 pt-12 border-t border-white/10 animate-fade-in ${footerAnimation.isVisible ? 'is-visible' : ''}`}
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-white font-bold text-lg">
                N
              </div>
              <span className="text-white font-semibold text-lg">NAWA - The Core</span>
            </div>
            <div className="flex items-center gap-8 text-white/50 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookies</a>
            </div>
            <p className="text-white/40 text-sm">
              © 2026 NAWA. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </section>
  );
}

interface ContactInfoProps {
  icon: React.ElementType;
  label: string;
  value: React.ReactNode;
  href?: string;
}

function ContactInfo({ icon: Icon, label, value, href }: ContactInfoProps) {
  const Wrapper = href ? 'a' : 'div';
  return (
    <Wrapper 
      href={href}
      target={href?.startsWith('http') ? '_blank' : undefined}
      rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
      className={`flex items-start gap-4 group ${href ? 'cursor-pointer hover:opacity-90 transition-opacity' : ''}`}
    >
      <div className="w-12 h-12 rounded-xl glass flex items-center justify-center shrink-0 group-hover:border-blue-500/50 transition-colors">
        <Icon className="w-5 h-5 text-blue-400" />
      </div>
      <div>
        <div className="text-white/50 text-sm mb-1">{label}</div>
        <div className={`text-white font-medium ${href ? 'group-hover:text-blue-400 transition-colors' : ''}`}>
          {value}
        </div>
      </div>
    </Wrapper>
  );
}

interface FormInputProps {
  label: string;
  type?: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
}

function FormInput({ label, type = 'text', placeholder, value, onChange, required }: FormInputProps) {
  return (
    <div>
      <label className="block text-white/70 text-sm font-medium mb-2">
        {label}
        {required && <span className="text-violet-400 ml-1">*</span>}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all"
      />
    </div>
  );
}

interface FormTextareaProps {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
}

function FormTextarea({ label, placeholder, value, onChange, required }: FormTextareaProps) {
  return (
    <div>
      <label className="block text-white/70 text-sm font-medium mb-2">
        {label}
        {required && <span className="text-violet-400 ml-1">*</span>}
      </label>
      <textarea
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        rows={5}
        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all resize-none"
      />
    </div>
  );
}
