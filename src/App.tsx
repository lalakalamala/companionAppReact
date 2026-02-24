/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import Discover from './pages/Discover';
import Profile from './pages/Profile';
import BookingSuccess from './pages/BookingSuccess';
import ActiveSession from './pages/ActiveSession';
import ChatList from './pages/ChatList';
import SessionComplete from './pages/SessionComplete';
import SafetyMode from './pages/SafetyMode';
import TrustedContacts from './pages/TrustedContacts';
import AddContacts from './pages/AddContacts';
import ClientProfile from './pages/ClientProfile';
import Schedule from './pages/Schedule';

function BottomNav() {
  const location = useLocation();
  const showNav = ['/', '/schedule', '/chats', '/me'].includes(location.pathname);

  if (!showNav) return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-2xl border-t border-white/5 pb-8 pt-4 px-8 flex justify-between items-center max-w-[430px] mx-auto">
      <Link to="/" className="flex flex-col items-center gap-1 group">
        <span className={`material-symbols-outlined text-2xl ${location.pathname === '/' ? 'text-primary fill-1 icon-glow' : 'text-zinc-500'}`}>explore</span>
        <span className={`text-[10px] tracking-wide ${location.pathname === '/' ? 'font-bold text-primary' : 'font-medium text-zinc-500'}`}>Discover</span>
      </Link>
      <Link to="/schedule" className="flex flex-col items-center gap-1 group">
        <span className={`material-symbols-outlined text-2xl ${location.pathname === '/schedule' ? 'text-primary fill-1 icon-glow' : 'text-zinc-500'}`}>event</span>
        <span className={`text-[10px] tracking-wide ${location.pathname === '/schedule' ? 'font-bold text-primary' : 'font-medium text-zinc-500'}`}>Events</span>
      </Link>
      <Link to="/chats" className="flex flex-col items-center gap-1 group">
        <div className="relative">
          <span className={`material-symbols-outlined text-2xl ${location.pathname === '/chats' ? 'text-primary fill-1 icon-glow' : 'text-zinc-500'}`}>chat_bubble</span>
          <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-primary rounded-full border-2 border-black"></span>
        </div>
        <span className={`text-[10px] tracking-wide ${location.pathname === '/chats' ? 'font-bold text-primary' : 'font-medium text-zinc-500'}`}>Chats</span>
      </Link>
      <Link to="/me" className="flex flex-col items-center gap-1 group">
        <span className={`material-symbols-outlined text-2xl ${location.pathname === '/me' ? 'text-primary fill-1 icon-glow' : 'text-zinc-500'}`}>person</span>
        <span className={`text-[10px] tracking-wide ${location.pathname === '/me' ? 'font-bold text-primary' : 'font-medium text-zinc-500'}`}>Profile</span>
      </Link>
    </nav>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="relative h-[100dvh] w-full max-w-[430px] mx-auto flex flex-col bg-charcoal overflow-hidden">
        <Routes>
          <Route path="/" element={<Discover />} />
          <Route path="/profile/:id" element={<Profile />} />
          <Route path="/booking-success" element={<BookingSuccess />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/session/active" element={<ActiveSession />} />
          <Route path="/session/sos" element={<SafetyMode />} />
          <Route path="/session/rate" element={<SessionComplete />} />
          <Route path="/chats" element={<ChatList />} />
          <Route path="/me" element={<ClientProfile />} />
          <Route path="/contacts/trusted" element={<TrustedContacts />} />
          <Route path="/contacts/add" element={<AddContacts />} />
        </Routes>
        <BottomNav />
      </div>
    </BrowserRouter>
  );
}
