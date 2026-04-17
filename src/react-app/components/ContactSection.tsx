import { useState } from 'react';
import { Send, Mail, MapPin, Phone, Sparkles } from 'lucide-react';
import { useScrollAnimation } from '@/react-app/hooks/useScrollAnimation';
import NawaLogo from '../../../images/nawa_logo.png';

export default function ContactSection() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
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

    try {
      const response = await fetch('https://formsubmit.co/ajax/egovpmu2022@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          phone: formState.phone || 'Not provided',
          company: formState.company || 'Not provided',
          message: formState.message,
          _subject: `New Contact Form Submission from ${formState.name}`,
        }),
      });

      if (response.ok) {
        setIsSubmitted(true);
        setFormState({ name: '', email: '', phone: '', company: '', message: '' });
      } else {
        console.error('Form submission failed:', await response.text());
        alert('Sorry, there was a problem sending your message.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Sorry, there was a problem sending your message.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden py-[120px]">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1c] via-[#080c17] to-[#050810]" />

      <div className="absolute bottom-0 left-0 h-[500px] w-[500px] -translate-x-1/4 translate-y-1/2 rounded-full bg-gradient-radial from-violet-500/10 via-transparent to-transparent" />
      <div className="absolute right-0 top-0 h-[400px] w-[400px] -translate-y-1/2 translate-x-1/4 rounded-full bg-gradient-radial from-blue-500/10 via-transparent to-transparent" />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6">
        <div
          ref={headerAnimation.ref}
          className={`animate-on-scroll mx-auto mb-16 max-w-2xl text-center ${headerAnimation.isVisible ? 'is-visible' : ''
            }`}
        >
          <span className="glass mb-6 inline-block rounded-full px-4 py-2 text-sm font-medium text-violet-400">
            Get In Touch
          </span>
          <h2 className="mb-6 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Let's Build Something <span className="text-gradient">Amazing</span>
          </h2>
          <p className="text-lg text-white/60">
            Ready to transform your digital presence? We'd love to hear about your
            project.
          </p>
        </div>

        <div className="grid items-start gap-12 lg:grid-cols-5">
          <div
            ref={contentLeftAnimation.ref}
            className={`space-y-8 animate-slide-left lg:col-span-2 ${contentLeftAnimation.isVisible ? 'is-visible' : ''
              }`}
          >
            <div>
              <h3 className="mb-6 text-2xl font-bold text-white">Contact Information</h3>
              <p className="mb-8 text-white/60">
                Fill out the form and our team will get back to you within 24 hours.
              </p>
            </div>

            <div className="space-y-6">
              <ContactInfo
                icon={Mail}
                label="Email Us"
                value="contactus@nawa.com"
                href="mailto:contactus@nawa.com"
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
                  <>Masar Al Afiya LLC, Building 2865, Al Khoud, Seeb 113, Muscat, Oman</>
                }
                href="https://maps.google.com/?q=Masar+Al+Afiya+LLC,+Building+2865,+Al+Khoud,+Seeb+113,+Muscat,+Oman"
              />
            </div>

            <div className="border-t border-white/10 pt-8">
              <div className="mb-3 flex items-center gap-2 text-sm font-medium text-white/80">
                <Sparkles className="h-4 w-4 text-blue-400" />
                Our Commitment
              </div>
              <p className="text-sm leading-relaxed text-white/50">
                We believe in building lasting relationships founded on trust,
                transparency, and technical excellence. When you partner with NAWA,
                you choose a dedicated team that prioritizes your success and data
                security above all else.
              </p>
            </div>
          </div>

          <div
            ref={contentRightAnimation.ref}
            className={`animate-slide-right lg:col-span-3 ${contentRightAnimation.isVisible ? 'is-visible' : ''
              }`}
          >
            <div className="glass relative overflow-hidden rounded-2xl border border-white/10 p-8">
              <div className="absolute right-0 top-0 h-32 w-32 bg-gradient-to-br from-blue-500/20 to-violet-500/20 blur-3xl" />

              {isSubmitted ? (
                <div className="py-12 text-center">
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-500">
                    <Send className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="mb-3 text-2xl font-bold text-white">Message Sent!</h3>
                  <p className="text-white/60">
                    Thank you for reaching out. We'll be in touch within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="relative space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <FormInput
                      label="Your Name"
                      placeholder="Vikki"
                      value={formState.name}
                      onChange={(v) => setFormState({ ...formState, name: v })}
                      required
                    />
                    <FormInput
                      label="Phone Number"
                      type="tel"
                      placeholder="Your Phone Number"
                      value={formState.phone}
                      maxLength={13}
                      onChange={(v) => {
                        setFormState({ ...formState, phone: v.replace(/[^0-9+]/g, '') });
                      }}
                    />
                  </div>
                  <FormInput
                    label="Email Address"
                    type="email"
                    placeholder="vikki@company.com"
                    value={formState.email}
                    onChange={(v) => setFormState({ ...formState, email: v })}
                    required
                  />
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
                    className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-500 to-violet-500 px-8 py-4 text-lg font-semibold text-white transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <footer
          ref={footerAnimation.ref}
          className={`mt-24 border-t border-white/10 pt-12 animate-fade-in ${footerAnimation.isVisible ? 'is-visible' : ''
            }`}
        >
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-3">
              <img src={NawaLogo} alt="NAWA Logo" className="h-10 w-auto object-contain" />
              <span className="text-lg font-semibold text-white">NAWA - The Core</span>
            </div>
            <p className="text-sm text-white/40">(c) 2026 NAWA. All rights reserved.</p>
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
      className={`group flex items-start gap-4 ${href ? 'cursor-pointer transition-opacity hover:opacity-90' : ''
        }`}
    >
      <div className="glass flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors group-hover:border-blue-500/50">
        <Icon className="h-5 w-5 text-blue-400" />
      </div>
      <div>
        <div className="mb-1 text-sm text-white/50">{label}</div>
        <div
          className={`font-medium text-white ${href ? 'transition-colors group-hover:text-blue-400' : ''
            }`}
        >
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
  maxLength?: number;
}

function FormInput({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  required,
  maxLength,
}: FormInputProps) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-white/70">
        {label}
        {required && <span className="ml-1 text-violet-400">*</span>}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        maxLength={maxLength}
        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white transition-all placeholder:text-white/30 focus:border-blue-500/50 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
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

function FormTextarea({
  label,
  placeholder,
  value,
  onChange,
  required,
}: FormTextareaProps) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-white/70">
        {label}
        {required && <span className="ml-1 text-violet-400">*</span>}
      </label>
      <textarea
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        rows={5}
        className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white transition-all placeholder:text-white/30 focus:border-blue-500/50 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
      />
    </div>
  );
}
