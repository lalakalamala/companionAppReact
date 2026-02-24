import { Link, useNavigate } from 'react-router-dom';

export default function ActiveSession() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-charcoal overflow-x-hidden shadow-2xl">
      <div className="absolute top-0 left-0 w-full h-[500px] bg-[radial-gradient(circle_at_50%_0%,rgba(255,193,7,0.12)_0%,transparent_70%)] pointer-events-none z-0"></div>
      
      <header className="relative z-10 px-6 pt-14 pb-4 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-surface/50 border border-white/10 backdrop-blur-md flex items-center justify-center text-white active:scale-95 transition-transform">
          <span className="material-symbols-outlined text-[20px]">arrow_back</span>
        </button>
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-2xl fill-1">offline_bolt</span>
          <span className="text-sm font-800 tracking-wider uppercase text-white/80">Active Session</span>
        </div>
        <button className="w-10 h-10 rounded-full bg-surface/50 border border-white/10 backdrop-blur-md flex items-center justify-center text-white active:scale-95 transition-transform">
          <span className="material-symbols-outlined text-[20px]">more_vert</span>
        </button>
      </header>

      <main className="relative z-10 flex-1 flex flex-col items-center px-6 pt-4 pb-32">
        <div className="relative w-60 h-60 mb-6 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full shadow-[0_0_30px_rgba(255,193,7,0.4),inset_0_0_20px_rgba(255,193,7,0.4)] border-4 border-primary opacity-80"></div>
          <div className="absolute inset-2 rounded-full overflow-hidden border-4 border-charcoal bg-surface">
            <img alt="Elena Vance" className="w-full h-full object-cover opacity-80 mix-blend-overlay" src="https://picsum.photos/seed/elena/400/400" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent"></div>
          </div>
          
          <div className="relative z-20 flex flex-col items-center text-center">
            <span className="text-white/70 text-[10px] font-bold tracking-[0.2em] uppercase mb-1">Remaining</span>
            <h1 className="text-4xl font-800 text-white tabular-nums tracking-tight drop-shadow-lg">01:42:15</h1>
            <div className="flex items-center gap-1 mt-2 bg-primary/20 backdrop-blur-md px-3 py-1 rounded-full border border-primary/30">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              <span className="text-primary text-[10px] font-bold uppercase tracking-wide">Live Tracking</span>
            </div>
          </div>
          
          <svg className="absolute inset-[-10px] w-[calc(100%+20px)] h-[calc(100%+20px)] -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" fill="transparent" r="46" stroke="rgba(255,255,255,0.05)" strokeWidth="2"></circle>
            <circle cx="50" cy="50" fill="transparent" r="46" stroke="#FFC107" strokeDasharray="289" strokeDashoffset="60" strokeLinecap="round" strokeWidth="2.5"></circle>
          </svg>
        </div>

        <button className="mb-8 flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-white/80 active:scale-95 transition-all hover:bg-white/10">
          <span className="material-symbols-outlined text-lg">share_reviews</span>
          <span className="text-xs font-bold uppercase tracking-widest">Share Live Link</span>
        </button>

        <div className="text-center mb-6">
          <h2 className="text-2xl font-800 text-primary text-glow tracking-tight mb-1">Session in Progress</h2>
          <p className="text-white/50 text-xs font-medium px-8">Session tracking is active. Real-time location is being shared with your emergency contacts.</p>
        </div>

        <div className="w-full bg-surface border border-white/5 rounded-2xl overflow-hidden backdrop-blur-sm shadow-xl mb-4">
          <div className="flex items-center gap-4 p-5 border-b border-white/5">
            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
              <span className="material-symbols-outlined text-white/80">person</span>
            </div>
            <div className="flex-1">
              <p className="text-[10px] text-white/40 uppercase font-bold tracking-wider mb-0.5">Companion</p>
              <p className="text-base font-bold text-white">Elena Vance</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 p-5">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-primary mb-1">
                <span className="material-symbols-outlined text-lg">location_on</span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-white/40">Location</span>
              </div>
              <p className="text-sm font-semibold text-white pl-6 truncate">Nobu Downtown</p>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-primary mb-1">
                <span className="material-symbols-outlined text-lg">schedule</span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-white/40">Start Time</span>
              </div>
              <p className="text-sm font-semibold text-white pl-6">8:00 PM</p>
            </div>
          </div>
          
          <details className="group border-t border-white/5">
            <summary className="flex items-center justify-between p-4 cursor-pointer list-none hover:bg-white/5 transition-colors [&::-webkit-details-marker]:hidden">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-xl">list_alt</span>
                <span className="text-xs font-bold uppercase tracking-widest text-white/70">Session Activities</span>
              </div>
              <span className="material-symbols-outlined text-white/40 transition-transform group-open:rotate-180">expand_more</span>
            </summary>
            <div className="px-5 pb-5 pt-2">
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-sm mt-0.5">check_circle</span>
                  <span className="text-sm text-white/80">Dinner & Drinks at Main Lounge</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-sm mt-0.5">check_circle</span>
                  <span className="text-sm text-white/80">Evening walk through Seaport District</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-sm mt-0.5">check_circle</span>
                  <span className="text-sm text-white/80">Drop-off at residence (11:00 PM)</span>
                </li>
              </ul>
            </div>
          </details>
        </div>
      </main>

      <button className="fixed bottom-32 right-6 w-14 h-14 rounded-full bg-primary text-charcoal shadow-2xl flex items-center justify-center z-50 active:scale-90 transition-transform">
        <span className="material-symbols-outlined font-bold">chat_bubble</span>
      </button>

      <footer className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto p-6 pb-10 bg-gradient-to-t from-charcoal via-charcoal to-transparent z-40">
        <div className="flex gap-3">
          <Link to="/session/sos" className="flex-[1] h-14 rounded-xl border border-danger/50 bg-surface/80 backdrop-blur-md text-white font-bold flex flex-col items-center justify-center transition-all active:scale-95 shadow-[0_0_15px_rgba(255,59,48,0.1)] animate-[subtle-red-pulse_2s_infinite_ease-in-out]">
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-danger text-lg">help</span>
              <span className="material-symbols-outlined text-danger text-lg">sos</span>
            </div>
            <span className="text-[10px] uppercase tracking-[0.1em] mt-0.5">Safety / Help</span>
          </Link>
          <button className="flex-[2] h-14 rounded-xl bg-primary text-charcoal font-800 flex items-center justify-center gap-2 active:scale-95 transition-all shadow-[0_0_20px_rgba(255,193,7,0.3)]">
            <span className="material-symbols-outlined fill-1">update</span>
            <span className="text-sm uppercase tracking-wider">Extend Session</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
