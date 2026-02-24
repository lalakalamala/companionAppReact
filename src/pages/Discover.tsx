import { Link } from 'react-router-dom';

export default function Discover() {
  return (
    <>
      <header className="absolute top-0 left-0 right-0 z-50 px-5 pt-14 pb-4 flex items-center justify-between pointer-events-none bg-gradient-to-b from-black/90 to-transparent">
        <div className="flex items-center gap-2 pointer-events-auto">
          <span className="material-symbols-outlined text-primary text-3xl fill-1 icon-glow">offline_bolt</span>
          <span className="text-xl font-800 text-primary tracking-wide text-glow">Social Spark</span>
        </div>
        <div className="flex items-center gap-3 pointer-events-auto">
          <div className="flex p-0.5 rounded-full bg-white/10 backdrop-blur-md border border-white/5">
            <button className="px-3 py-1.5 rounded-full bg-primary text-black text-[10px] font-bold uppercase tracking-wider">Featured</button>
            <button className="px-3 py-1.5 rounded-full text-white/60 text-[10px] font-bold uppercase tracking-wider">Nearby</button>
          </div>
          <button className="w-10 h-10 rounded-full bg-white/10 border border-white/10 backdrop-blur-md flex items-center justify-center text-white">
            <span className="material-symbols-outlined text-[20px]">tune</span>
          </button>
        </div>
      </header>

      <main className="relative flex-1 w-full h-full bg-surface-light">
        <div className="relative w-full h-full overflow-hidden">
          <img className="absolute inset-0 h-full w-full object-cover animate-bg-zoom" alt="Feed Item" src="https://picsum.photos/seed/elena/800/1200" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent via-50% to-black/90"></div>
          
          <div className="absolute bottom-0 left-0 right-0 px-5 pb-36 flex flex-col gap-5">
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl px-4 py-2.5 w-fit">
              <div className="flex -space-x-2">
                <div className="w-5 h-5 rounded-full border border-black bg-zinc-800"></div>
                <div className="w-5 h-5 rounded-full border border-black bg-zinc-700"></div>
                <div className="w-5 h-5 rounded-full border border-black bg-zinc-600"></div>
              </div>
              <span className="text-xs font-semibold text-white/90">324 Sparks this week</span>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-end justify-between">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-3">
                    <Link to="/profile/elena" className="relative group pointer-events-auto">
                      <div className="story-ring">
                        <div className="w-14 h-14 rounded-full border-2 border-black overflow-hidden">
                          <img alt="Profile" className="w-full h-full object-cover" src="https://picsum.photos/seed/elena-avatar/200/200" referrerPolicy="no-referrer" />
                        </div>
                      </div>
                      <div className="absolute bottom-1 right-1 w-3.5 h-3.5 bg-[#4ADE80] rounded-full border-2 border-black shadow-[0_0_8px_#4ADE80]"></div>
                    </Link>
                    <div className="flex flex-col">
                      <div className="flex items-center gap-1.5">
                        <h2 className="text-3xl font-800 text-white tracking-tight drop-shadow-md">Elena Vance</h2>
                        <span className="material-symbols-outlined text-blue-400 text-xl fill-1">verified</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-white/80 text-sm font-medium">
                        <span className="material-symbols-outlined text-base">location_on</span>
                        <span>Brooklyn, NY • 2 miles away</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <div className="bg-black/40 backdrop-blur-md px-2 py-1 rounded-lg border border-white/10 flex items-center gap-1">
                    <span className="material-symbols-outlined text-primary text-sm fill-1">star</span>
                    <span className="text-white text-xs font-bold">4.9</span>
                  </div>
                </div>
              </div>

              <p className="text-white/90 text-sm leading-relaxed line-clamp-2 drop-shadow-sm max-w-[85%]">
                Chasing sunsets and good coffee. Looking for someone to join my weekend hiking adventures! 🏔️☕️
              </p>

              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-[10px] font-bold uppercase tracking-wider text-white">Adventure</span>
                <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-[10px] font-bold uppercase tracking-wider text-white">Coffee</span>
              </div>

              <div className="flex items-center gap-4 mt-2">
                <button className="w-14 h-14 rounded-full border border-white/20 bg-black/40 backdrop-blur-sm flex items-center justify-center text-white transition-transform active:scale-95">
                  <span className="material-symbols-outlined text-3xl">close</span>
                </button>
                <div className="flex-1 flex flex-col items-center gap-1">
                  <span className="text-[10px] font-bold text-primary tracking-widest uppercase drop-shadow-md">Starting from $60</span>
                  <Link to="/booking-success" className="w-full h-14 bg-primary text-black font-800 rounded-full shadow-[0_0_25px_rgba(255,193,7,0.5)] active:scale-95 transition-all uppercase tracking-widest text-xs flex items-center justify-center gap-2 relative animate-pulse-slow">
                    <span className="material-symbols-outlined text-xl fill-1">bolt</span>
                    Quick Spark
                  </Link>
                </div>
                <button className="w-14 h-14 rounded-full border border-primary/50 bg-primary/20 backdrop-blur-sm flex items-center justify-center text-primary shadow-[0_0_20px_rgba(255,193,7,0.3)] transition-transform active:scale-95">
                  <span className="material-symbols-outlined text-3xl fill-1">favorite</span>
                </button>
              </div>
            </div>
          </div>

          <div className="absolute right-4 bottom-72 flex flex-col gap-5 pointer-events-auto">
            <button className="flex flex-col items-center gap-1 group">
              <div className="w-11 h-11 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white border border-white/10 group-active:scale-90 transition-transform">
                <span className="material-symbols-outlined text-2xl fill-0">bookmark</span>
              </div>
              <span className="text-[10px] font-bold text-white shadow-black drop-shadow-md">Save</span>
            </button>
            <button className="flex flex-col items-center gap-1 group">
              <div className="w-11 h-11 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white border border-white/10 group-active:scale-90 transition-transform">
                <span className="material-symbols-outlined text-2xl">share</span>
              </div>
              <span className="text-[10px] font-bold text-white shadow-black drop-shadow-md">Share</span>
            </button>
            <button className="flex flex-col items-center gap-1 group">
              <div className="w-11 h-11 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white border border-white/10 group-active:scale-90 transition-transform">
                <span className="material-symbols-outlined text-2xl">more_vert</span>
              </div>
            </button>
          </div>
        </div>
      </main>
    </>
  );
}
