import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function SessionComplete() {
  const navigate = useNavigate();
  const [rating, setRating] = useState(4);

  return (
    <div className="relative h-screen w-full flex flex-col bg-charcoal overflow-hidden">
      <header className="absolute top-0 left-0 right-0 z-50 px-6 pt-14 pb-4 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-2 pointer-events-auto">
          <span className="text-sm font-semibold text-white/50 tracking-wide uppercase">Session Complete</span>
        </div>
        <button onClick={() => navigate('/')} className="pointer-events-auto px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 transition-colors border border-white/10 text-white/60 text-xs font-bold uppercase tracking-wider">
          Skip
        </button>
      </header>

      <main className="relative flex-1 w-full h-full flex flex-col px-6 pt-24 overflow-y-auto pb-32">
        <div className="flex flex-col items-center justify-center mt-4 mb-8">
          <div className="relative">
            <div className="w-28 h-28 rounded-full p-[2px] bg-gradient-to-tr from-primary to-transparent shadow-[0_0_30px_rgba(255,193,7,0.3)]">
              <img alt="Companion Avatar" className="w-full h-full rounded-full object-cover border-2 border-charcoal" src="https://picsum.photos/seed/elena-avatar/200/200" referrerPolicy="no-referrer" />
            </div>
            <div className="absolute -bottom-2 -right-2 bg-charcoal rounded-full p-1 border border-white/10">
              <div className="w-8 h-8 bg-surface-light rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-lg fill-1">check_circle</span>
              </div>
            </div>
          </div>
          <h1 className="mt-5 text-2xl font-800 text-white tracking-tight">Rate Elena</h1>
          <p className="text-white/50 text-sm font-medium mt-1">How was your Spark session?</p>
        </div>

        <div className="flex flex-col items-center gap-2 mb-10">
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button key={star} onClick={() => setRating(star)} className="group transition-transform active:scale-90">
                <span className={`material-symbols-outlined text-4xl ${star <= rating ? 'text-primary fill-1 icon-glow' : 'text-white/20'}`}>star</span>
              </button>
            ))}
          </div>
          <span className="text-primary font-bold text-lg tracking-wide">Excellent!</span>
        </div>

        <div className="mb-8">
          <h3 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-4 ml-1">What was the vibe?</h3>
          <div className="flex flex-wrap gap-3">
            <button className="px-4 py-2.5 rounded-xl border border-primary bg-primary/20 text-primary text-xs font-bold tracking-wide transition-all">
              Great Conversationalist
            </button>
            <button className="px-4 py-2.5 rounded-xl border border-white/10 bg-surface-light text-white/70 text-xs font-bold tracking-wide hover:bg-white/5 transition-all">
              Punctual
            </button>
            <button className="px-4 py-2.5 rounded-xl border border-white/10 bg-surface-light text-white/70 text-xs font-bold tracking-wide hover:bg-white/5 transition-all">
              Energetic
            </button>
            <button className="px-4 py-2.5 rounded-xl border border-white/10 bg-surface-light text-white/70 text-xs font-bold tracking-wide hover:bg-white/5 transition-all">
              Good Listener
            </button>
            <button className="px-4 py-2.5 rounded-xl border border-white/10 bg-surface-light text-white/70 text-xs font-bold tracking-wide hover:bg-white/5 transition-all">
              Fun
            </button>
            <button className="px-4 py-2.5 rounded-xl border border-primary bg-primary/20 text-primary text-xs font-bold tracking-wide transition-all">
              Authentic
            </button>
          </div>
        </div>

        <div className="mb-6 flex-1">
          <h3 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-4 ml-1">Private Note (Optional)</h3>
          <div className="relative">
            <textarea className="w-full h-32 bg-surface-light/50 border border-white/10 rounded-2xl p-4 text-sm text-white placeholder-white/30 focus:ring-1 focus:ring-primary focus:border-primary transition-all resize-none glass-panel outline-none" placeholder="Share more details about your experience..."></textarea>
            <div className="absolute bottom-3 right-3 pointer-events-none">
              <span className="text-[10px] text-white/20 font-mono">0/300</span>
            </div>
          </div>
        </div>
      </main>

      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-charcoal via-charcoal to-transparent z-50">
        <Link to="/" className="w-full py-4 rounded-full bg-primary text-charcoal font-800 text-sm tracking-widest uppercase shadow-[0_0_20px_rgba(255,193,7,0.3)] active:scale-[0.98] transition-all flex items-center justify-center gap-2 hover:bg-[#ffca2c]">
          <span>Submit Feedback</span>
          <span className="material-symbols-outlined text-lg">arrow_forward</span>
        </Link>
      </div>
    </div>
  );
}
