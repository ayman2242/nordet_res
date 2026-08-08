import { useEffect, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

export default function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 transition-all duration-500 ${
        visible ? 'opacity-100 translate-y-0' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      {/* Tooltip bubble */}
      <div
        className={`glass-dark overflow-hidden rounded-2xl transition-all duration-300 ${
          open ? 'max-w-xs opacity-100' : 'max-w-0 opacity-0'
        }`}
      >
        <div className="flex items-start gap-3 p-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/15">
            <MessageCircle size={18} className="text-gold" />
          </div>
          <div>
            <div className="text-sm font-semibold text-white">Chat with Le Nordet</div>
            <div className="mt-1 text-xs text-white/60">We typically reply within minutes.</div>
            <a
              href="https://wa.me/33142861890"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold mt-3 inline-block rounded-full px-4 py-2 text-xs font-semibold"
            >
              Start Chat
            </a>
          </div>
          <button onClick={() => setOpen(false)} aria-label="Close chat" className="text-white/40 hover:text-white">
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Floating button */}
      <button
        onClick={() => setOpen(!open)}
        className="flex h-14 w-14 animate-pulse-gold items-center justify-center rounded-full bg-gradient-to-br from-gold-light to-gold-dark text-noir shadow-gold-lg transition-transform hover:scale-110"
        aria-label="Contact us on WhatsApp"
      >
        <MessageCircle size={26} />
      </button>
    </div>
  );
}
