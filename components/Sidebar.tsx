
import React from 'react';
import { Menu, Home, Layers, Info, Phone, Instagram, Linkedin } from 'lucide-react';

const Sidebar: React.FC = () => {
  return (
    <aside className="fixed left-0 top-0 h-screen w-20 bg-[#0A0A0A] border-r border-neutral-800 z-50 flex flex-col items-center justify-between py-10 hidden md:flex">
      <div className="flex flex-col gap-10 items-center">
        <div className="text-[#D4AF37] font-montserrat font-bold text-xl tracking-tighter">
          N<span className="text-white">E</span>
        </div>
        <nav className="flex flex-col gap-8">
          <SidebarIcon icon={<Home size={20} />} label="Home" />
          <SidebarIcon icon={<Layers size={20} />} label="Projetos" />
          <SidebarIcon icon={<Info size={20} />} label="Sobre" />
          <SidebarIcon icon={<Phone size={20} />} label="Contato" />
        </nav>
      </div>
      
      <div className="flex flex-col gap-6 items-center">
        <a href="#" className="text-neutral-500 hover:text-white transition-colors">
          <Instagram size={18} />
        </a>
        <a href="#" className="text-neutral-500 hover:text-white transition-colors">
          <Linkedin size={18} />
        </a>
      </div>
    </aside>
  );
};

const SidebarIcon: React.FC<{ icon: React.ReactNode; label: string }> = ({ icon, label }) => (
  <button className="group relative flex items-center justify-center text-neutral-500 hover:text-white transition-all duration-300">
    {icon}
    <span className="absolute left-14 bg-[#171717] text-[10px] text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap uppercase tracking-widest font-light border border-neutral-800 pointer-events-none">
      {label}
    </span>
  </button>
);

export default Sidebar;
