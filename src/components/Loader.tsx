import { useEffect, useState } from 'react';
import { Coffee } from 'lucide-react';

export default function Loader() {
  const [hidden, setHidden] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setHidden(true), 1400);
    const t2 = setTimeout(() => setGone(true), 2200);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  if (gone) return null;

  return (
    <div
      className={`fixed inset-0 z-[200] flex flex-col items-center justify-center bg-noir transition-opacity duration-700 ${
        hidden ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="relative flex h-20 w-20 items-center justify-center">
        <div className="absolute inset-0 animate-spin-slow rounded-full border border-gold/20 border-t-gold" />
        <Coffee size={28} className="text-gold animate-pulse" />
      </div>
      <div className="mt-6 font-heading text-2xl font-bold tracking-wider text-white">
        LE <span className="text-gold">NORDET</span>
      </div>
      <div className="mt-3 h-px w-32 overflow-hidden bg-white/10">
        <div className="h-full w-1/2 animate-[shimmer_1.4s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-gold to-transparent" />
      </div>
    </div>
  );
}
