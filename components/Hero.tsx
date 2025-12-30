
import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full flex items-center overflow-hidden">
      {/* Background with cinematic overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/1920/1080?architecture=1" 
          alt="Modern Scandinavian Architecture"
          className="w-full h-full object-cover brightness-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-60"></div>
        <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 md:px-20 mt-20">
        <div className="max-w-4xl space-y-8 animate-fade-in-up">
          <span className="text-[#D4AF37] uppercase tracking-[0.4em] text-xs font-light block mb-4">
            ESTÉTICA ESCANDINAVA • EXCLUSIVIDADE MUNDIAL
          </span>
          <h1 className="text-5xl md:text-8xl font-montserrat font-thin text-white leading-tight tracking-tight uppercase">
            A Essência da <br />
            <span className="font-light italic">Simplicidade</span> Pura.
          </h1>
          <p className="text-neutral-300 text-lg md:text-xl font-light max-w-2xl leading-relaxed">
            Arquitetura minimalista integrada à natureza. Criamos espaços que transcendem o tempo através de volumes geométricos e materiais nobres.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 pt-10">
            <button className="px-10 py-5 bg-[#D4AF37] text-black font-montserrat font-medium text-xs uppercase tracking-widest rounded-full hover:bg-[#F5F5DC] transition-all duration-500 flex items-center gap-3 group">
              Explorar Projetos
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-10 py-5 border border-white/20 text-white font-montserrat font-light text-xs uppercase tracking-widest rounded-full hover:bg-white hover:text-black transition-all duration-500">
              Agendar Consultoria
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 right-10 flex flex-col items-center gap-4 animate-bounce">
        <div className="w-[1px] h-20 bg-gradient-to-t from-white to-transparent"></div>
        <span className="text-[10px] text-white tracking-[0.3em] uppercase rotate-90 origin-right whitespace-nowrap opacity-40">
          Scroll
        </span>
      </div>
    </section>
  );
};

export default Hero;
