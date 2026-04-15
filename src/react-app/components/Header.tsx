import { useState, useEffect } from 'react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [lang, setLang] = useState<'en' | 'ar'>('en');
  const [translateReady, setTranslateReady] = useState(false);

  useEffect(() => {
    if (!document.getElementById('google-translate-script')) {
      (window as any).googleTranslateElementInit = () => {
        new (window as any).google.translate.TranslateElement(
          {
            pageLanguage: 'en',
            includedLanguages: 'en,ar',
            autoDisplay: false,
          },
          'google_translate_element'
        );
        setTranslateReady(true);
      };

      const script = document.createElement('script');
      script.id = 'google-translate-script';
      script.src =
        '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      script.async = true;
      document.body.appendChild(script);
    } else {
      setTranslateReady(true);
    }
  }, []);

  useEffect(() => {
    const style = document.createElement('style');
    style.id = 'gt-hide-style';
    style.innerHTML = `
      #google_translate_element { display: none !important; }
      .goog-te-banner-frame, .skiptranslate { display: none !important; }
      body { top: 0 !important; }
      .goog-te-spinner-pos { display: none !important; }
    `;
    if (!document.getElementById('gt-hide-style')) {
      document.head.appendChild(style);
    }
  }, []);

  const switchLanguage = (target: 'en' | 'ar') => {
    if (!translateReady) return;

    if (target === 'en') {
      const iframe = document.querySelector(
        '.goog-te-banner-frame'
      ) as HTMLIFrameElement;
      if (iframe) {
        const restore = iframe.contentDocument?.getElementById(
          'restore'
        ) as HTMLAnchorElement | null;
        restore?.click();
      } else {
        document.cookie =
          'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
        document.cookie =
          'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=' +
          window.location.hostname;
        window.location.reload();
      }
    } else {
      const select = document.querySelector(
        '.goog-te-combo'
      ) as HTMLSelectElement | null;
      if (select) {
        select.value = target;
        select.dispatchEvent(new Event('change'));
      }
    }
    setLang(target);
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
          ? 'py-4 glass border-b border-white/5'
          : 'py-6 bg-transparent'
        }`}
    >
      <div id="google_translate_element" aria-hidden="true" />

      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-violet-500 rounded-xl rotate-6 group-hover:rotate-12 transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-violet-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">N</span>
            </div>
          </div>
          <span className="text-xl font-bold text-white">NAWA - The Core</span>
        </a>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {['Services', 'About', 'Process', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-white/70 hover:text-white transition-colors duration-300 relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-violet-500 group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden sm:flex items-center gap-4">


          {/* CTA Button */}
          <a
            href="#contact"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-500 to-violet-500 hover:from-blue-400 hover:to-violet-400 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25"
          >
            Get Started
          </a>

          {/* Custom Language Toggle */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
            {(['en', 'ar'] as const).map((l) => (
              <button
                key={l}
                onClick={() => switchLanguage(l)}
                disabled={!translateReady}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${lang === l
                    ? 'bg-gradient-to-r from-blue-500 to-violet-500 text-white shadow-lg shadow-blue-500/25'
                    : 'text-white/50 hover:text-white/80'
                  }`}
              >
                {l === 'en' ? 'EN' : '\u0639\u0631\u0628\u064a'}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
