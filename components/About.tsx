
import React from 'react';
import { Play } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section className="py-24 md:py-40 bg-[#0A0A0A] px-6 md:px-20 border-b border-neutral-900">
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="order-2 lg:order-1 space-y-12">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-montserrat font-light uppercase tracking-tight">
              O Diálogo entre <br />
              <span className="text-[#D4AF37]">Design e Natureza</span>
            </h2>
            <div className="w-20 h-1 bg-[#D4AF37]"></div>
          </div>
          
          <div className="space-y-6 text-neutral-400 font-light leading-relaxed text-lg max-w-xl">
            <p>
              Nascida da paixão pela pureza nórdica, a Nordic Essence redefine o luxo contemporâneo através da arquitetura de alto padrão. Nossas casas não são apenas estruturas; são extensões orgânicas da paisagem.
            </p>
            <p>
              Utilizamos concreto aparente, madeira natural e transparências radicais para criar uma atmosfera de serenidade profunda. Cada projeto é uma obra editorial, meticulosamente desenhada para integrar luz e sombra.
            </p>
          </div>

          <button className="flex items-center gap-4 text-white hover:text-[#D4AF37] transition-colors group font-montserrat text-xs uppercase tracking-widest">
            <div className="w-12 h-12 rounded-full border border-neutral-800 flex items-center justify-center group-hover:border-[#D4AF37] transition-all">
              <Play size={14} fill="currentColor" />
            </div>
            Ver Filme Institucional
          </button>
        </div>

        <div className="order-1 lg:order-2 relative group">
          <div className="absolute -inset-4 border border-[#D4AF37]/20 rounded-lg group-hover:-inset-6 transition-all duration-700"></div>
          <img 
            src="https://picsum.photos/800/1000?interior=1" 
            alt="Interior Escandinavo de Luxo" 
            className="w-full h-auto rounded-lg shadow-2xl relative z-10 grayscale-[30%] hover:grayscale-0 transition-all duration-700 object-cover aspect-[4/5]"
          />
          <div className="absolute bottom-8 -left-8 bg-[#171717] p-8 z-20 border border-neutral-800 hidden md:block">
            <p className="text-[10px] text-[#D4AF37] uppercase tracking-[0.3em] mb-2 font-bold">Residência Solstice</p>
            <p className="text-white text-xs font-light italic">Estocolmo, Suécia — 2024</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
