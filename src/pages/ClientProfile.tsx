import { Link } from 'react-router-dom';

export default function ClientProfile() {
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-charcoal">
      <header className="absolute top-0 left-0 right-0 z-50 px-5 pt-14 pb-4 flex items-center justify-between bg-gradient-to-b from-black/90 to-transparent pointer-events-none">
        <div className="flex items-center gap-2 pointer-events-auto">
          <span className="material-symbols-outlined text-primary text-3xl fill-1 icon-glow">offline_bolt</span>
          <span className="text-xl font-800 text-primary tracking-wide text-glow">Social Spark</span>
        </div>
        <div className="flex items-center gap-3 pointer-events-auto">
          <button className="w-10 h-10 rounded-full bg-surface-light/50 border border-white/10 backdrop-blur-md flex items-center justify-center text-white active:scale-95 transition-transform">
            <span className="material-symbols-outlined text-[22px]">notifications</span>
          </button>
        </div>
      </header>

      <main className="relative flex-1 w-full pb-24 overflow-y-auto">
        <div className="relative w-full pt-32 pb-8 px-5 flex flex-col items-center">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[400px] bg-primary/5 blur-[120px] rounded-full pointer-events-none"></div>
          
          <div className="relative mb-6">
            <div className="w-32 h-32 rounded-full p-[2px] bg-gradient-to-br from-primary via-primary/50 to-transparent shadow-[0_0_40px_rgba(255,193,7,0.15)]">
              <img alt="Profile" className="w-full h-full rounded-full object-cover border-4 border-charcoal" src="https://picsum.photos/seed/elena-avatar/200/200" referrerPolicy="no-referrer" />
            </div>
            <div className="absolute bottom-0 right-1 w-8 h-8 rounded-full bg-charcoal flex items-center justify-center border border-white/10">
              <span className="material-symbols-outlined text-primary text-lg fill-1">verified</span>
            </div>
          </div>

          <div className="flex flex-col items-center gap-1 text-center z-10">
            <h1 className="text-3xl font-800 text-white tracking-tight">Elena Vance</h1>
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mt-1">
              <span className="material-symbols-outlined text-primary text-sm fill-1">workspace_premium</span>
              <span className="text-xs font-bold text-primary uppercase tracking-widest">Dark Pro Member</span>
            </div>
            <p className="text-gray-400 text-sm mt-3 max-w-[280px]">Digital Nomad & Coffee Enthusiast based in Brooklyn, NY</p>
          </div>

          <div className="flex items-center gap-3 w-full mt-8 z-10">
            <button className="flex-1 h-12 bg-primary text-black font-800 rounded-xl shadow-[0_0_20px_rgba(255,193,7,0.3)] active:scale-95 transition-all text-sm flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-xl">edit_square</span>
              Edit Profile
            </button>
            <button className="h-12 w-12 rounded-xl bg-surface-light border border-white/10 flex items-center justify-center text-white hover:bg-white/5 active:scale-95 transition-all">
              <span className="material-symbols-outlined text-xl">share</span>
            </button>
          </div>

          <div className="grid grid-cols-3 w-full gap-4 mt-8 z-10">
            <div className="flex flex-col items-center gap-1 p-3 rounded-2xl bg-surface-light/30 border border-white/5">
              <span className="text-xl font-800 text-white">128</span>
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Sparks</span>
            </div>
            <div className="flex flex-col items-center gap-1 p-3 rounded-2xl bg-surface-light/30 border border-white/5">
              <span className="text-xl font-800 text-white">4.9</span>
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Rating</span>
            </div>
            <div className="flex flex-col items-center gap-1 p-3 rounded-2xl bg-surface-light/30 border border-white/5">
              <span className="text-xl font-800 text-white">2.4k</span>
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Followers</span>
            </div>
          </div>
        </div>

        <div className="px-5 pb-8 flex flex-col gap-6">
          <section>
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3 pl-1">Activity</h3>
            <div className="flex flex-col gap-2">
              <button className="glass-panel w-full p-4 rounded-2xl flex items-center justify-between group active:scale-[0.99] transition-transform">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">bolt</span>
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-bold text-white group-hover:text-primary transition-colors">My Sparks</div>
                    <div className="text-xs text-gray-400">View upcoming & past bookings</div>
                  </div>
                </div>
                <span className="material-symbols-outlined text-gray-500 text-sm">arrow_forward_ios</span>
              </button>
              <button className="glass-panel w-full p-4 rounded-2xl flex items-center justify-between group active:scale-[0.99] transition-transform">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400">
                    <span className="material-symbols-outlined">credit_card</span>
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">Payment Methods</div>
                    <div className="text-xs text-gray-400">Visa ending in 4242</div>
                  </div>
                </div>
                <span className="material-symbols-outlined text-gray-500 text-sm">arrow_forward_ios</span>
              </button>
            </div>
          </section>

          <section>
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3 pl-1">Settings</h3>
            <div className="flex flex-col gap-2">
              <button className="glass-panel w-full p-4 rounded-2xl flex items-center justify-between group active:scale-[0.99] transition-transform">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gray-700/30 flex items-center justify-center text-gray-300">
                    <span className="material-symbols-outlined">person_outline</span>
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-bold text-white group-hover:text-gray-300 transition-colors">Account Details</div>
                    <div className="text-xs text-gray-400">Profile info, email & phone</div>
                  </div>
                </div>
                <span className="material-symbols-outlined text-gray-500 text-sm">arrow_forward_ios</span>
              </button>
              <button className="glass-panel w-full p-4 rounded-2xl flex items-center justify-between group active:scale-[0.99] transition-transform">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-teal-500/10 flex items-center justify-center text-teal-400">
                    <span className="material-symbols-outlined">visibility_off</span>
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-bold text-white group-hover:text-teal-400 transition-colors">Privacy</div>
                    <div className="text-xs text-gray-400">Incognito mode, visibility</div>
                  </div>
                </div>
                <span className="material-symbols-outlined text-gray-500 text-sm">arrow_forward_ios</span>
              </button>
              <Link to="/contacts/trusted" className="glass-panel w-full p-4 rounded-2xl flex items-center justify-between group active:scale-[0.99] transition-transform">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center text-orange-400">
                    <span className="material-symbols-outlined">security</span>
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-bold text-white group-hover:text-orange-400 transition-colors">Security & Safety</div>
                    <div className="text-xs text-gray-400">Trusted contacts, SOS</div>
                  </div>
                </div>
                <span className="material-symbols-outlined text-gray-500 text-sm">arrow_forward_ios</span>
              </Link>
            </div>
          </section>

          <section>
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3 pl-1">Preferences</h3>
            <div className="flex flex-col gap-2">
              <div className="glass-panel w-full p-4 rounded-2xl flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-400">
                    <span className="material-symbols-outlined">group_add</span>
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-bold text-white">Become a Companion</div>
                    <div className="text-xs text-gray-400">Offer your time & earn</div>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-surface-light peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all border border-white/20 peer-checked:bg-primary peer-checked:border-primary"></div>
                </label>
              </div>
            </div>
          </section>

          <section>
            <button className="w-full p-4 rounded-2xl flex items-center justify-center text-red-400 text-sm font-bold hover:bg-white/5 active:scale-95 transition-all">
              Log Out
            </button>
            <div className="text-center mt-4 mb-2">
              <p className="text-[10px] text-gray-600 font-medium">Version 2.4.0 (Build 184)</p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
