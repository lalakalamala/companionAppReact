import { Link, useNavigate } from 'react-router-dom';

export default function AddContacts() {
  const navigate = useNavigate();

  return (
    <div className="relative h-screen w-full flex flex-col bg-charcoal overflow-hidden shadow-2xl">
      <header className="flex-none px-5 pt-14 pb-4 bg-charcoal/80 backdrop-blur-md z-20 border-b border-white/5">
        <div className="flex items-center justify-between mb-4">
          <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-surface-light border border-white/10 flex items-center justify-center text-white/70 active:scale-95 transition-transform">
            <span className="material-symbols-outlined text-xl">arrow_back</span>
          </button>
          <h1 className="text-lg font-bold text-primary tracking-wide text-glow">Add from Contacts</h1>
          <div className="w-10"></div> 
        </div>
        
        <div className="relative w-full">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-white/40 text-xl">search</span>
          <input className="w-full bg-surface-light/80 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-white placeholder-white/40 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all" placeholder="Search contacts..." type="text" />
        </div>
      </header>

      <div className="flex-none px-5 py-3 bg-primary/10 border-b border-primary/20">
        <div className="flex items-start gap-3">
          <span className="material-symbols-outlined text-primary text-xl mt-0.5 icon-glow">perm_contact_calendar</span>
          <div className="flex-1">
            <h3 className="text-sm font-bold text-white mb-0.5">Sync Contacts</h3>
            <p className="text-xs text-white/60 mb-2">Find friends who are already on Social Spark.</p>
            <button className="text-xs font-bold text-primary hover:text-white transition-colors">Allow Access</button>
          </div>
          <button className="text-white/40 hover:text-white">
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>
      </div>

      <main className="flex-1 overflow-y-auto no-scrollbar pb-24">
        <div className="px-5 pt-4 flex flex-col gap-1">
          <p className="text-xs font-bold text-white/40 uppercase tracking-widest mb-2 ml-1">On Social Spark</p>
          
          <div className="flex items-center justify-between p-3 rounded-2xl hover:bg-white/5 transition-colors group">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border border-white/10 bg-surface-light">
                <img alt="Sarah J" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" src="https://picsum.photos/seed/sarah/100/100" referrerPolicy="no-referrer" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-white">Sarah Jenkins</span>
                <span className="text-xs text-white/50">@sarah_j • 3 mutuals</span>
              </div>
            </div>
            <button className="h-8 px-4 bg-primary text-charcoal text-xs font-bold rounded-full hover:bg-white transition-colors">
              Add
            </button>
          </div>

          <div className="flex items-center justify-between p-3 rounded-2xl hover:bg-white/5 transition-colors group">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-900 to-slate-900 border border-white/10 flex items-center justify-center text-white font-bold text-sm">
                MK
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-white">Mike K.</span>
                <span className="text-xs text-white/50">@mike_spark</span>
              </div>
            </div>
            <button className="h-8 px-4 bg-surface-light border border-primary/30 text-primary text-xs font-bold rounded-full hover:bg-primary hover:text-charcoal transition-colors">
              Pending
            </button>
          </div>

          <div className="h-px bg-white/5 my-2"></div>
          
          <p className="text-xs font-bold text-white/40 uppercase tracking-widest mb-2 ml-1">Invite from Contacts</p>
          
          <div className="flex items-center justify-between p-3 rounded-2xl hover:bg-white/5 transition-colors group">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-surface-light border border-white/10 flex items-center justify-center text-white/40 group-hover:text-white/80 transition-colors">
                <span className="material-symbols-outlined text-2xl">person</span>
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-white">Alex Thompson</span>
                <span className="text-xs text-white/50">+1 (555) 123-4567</span>
              </div>
            </div>
            <button className="h-8 px-4 border border-primary/50 text-primary text-xs font-bold rounded-full hover:bg-primary hover:text-charcoal transition-colors">
              Invite
            </button>
          </div>

          <div className="flex items-center justify-between p-3 rounded-2xl hover:bg-white/5 transition-colors group">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-surface-light border border-white/10 flex items-center justify-center text-white/40 group-hover:text-white/80 transition-colors">
                <span className="material-symbols-outlined text-2xl">person</span>
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-white">Bella Rossi</span>
                <span className="text-xs text-white/50">+1 (555) 987-6543</span>
              </div>
            </div>
            <button className="h-8 px-4 border border-primary/50 text-primary text-xs font-bold rounded-full hover:bg-primary hover:text-charcoal transition-colors">
              Invite
            </button>
          </div>

          <div className="flex items-center justify-between p-3 rounded-2xl hover:bg-white/5 transition-colors group">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-surface-light border border-white/10 flex items-center justify-center text-white/40 group-hover:text-white/80 transition-colors">
                <span className="material-symbols-outlined text-2xl">person</span>
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-white">Chris Evans</span>
                <span className="text-xs text-white/50">+1 (555) 234-8765</span>
              </div>
            </div>
            <button className="h-8 px-4 border border-primary/50 text-primary text-xs font-bold rounded-full hover:bg-primary hover:text-charcoal transition-colors">
              Invite
            </button>
          </div>
        </div>
      </main>

      <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-charcoal via-charcoal to-transparent pointer-events-none flex justify-center pb-8">
        <button className="pointer-events-auto bg-surface-light/80 backdrop-blur-md border border-white/10 text-white px-6 py-3 rounded-full text-sm font-bold shadow-lg flex items-center gap-2 active:scale-95 transition-transform">
          <span className="material-symbols-outlined text-lg">share</span>
          Share Profile Link
        </button>
      </div>
    </div>
  );
}
