
import React from 'react';

const projects = [
  { id: '01', title: 'Pavilhão Obsidian', category: 'Residencial', image: 'https://picsum.photos/800/600?house=1' },
  { id: '02', title: 'Villa Luminous', category: 'Conceito', image: 'https://picsum.photos/800/600?house=2' },
  { id: '03', title: 'Retiro Glaciar', category: 'Hotelaria', image: 'https://picsum.photos/800/600?house=3' },
  { id: '04', title: 'Stone & Pine', category: 'Residencial', image: 'https://picsum.photos/800/600?house=4' },
  { id: '05', title: 'Refúgio Boreal', category: 'Residencial', image: 'https://picsum.photos/800/600?house=5' },
  { id: '06', title: 'Urban Nord', category: 'Comercial', image: 'https://picsum.photos/800/600?house=6' },
];

const Gallery: React.FC = () => {
  return (
    <section className="py-32 bg-[#0A0A0A] px-6 md:px-20">
      <div className="container mx-auto space-y-20">
        <div className="flex flex-col md:flex-row justify-between items-end gap-10">
          <div className="space-y-4">
            <span className="text-[#D4AF37] uppercase tracking-[0.4em] text-[10px] font-bold">PORTFÓLIO</span>
            <h2 className="text-4xl md:text-5xl font-montserrat font-light uppercase">Obras Atemporais</h2>
          </div>
          <div className="flex gap-4">
            <button className="text-white text-xs uppercase tracking-widest border-b border-[#D4AF37] pb-1">Todos</button>
            <button className="text-neutral-500 text-xs uppercase tracking-widest hover:text-white transition-colors pb-1">Construídos</button>
            <button className="text-neutral-500 text-xs uppercase tracking-widest hover:text-white transition-colors pb-1">Conceitos</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
          {projects.map((project) => (
            <div key={project.id} className="group relative overflow-hidden aspect-[4/3] cursor-pointer">
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:scale-110 group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-10">
                <span className="text-[#D4AF37] font-montserrat text-sm mb-2">{project.id}</span>
                <h3 className="text-2xl font-montserrat font-light text-white uppercase tracking-tight">{project.title}</h3>
                <p className="text-neutral-400 text-xs uppercase tracking-widest mt-2">{project.category}</p>
                <div className="w-0 group-hover:w-full h-[1px] bg-[#D4AF37] mt-4 transition-all duration-700"></div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center pt-10">
          <button className="px-12 py-5 border border-neutral-800 text-neutral-400 hover:text-white hover:border-[#D4AF37] transition-all duration-500 uppercase tracking-[0.3em] text-[10px] rounded-full">
            Ver Portfólio Completo
          </button>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
