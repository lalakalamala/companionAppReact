import { Link, useNavigate } from 'react-router-dom';

export default function SafetyMode() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#0B0505] overflow-hidden">
      <header className="px-6 pt-14 pb-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-danger text-2xl fill-1 drop-shadow-[0_0_8px_rgba(255,59,48,0.5)]">health_and_safety</span>
          <h1 className="text-xl font-bold text-white">Safety Mode</h1>
        </div>
        <button onClick={() => navigate(-1)} className="px-4 py-2 rounded-full bg-white/5 border border-white/10 flex items-center gap-2 text-white/70 active:scale-95 transition-all">
          <span className="text-xs font-bold tracking-wider uppercase">Cancel</span>
          <span className="text-primary text-xs font-mono">0:05</span>
        </button>
      </header>

      <main className="flex-1 flex flex-col items-center px-6 pt-8 pb-10 z-10">
        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-danger/30 bg-danger/10 mb-8">
          <span className="w-2 h-2 rounded-full bg-danger animate-pulse"></span>
          <span className="text-danger text-[10px] font-bold uppercase tracking-widest">Active Monitoring</span>
        </div>

        <div className="text-center mb-12">
          <h2 className="text-3xl font-800 text-white tracking-tight leading-tight mb-3">
            Immediate assistance<br />will be dispatched
          </h2>
          <p className="text-white/50 text-sm font-medium">
            Keep holding to confirm emergency
          </p>
        </div>

        <div className="relative flex items-center justify-center w-full max-w-[280px] aspect-square mb-auto">
          <div className="absolute inset-0 rounded-full bg-danger/20 animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
          <div className="absolute inset-4 rounded-full bg-danger/30 animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite_0.5s]"></div>
          <div className="absolute inset-8 rounded-full bg-danger/40"></div>
          
          <button className="relative z-10 w-full h-full rounded-full bg-danger border-4 border-danger/50 shadow-[0_0_50px_rgba(255,59,48,0.6),inset_0_0_30px_rgba(255,255,255,0.2)] flex flex-col items-center justify-center gap-2 active:scale-95 transition-transform duration-300">
            <span className="text-5xl font-900 text-white tracking-widest drop-shadow-md">SOS</span>
            <span className="text-white/90 text-sm font-bold tracking-[0.2em] uppercase">Hold</span>
          </button>
        </div>

        <div className="w-full space-y-3 mt-12">
          <button className="w-full p-4 rounded-2xl bg-surface-light border border-white/5 flex items-center justify-between group active:scale-[0.98] transition-all">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-danger/10 flex items-center justify-center text-danger">
                <span className="material-symbols-outlined fill-1">local_police</span>
              </div>
              <div className="flex flex-col items-start">
                <span className="text-sm font-bold text-white">Call Emergency Services</span>
                <span className="text-xs text-white/50">Connect to local 911 dispatch</span>
              </div>
            </div>
            <span className="material-symbols-outlined text-white/30 group-hover:text-white/70 transition-colors">chevron_right</span>
          </button>

          <button className="w-full p-4 rounded-2xl bg-surface-light border border-white/5 flex items-center justify-between group active:scale-[0.98] transition-all">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined fill-1">my_location</span>
              </div>
              <div className="flex flex-col items-start">
                <span className="text-sm font-bold text-white">Share Live Location</span>
                <span className="text-xs text-white/50">Notify trusted contacts instantly</span>
              </div>
            </div>
            <span className="material-symbols-outlined text-white/30 group-hover:text-white/70 transition-colors">chevron_right</span>
          </button>

          <div className="grid grid-cols-2 gap-3">
            <button className="p-4 rounded-2xl bg-surface-light border border-white/5 flex flex-col items-center justify-center gap-3 active:scale-[0.98] transition-all">
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/70">
                <span className="material-symbols-outlined">notifications_off</span>
              </div>
              <span className="text-xs font-bold text-white">Silent Alarm</span>
            </button>
            <button className="p-4 rounded-2xl bg-surface-light border border-white/5 flex flex-col items-center justify-center gap-3 active:scale-[0.98] transition-all">
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/70">
                <span className="material-symbols-outlined">videocam</span>
              </div>
              <span className="text-xs font-bold text-white">Record</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
