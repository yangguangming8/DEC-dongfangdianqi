import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import AIChatWidget from './AIChatWidget';
import LightningCanvas from './LightningCanvas';
import { useSeoHead } from '../hooks/useSeoHead';

export default function Layout() {
  useSeoHead();

  return (
    <div className="flex flex-col min-h-screen bg-white font-sans text-slate-900 relative selection:bg-[#004EA2] selection:text-white">
      {/* Restrained High-Voltage Micro-Lightning Canvas (pointer move & tap burst) */}
      <LightningCanvas />

      <Header />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
      <AIChatWidget />
    </div>
  );
}
