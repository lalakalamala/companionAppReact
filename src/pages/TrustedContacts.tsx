import { Link, useNavigate } from 'react-router-dom';

export default function TrustedContacts() {
  const navigate = useNavigate();

  return (
    <div className="relative h-screen w-full flex flex-col bg-charcoal overflow-hidden">
      <header className="px-6 pt-14 pb-4 flex items-center gap-4 bg-charcoal z-20">
        <button onClick={() => navigate(-1)} className="w-10 h-10 -ml-2 rounded-full flex items-center justify-center text-white/70 hover:bg-surface-light active:scale-95 transition-all">
          <span className="material-symbols-outlined text-2xl">arrow_back</span>
        </button>
        <h1 className="text-xl font-bold tracking-wide">Trusted Contacts</h1>
      </header>

      <main className="flex-1 w-full overflow-y-auto px-6 pb-32">
        <div className="mb-8 p-4 rounded-2xl bg-surface-light border border-white/5 relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-colors duration-500"></div>
          <div className="relative z-10 flex gap-4">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-primary fill-1">health_and_safety</span>
            </div>
            <div>
              <p className="text-sm font-medium text-white/90 leading-relaxed">
                These people will be notified immediately if you activate SOS mode during a session.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xs font-bold text-white/40 uppercase tracking-widest px-1">Your Safety Circle</h2>
          
          <div className="group p-4 rounded-2xl bg-surface-light border border-primary/30 flex items-center justify-between hover:bg-white/5 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-surface border border-white/10 flex items-center justify-center overflow-hidden">
                <span className="material-symbols-outlined text-white/50 text-2xl">person</span>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white">Sarah Jenkins</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-primary text-charcoal uppercase tracking-wider">Primary</span>
                </div>
                <span className="text-sm text-white/50 font-mono mt-0.5">+1 (555) 123-4567</span>
              </div>
            </div>
            <button className="w-10 h-10 rounded-full flex items-center justify-center text-white/30 hover:text-red-500 hover:bg-red-500/10 transition-colors">
              <span className="material-symbols-outlined">delete</span>
            </button>
          </div>

          <div className="group p-4 rounded-2xl bg-surface-light border border-white/5 flex items-center justify-between hover:bg-white/5 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-surface border border-white/10 flex items-center justify-center overflow-hidden">
                <span className="material-symbols-outlined text-white/50 text-2xl">person</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-white">Mike Chen</span>
                <span className="text-sm text-white/50 font-mono mt-0.5">+1 (555) 987-6543</span>
              </div>
            </div>
            <button className="w-10 h-10 rounded-full flex items-center justify-center text-white/30 hover:text-red-500 hover:bg-red-500/10 transition-colors">
              <span className="material-symbols-outlined">delete</span>
            </button>
          </div>

          <div className="group p-4 rounded-2xl bg-surface-light border border-white/5 flex items-center justify-between hover:bg-white/5 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-surface border border-white/10 flex items-center justify-center overflow-hidden">
                <span className="material-symbols-outlined text-white/50 text-2xl">person</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-white">Elena Vance</span>
                <span className="text-sm text-white/50 font-mono mt-0.5">+1 (555) 444-2222</span>
              </div>
            </div>
            <button className="w-10 h-10 rounded-full flex items-center justify-center text-white/30 hover:text-red-500 hover:bg-red-500/10 transition-colors">
              <span className="material-symbols-outlined">delete</span>
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10">
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-1 max-w-[70%]">
              <span className="text-sm font-semibold text-white">Auto-share location</span>
              <span className="text-xs text-white/50 leading-relaxed">Automatically share live location with trusted contacts during active sessions.</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-11 h-6 bg-surface-light peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all border border-white/20 peer-checked:bg-primary peer-checked:border-primary"></div>
            </label>
          </div>
        </div>
      </main>

      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-charcoal via-charcoal to-transparent">
        <Link to="/contacts/add" className="w-full py-4 bg-primary text-charcoal font-800 rounded-full shadow-[0_0_20px_rgba(255,193,7,0.3)] active:scale-95 transition-all uppercase tracking-widest text-sm flex items-center justify-center gap-2 hover:bg-[#ffca2c]">
          <span className="material-symbols-outlined text-xl">add</span>
          Add New Contact
        </Link>
      </div>
    </div>
  );
}
