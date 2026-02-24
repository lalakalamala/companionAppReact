import { Link } from 'react-router-dom';

export default function BookingSuccess() {
  return (
    <div className="relative h-screen w-full max-w-[430px] mx-auto flex flex-col bg-charcoal overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="confetti-piece top-[10%] left-[10%] rotate-45"></div>
        <div className="confetti-piece top-[20%] right-[15%] -rotate-12"></div>
        <div className="confetti-piece top-[40%] left-[5%] rotate-12"></div>
        <div className="confetti-piece top-[15%] left-[50%] rotate-90 opacity-40"></div>
        <div className="confetti-piece bottom-[30%] right-[10%] rotate-45"></div>
        <div className="confetti-piece bottom-[20%] left-[20%] -rotate-45"></div>
        <div className="confetti-piece top-[60%] right-[5%] rotate-12 opacity-50"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-primary/10 blur-[100px] rounded-full"></div>
      </div>

      <header className="absolute top-0 left-0 right-0 z-50 px-5 pt-14 pb-4 flex items-center justify-end">
        <Link to="/" className="w-10 h-10 rounded-full bg-surface/50 border border-white/10 backdrop-blur-md flex items-center justify-center text-white active:scale-95 transition-transform">
          <span className="material-symbols-outlined">close</span>
        </Link>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-6 relative z-10 w-full text-center">
        <div className="relative mb-10">
          <div className="absolute -inset-1 rounded-full border-2 border-primary glow-ring opacity-80 animate-pulse-slow"></div>
          <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-charcoal bg-surface">
            <img alt="Elena Vance" className="w-full h-full object-cover" src="https://picsum.photos/seed/elena-avatar/200/200" referrerPolicy="no-referrer" />
          </div>
          <div className="absolute -bottom-2 -right-2 w-14 h-14 bg-charcoal rounded-full flex items-center justify-center border-4 border-charcoal">
            <div className="w-full h-full rounded-full bg-primary flex items-center justify-center check-glow shadow-lg">
              <span className="material-symbols-outlined text-black text-3xl font-bold">check</span>
            </div>
          </div>
        </div>

        <div className="space-y-3 mb-12">
          <h1 className="text-4xl font-800 text-primary tracking-tight drop-shadow-lg">You're Sparked!</h1>
          <p className="text-white/60 text-lg font-medium">Your date is confirmed with Elena.</p>
          
          <div className="mt-4 py-3 px-6 bg-surface/50 border border-white/5 rounded-2xl inline-flex flex-col gap-1 backdrop-blur-sm">
            <div className="text-2xl font-bold text-white tracking-wide">Saturday, Nov 18</div>
            <div className="text-primary font-bold uppercase tracking-widest text-sm">8:00 PM</div>
          </div>
        </div>
      </main>

      <footer className="px-6 pb-10 w-full space-y-4 z-20">
        <button className="w-full h-14 bg-primary text-black font-800 rounded-2xl shadow-[0_0_20px_rgba(255,193,7,0.3)] active:scale-[0.98] transition-all uppercase tracking-wider text-sm flex items-center justify-center gap-2">
          <span className="material-symbols-outlined text-xl fill-1">calendar_today</span>
          Add to Calendar
        </button>
        <Link to="/chats" className="w-full h-14 glass-button text-white font-bold rounded-2xl active:scale-[0.98] transition-all uppercase tracking-wider text-sm flex items-center justify-center gap-2 hover:bg-white/10">
          <span className="material-symbols-outlined text-xl">chat_bubble</span>
          Message Elena
        </Link>
      </footer>
    </div>
  );
}
