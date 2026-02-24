import { Link } from 'react-router-dom';

export default function ChatList() {
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-charcoal pb-32">
      <header className="px-6 pt-14 pb-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-primary text-2xl fill-1 icon-glow">offline_bolt</span>
          <h1 className="text-xl font-bold text-primary">Social Spark</h1>
        </div>
        <button className="w-10 h-10 rounded-full bg-surface-light border border-white/10 flex items-center justify-center text-white">
          <span className="material-symbols-outlined text-[20px]">edit_square</span>
        </button>
      </header>

      <div className="px-6 py-2">
        <div className="relative w-full mb-4">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-white/40 text-xl">search</span>
          <input className="w-full bg-surface-light border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-white placeholder-white/40 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all" placeholder="Search chats..." type="text" />
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
          <button className="px-5 py-2 rounded-full bg-primary text-black font-bold text-sm whitespace-nowrap">All</button>
          <button className="px-5 py-2 rounded-full bg-surface-light border border-white/10 text-white/70 font-medium text-sm whitespace-nowrap">Unread</button>
          <button className="px-5 py-2 rounded-full bg-surface-light border border-white/10 text-white/70 font-medium text-sm whitespace-nowrap">Booked</button>
          <button className="px-5 py-2 rounded-full bg-surface-light border border-white/10 text-white/70 font-medium text-sm whitespace-nowrap">VIP</button>
        </div>
      </div>

      <main className="flex-1 overflow-y-auto px-6 mt-2">
        <div className="mb-6">
          <h2 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-4">Spark Moments</h2>
          <div className="flex gap-4 overflow-x-auto no-scrollbar">
            <div className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 rounded-full p-0.5 bg-gradient-to-tr from-primary to-primary/50">
                <div className="w-full h-full rounded-full border-2 border-charcoal overflow-hidden bg-zinc-800">
                  <img alt="Elena" className="w-full h-full object-cover" src="https://picsum.photos/seed/elena-avatar/200/200" referrerPolicy="no-referrer" />
                </div>
              </div>
              <span className="text-xs font-medium text-white">Elena</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 rounded-full p-0.5 bg-gradient-to-tr from-primary to-primary/50">
                <div className="w-full h-full rounded-full border-2 border-charcoal overflow-hidden bg-zinc-800">
                  <img alt="Maya" className="w-full h-full object-cover" src="https://picsum.photos/seed/maya/200/200" referrerPolicy="no-referrer" />
                </div>
              </div>
              <span className="text-xs font-medium text-white">Maya</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 rounded-full p-0.5 bg-gradient-to-tr from-primary to-primary/50">
                <div className="w-full h-full rounded-full border-2 border-charcoal overflow-hidden bg-zinc-800">
                  <img alt="Chloe" className="w-full h-full object-cover" src="https://picsum.photos/seed/chloe/200/200" referrerPolicy="no-referrer" />
                </div>
              </div>
              <span className="text-xs font-medium text-white">Chloe</span>
            </div>
            <div className="flex flex-col items-center gap-2 opacity-50">
              <div className="w-16 h-16 rounded-full p-0.5 bg-surface-light border border-white/10">
                <div className="w-full h-full rounded-full border-2 border-charcoal overflow-hidden bg-zinc-800 flex items-center justify-center">
                  <span className="material-symbols-outlined text-white/30">person</span>
                </div>
              </div>
              <span className="text-xs font-medium text-white">Jessica</span>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-4">Recent Messages</h2>
          <div className="flex flex-col gap-4">
            <Link to="/session/active" className="flex items-center gap-4 group">
              <div className="relative">
                <div className="w-14 h-14 rounded-full overflow-hidden bg-zinc-800 border border-white/10">
                  <img alt="Elena" className="w-full h-full object-cover" src="https://picsum.photos/seed/elena-avatar/200/200" referrerPolicy="no-referrer" />
                </div>
                <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-primary rounded-full border-2 border-charcoal"></div>
              </div>
              <div className="flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-white text-base">Elena Vance</span>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-full bg-primary/20 text-primary text-[10px] font-bold border border-primary/30">In 2h</span>
                    <span className="text-primary text-xs font-bold">2m</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-primary">
                    <span className="flex gap-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce"></span>
                      <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0.1s' }}></span>
                      <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                    </span>
                    <span className="text-sm italic">Typing...</span>
                  </div>
                  <div className="w-2 h-2 rounded-full bg-primary"></div>
                </div>
              </div>
            </Link>

            <div className="flex items-center gap-4 group">
              <div className="relative">
                <div className="w-14 h-14 rounded-full overflow-hidden bg-zinc-800 border border-white/10">
                  <img alt="Maya" className="w-full h-full object-cover" src="https://picsum.photos/seed/maya/200/200" referrerPolicy="no-referrer" />
                </div>
                <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-primary rounded-full border-2 border-charcoal"></div>
              </div>
              <div className="flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-white text-base">Maya Brooks</span>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-full bg-white/10 text-white/50 text-[10px] font-bold border border-white/10">In 1d 4h</span>
                    <span className="text-primary text-xs font-bold">1h</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/90 text-sm truncate max-w-[200px]">Sent you the photos from last night...</span>
                  <div className="w-2 h-2 rounded-full bg-primary"></div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 group">
              <div className="relative">
                <div className="w-14 h-14 rounded-full overflow-hidden bg-zinc-800 border border-white/10">
                  <img alt="Sarah" className="w-full h-full object-cover" src="https://picsum.photos/seed/sarah/200/200" referrerPolicy="no-referrer" />
                </div>
              </div>
              <div className="flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-white text-base">Sarah Jenkins</span>
                  <span className="text-white/40 text-xs">Yesterday</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/50 text-sm truncate max-w-[240px]">That sounds perfect. Let me check my c...</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 group">
              <div className="relative">
                <div className="w-14 h-14 rounded-full overflow-hidden bg-zinc-800 border border-white/10">
                  <img alt="Chloe" className="w-full h-full object-cover" src="https://picsum.photos/seed/chloe/200/200" referrerPolicy="no-referrer" />
                </div>
                <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-primary rounded-full border-2 border-charcoal"></div>
              </div>
              <div className="flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-white text-base">Chloe Davis</span>
                  <span className="text-white/40 text-xs">Tue</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/50 text-sm truncate max-w-[240px]">See you at the coffee shop! ☕</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
