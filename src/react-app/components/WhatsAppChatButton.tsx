import { useEffect, useState } from 'react';

const WHATSAPP_NUMBER = '96877375403';
const WHATSAPP_MESSAGE = encodeURIComponent(
  'Hi NAWA, I am interested in getting more customers for my business. Can I get a free audit?'
);

export default function WhatsAppChatButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const contactSection = document.getElementById('contact');

    if (!contactSection) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.3 }
    );

    observer.observe(contactSection);

    return () => observer.disconnect();
  }, []);

  if (!isVisible) return null;

  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-[60] flex items-center gap-3 rounded-full bg-[#25D366] px-5 py-3 text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-[#20ba5a]"
    >
      <svg viewBox="0 0 32 32" className="h-6 w-6 fill-current" aria-hidden="true">
        <path d="M19.11 17.34c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.28-.47-2.43-1.5-.9-.8-1.5-1.8-1.68-2.1-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.48-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.5s1.07 2.9 1.22 3.1c.15.2 2.1 3.2 5.1 4.48.7.3 1.26.48 1.7.62.72.23 1.37.2 1.88.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.43-.07-.12-.27-.2-.57-.35Z" />
        <path d="M16.02 3.2c-6.98 0-12.64 5.66-12.64 12.64 0 2.22.58 4.39 1.68 6.31L3.2 28.8l6.82-1.8a12.6 12.6 0 0 0 6 1.53h.01c6.98 0 12.64-5.66 12.64-12.64S23 3.2 16.02 3.2Zm0 23.1h-.01a10.45 10.45 0 0 1-5.33-1.46l-.38-.22-4.05 1.07 1.08-3.95-.25-.4a10.42 10.42 0 0 1-1.6-5.5c0-5.77 4.7-10.47 10.48-10.47 2.8 0 5.42 1.1 7.4 3.08a10.4 10.4 0 0 1 3.06 7.4c0 5.77-4.7 10.46-10.47 10.46Z" />
      </svg>
      <span className="text-sm font-semibold md:text-base">Get Free Audit</span>
    </a>
  );
}
