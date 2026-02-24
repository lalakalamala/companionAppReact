import { Link } from 'react-router-dom';

export default function Schedule() {
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-charcoal">
      <header className="px-6 pt-14 pb-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-primary text-2xl fill-1 icon-glow">offline_bolt</span>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-white/50 uppercase tracking-widest">Social Spark</span>
            <h1 className="text-xl font-bold text-primary">My Schedule</h1>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="w-10 h-10 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
            <span className="material-symbols-outlined text-[20px]">calendar_month</span>
          </button>
          <button className="w-10 h-10 rounded-full bg-surface-light border border-white/10 flex items-center justify-center text-white">
            <span className="material-symbols-outlined text-[20px]">notifications</span>
          </button>
        </div>
      </header>

      <div className="px-6 py-2">
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
          <button className="px-5 py-2 rounded-full bg-primary text-black font-bold text-sm whitespace-nowrap">Upcoming</button>
          <button className="px-5 py-2 rounded-full bg-surface-light border border-white/10 text-white/70 font-medium text-sm whitespace-nowrap">Pending</button>
          <button className="px-5 py-2 rounded-full bg-surface-light border border-white/10 text-white/70 font-medium text-sm whitespace-nowrap">Completed</button>
        </div>
      </div>

      <main className="flex-1 overflow-y-auto px-6 pb-32 space-y-4 mt-2">
        <div className="relative w-full rounded-[32px] bg-gradient-to-b from-white/10 to-surface-light border border-white/10 overflow-hidden p-6">
          <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center">
            <span className="material-symbols-outlined text-white">more_vert</span>
          </div>
          
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 mb-12">
            <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
            <span className="text-primary text-[10px] font-bold uppercase tracking-widest">Confirmed</span>
          </div>

          <div className="flex flex-col gap-1 mb-6">
            <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest">
              <span>Tonight</span>
              <span className="w-1 h-1 rounded-full bg-primary"></span>
              <span>7:00 PM - 9:00 PM</span>
              <span className="material-symbols-outlined text-sm">wb_twilight</span>
            </div>
            <h2 className="text-3xl font-800 text-white tracking-tight">Dinner with Elena</h2>
            <div className="flex items-center gap-1.5 text-white/60 mt-1">
              <span className="material-symbols-outlined text-sm">location_on</span>
              <span className="text-sm font-medium">Nobu Downtown, NYC</span>
            </div>
          </div>

          <div className="flex gap-3 mb-8">
            <button className="flex-1 py-3 rounded-xl bg-primary text-black font-bold text-sm flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-lg">directions</span>
              Get Directions
            </button>
            <button className="flex-1 py-3 rounded-xl bg-white/10 border border-white/10 text-white font-bold text-sm flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-lg">edit</span>
              Modify
            </button>
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full border border-primary p-0.5">
                <img alt="Elena" className="w-full h-full rounded-full object-cover" src="https://picsum.photos/seed/elena-avatar/200/200" referrerPolicy="no-referrer" />
              </div>
              <div className="flex flex-col">
                <span className="text-white font-bold text-sm">Elena R.</span>
                <span className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Social Companion</span>
              </div>
            </div>
            <Link to="/session/active" className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-black">
              <span className="material-symbols-outlined fill-1">chat</span>
            </Link>
          </div>
        </div>

        <div className="flex gap-4 p-4 rounded-2xl bg-surface-light border border-white/5">
          <div className="w-24 h-24 rounded-xl bg-zinc-800 overflow-hidden shrink-0">
            <img alt="Gallery" className="w-full h-full object-cover opacity-80" src="https://picsum.photos/seed/gallery/200/200" referrerPolicy="no-referrer" />
          </div>
          <div className="flex flex-col justify-center flex-1">
            <div className="flex items-center justify-between mb-1">
              <span className="text-primary text-[10px] font-bold uppercase tracking-widest">Sat, Nov 18 • 2:00 PM</span>
              <span className="material-symbols-outlined text-white/40 text-lg">more_vert</span>
            </div>
            <h3 className="text-white font-bold text-base mb-1">Private Gallery Tour</h3>
            <div className="flex items-center gap-1 text-white/50 text-xs mb-3">
              <span className="material-symbols-outlined text-[14px]">location_on</span>
              <span>MoMA, Midtown</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-zinc-700 overflow-hidden">
                  <img alt="Marcus" className="w-full h-full object-cover" src="https://picsum.photos/seed/marcus/100/100" referrerPolicy="no-referrer" />
                </div>
                <span className="text-white/60 text-xs">With Marcus L.</span>
              </div>
              <span className="px-2 py-0.5 rounded border border-white/10 text-white/40 text-[10px] font-medium">Pending</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
