
import React from 'react';
import { Mail, MapPin, Phone, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-[#0A0A0A] text-white pt-32 pb-10 px-6 md:px-20 border-t border-neutral-900">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
        <div className="space-y-8">
          <div className="text-[#D4AF37] font-montserrat font-bold text-2xl tracking-tighter">
            NORDIC <span className="text-white font-light">ESSENCE</span>
          </div>
          <p className="text-neutral-500 font-light text-sm leading-relaxed max-w-xs">
            Redefinindo os padrões da arquitetura contemporânea através da filosofia nórdica de design e construção.
          </p>
        </div>

        <div className="space-y-6">
          <h4 className="text-[#D4AF37] uppercase tracking-[0.3em] text-xs font-bold">CONTATO</h4>
          <ul className="space-y-4 text-neutral-400 font-light text-sm">
            <li className="flex items-center gap-3 hover:text-white transition-colors cursor-pointer">
              <Phone size={14} className="text-[#D4AF37]" /> +55 11 9999-0000
            </li>
            <li className="flex items-center gap-3 hover:text-white transition-colors cursor-pointer">
              <Mail size={14} className="text-[#D4AF37]" /> contato@nordicessence.com
            </li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="text-[#D4AF37] uppercase tracking-[0.3em] text-xs font-bold">LOCALIZAÇÃO</h4>
          <ul className="space-y-4 text-neutral-400 font-light text-sm">
            <li className="flex items-start gap-3">
              <MapPin size={14} className="text-[#D4AF37] shrink-0 mt-1" />
              <span>Av. Brigadeiro Faria Lima, 4500 <br /> São Paulo, SP — Brasil</span>
            </li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="text-[#D4AF37] uppercase tracking-[0.3em] text-xs font-bold">NEWSLETTER</h4>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="SEU E-MAIL" 
              className="bg-transparent border-b border-neutral-800 focus:border-[#D4AF37] outline-none py-2 text-[10px] tracking-widest uppercase flex-1 transition-colors"
            />
            <button className="text-white hover:text-[#D4AF37] transition-colors">
              <ArrowUp size={20} />
            </button>
          </div>
          <p className="text-[10px] text-neutral-600 uppercase tracking-widest">Receba insights sobre arquitetura e design</p>
        </div>
      </div>

      <div className="container mx-auto pt-10 border-t border-neutral-900 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-neutral-600 text-[10px] uppercase tracking-widest">
          &copy; 2024 NORDIC ESSENCE ARCHITECTURE. TODOS OS DIREITOS RESERVADOS.
        </p>
        <button 
          onClick={scrollToTop}
          className="group flex items-center gap-4 text-neutral-600 hover:text-white transition-all uppercase tracking-[0.3em] text-[10px]"
        >
          VOLTAR AO TOPO
          <div className="w-8 h-8 rounded-full border border-neutral-800 flex items-center justify-center group-hover:border-[#D4AF37] group-hover:text-[#D4AF37] transition-all">
            <ArrowUp size={14} />
          </div>
        </button>
      </div>
    </footer>
  );
};

export default Footer;
