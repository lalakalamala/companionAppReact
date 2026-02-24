import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function Profile() {
  const navigate = useNavigate();
  const [duration, setDuration] = useState(2);

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-charcoal">
      <div className="relative h-[50vh] w-full shrink-0">
        <img alt="Elena Vance" className="absolute inset-0 h-full w-full object-cover" src="https://picsum.photos/seed/elena/800/800" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-black/30"></div>
        
        <div className="absolute top-12 left-0 right-0 px-6 flex justify-between items-center">
          <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center border border-white/10">
            <span className="material-symbols-outlined text-white">chevron_left</span>
          </button>
          <div className="flex gap-3">
            <button className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center border border-white/10">
              <span className="material-symbols-outlined text-white text-xl">favorite</span>
            </button>
            <button className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center border border-white/10">
              <span className="material-symbols-outlined text-white text-xl">share</span>
            </button>
          </div>
        </div>

        <div className="absolute bottom-6 left-6">
          <div className="flex items-center gap-2 bg-primary/90 px-3 py-1.5 rounded-full shadow-lg backdrop-blur-sm">
            <span className="material-symbols-outlined text-black text-sm font-bold">verified</span>
            <span className="text-black text-[11px] font-extrabold uppercase tracking-widest">Verified Spark</span>
          </div>
        </div>
      </div>

      <div className="flex-1 pb-32">
        <div className="px-6 pt-6 pb-4">
          <div className="flex justify-between items-end mb-2">
            <div>
              <h1 className="text-3xl font-extrabold text-white tracking-tight">Elena Vance, 24</h1>
              <p className="text-white/60 text-sm font-medium">Professional Social Companion • Los Angeles</p>
            </div>
            <div className="flex flex-col items-end">
              <div className="flex items-center gap-1 text-primary">
                <span className="material-symbols-outlined fill-1 text-lg">star</span>
                <span className="font-bold text-lg">4.9</span>
              </div>
              <span className="text-white/40 text-[10px] uppercase font-bold tracking-tighter">128 reviews</span>
            </div>
          </div>

          <div className="flex items-center gap-3 py-4 border-y border-white/5 my-4">
            <div className="flex -space-x-2">
              <div className="w-6 h-6 rounded-full border-2 border-charcoal bg-zinc-800"></div>
              <div className="w-6 h-6 rounded-full border-2 border-charcoal bg-zinc-700"></div>
              <div className="w-6 h-6 rounded-full border-2 border-charcoal bg-zinc-600"></div>
            </div>
            <span className="text-primary text-xs font-bold uppercase tracking-wide">324 Sparks this week</span>
          </div>
        </div>

        <div className="px-6 mb-8">
          <h3 className="text-white/40 text-[11px] font-bold uppercase tracking-widest mb-3">About</h3>
          <p className="text-white/80 text-sm leading-relaxed">
            Bringing warmth, wit, and premium presence to every occasion. Whether it's a high-profile gala or a relaxed dinner, I ensure a memorable atmosphere.
          </p>
        </div>

        <div className="mb-8">
          <div className="px-6 flex justify-between items-center mb-4">
            <h3 className="text-white/40 text-[11px] font-bold uppercase tracking-widest">Spark Gallery</h3>
            <span className="text-primary text-[11px] font-bold">See All</span>
          </div>
          <div className="flex gap-3 overflow-x-auto px-6 no-scrollbar">
            <img alt="Gallery 1" className="w-32 h-40 object-cover rounded-2xl border border-white/10 flex-shrink-0" src="https://picsum.photos/seed/elena1/300/400" referrerPolicy="no-referrer" />
            <img alt="Gallery 2" className="w-32 h-40 object-cover rounded-2xl border border-white/10 flex-shrink-0" src="https://picsum.photos/seed/elena2/300/400" referrerPolicy="no-referrer" />
            <div className="w-32 h-40 bg-white/5 rounded-2xl border border-dashed border-white/20 flex flex-col items-center justify-center flex-shrink-0">
              <span className="material-symbols-outlined text-white/20">lock</span>
            </div>
          </div>
        </div>

        <div className="px-6 mb-12">
          <h3 className="text-white/40 text-[11px] font-bold uppercase tracking-widest mb-4">Verified Interests</h3>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[12px] font-medium text-white/70">Fine Dining</span>
            <span className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[12px] font-medium text-white/70">Art History</span>
            <span className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[12px] font-medium text-white/70">Jazz</span>
            <span className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[12px] font-medium text-white/70">Yachting</span>
          </div>
        </div>

        <div className="mx-4 p-6 rounded-[32px] bg-[#111111] border border-white/10 shadow-2xl">
          <div className="flex items-center gap-4 mb-8">
            <div className="relative">
              <img alt="Elena Small" className="w-14 h-14 rounded-xl object-cover border border-white/10" src="https://picsum.photos/seed/elena-avatar/200/200" referrerPolicy="no-referrer" />
              <div className="absolute -bottom-1 -right-1 bg-green-500 w-3.5 h-3.5 rounded-full border-2 border-[#111111]"></div>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-0.5">
                <h4 className="text-lg font-bold">Elena Vance</h4>
                <div className="flex items-center gap-1 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                  <span className="material-symbols-outlined text-emerald-400 text-[12px] fill-1">verified_user</span>
                  <span className="text-emerald-400 text-[8px] font-black uppercase">Safety Verified</span>
                </div>
              </div>
              <p className="text-primary text-[10px] font-bold tracking-widest uppercase">Quick Spark Booking</p>
            </div>
          </div>

          <div className="mb-8">
            <label className="text-white/60 text-[11px] font-bold uppercase tracking-wider mb-3 block">Select Duration</label>
            <div className="grid grid-cols-3 gap-3">
              <button onClick={() => setDuration(1)} className={`flex flex-col items-center justify-center py-4 rounded-2xl border transition-all ${duration === 1 ? 'border-primary bg-primary/10 shadow-[0_0_20px_rgba(255,193,7,0.4)]' : 'bg-white/5 border-white/10'}`}>
                <span className={`${duration === 1 ? 'text-primary' : 'text-white/60'} font-bold text-sm mb-0.5`}>1 Hour</span>
                <span className={`${duration === 1 ? 'text-primary/80' : 'text-white/40'} text-[10px]`}>$60</span>
              </button>
              <button onClick={() => setDuration(2)} className={`relative flex flex-col items-center justify-center py-4 rounded-2xl border transition-all ${duration === 2 ? 'border-primary bg-primary/10 shadow-[0_0_20px_rgba(255,193,7,0.4)]' : 'bg-white/5 border-white/10'}`}>
                {duration === 2 && <div className="absolute -top-2 bg-primary text-black text-[9px] font-black px-2 py-0.5 rounded-full shadow-lg">POPULAR</div>}
                <span className={`${duration === 2 ? 'text-primary' : 'text-white/60'} font-bold text-sm mb-0.5`}>2 Hours</span>
                <span className={`${duration === 2 ? 'text-primary/80' : 'text-white/40'} text-[10px]`}>$120</span>
              </button>
              <button onClick={() => setDuration(3)} className={`flex flex-col items-center justify-center py-4 rounded-2xl border transition-all ${duration === 3 ? 'border-primary bg-primary/10 shadow-[0_0_20px_rgba(255,193,7,0.4)]' : 'bg-white/5 border-white/10'}`}>
                <span className={`${duration === 3 ? 'text-primary' : 'text-white/60'} font-bold text-sm mb-0.5`}>3 Hours</span>
                <span className={`${duration === 3 ? 'text-primary/80' : 'text-white/40'} text-[10px]`}>$180</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-8">
            <div className="flex flex-col gap-2 p-3.5 rounded-2xl bg-white/5 border border-white/10">
              <div className="flex items-center gap-2 text-white/40">
                <span className="material-symbols-outlined text-sm">schedule</span>
                <span className="text-[10px] font-bold uppercase tracking-wider">Arrival</span>
              </div>
              <div className="flex flex-col">
                <span className="text-white text-sm font-bold">ASAP</span>
                <span className="text-primary text-[10px] font-bold uppercase tracking-tighter">Est. 12:45 PM (20m)</span>
              </div>
            </div>
            <div className="flex flex-col gap-2 p-3.5 rounded-2xl bg-white/5 border border-white/10">
              <div className="flex items-center gap-2 text-white/40">
                <span className="material-symbols-outlined text-sm">payments</span>
                <span className="text-[10px] font-bold uppercase tracking-wider">Payment</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white text-sm font-bold">Apple Pay</span>
                <span className="material-symbols-outlined text-white/30 text-base">expand_more</span>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <label className="text-white/60 text-[11px] font-bold uppercase tracking-wider mb-3 block">Notes for Elena</label>
            <textarea className="w-full bg-white/5 backdrop-blur-md rounded-2xl p-4 text-sm text-white placeholder:text-white/30 focus:ring-1 focus:ring-primary focus:border-primary border border-white/10 resize-none h-28" placeholder="Any special requests or location details?"></textarea>
          </div>

          <div className="flex justify-center mb-4">
            <a className="text-white/30 text-[11px] font-medium flex items-center gap-1.5 hover:text-white transition-colors underline underline-offset-4 decoration-white/10" href="#">
              <span className="material-symbols-outlined text-[14px]">info</span>
              Cancellation Policy
            </a>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-50 px-6 pb-10 pt-4 bg-black/80 backdrop-blur-2xl border-t border-white/10 flex flex-col gap-4 max-w-[430px] mx-auto">
        <div className="flex items-center justify-between px-2">
          <div className="flex flex-col">
            <span className="text-white/40 text-[10px] font-bold uppercase">Total Payment</span>
            <span className="text-2xl font-black text-primary">${duration * 60}</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-white/40 text-[10px] font-bold uppercase">Location</span>
            <span className="text-white text-[12px] font-bold">Current Location</span>
          </div>
        </div>
        <Link to="/booking-success" className="w-full py-4 bg-primary rounded-2xl flex items-center justify-center gap-3 shadow-[0_10px_40px_rgba(255,193,7,0.3)] active:scale-[0.98] transition-all">
          <span className="material-symbols-outlined text-black font-bold fill-1">bolt</span>
          <span className="text-black font-900 text-base uppercase tracking-[0.15em]">Confirm & Spark</span>
        </Link>
      </div>
    </div>
  );
}
