
import React from 'react';

const Metrics: React.FC = () => {
  const metrics = [
    { value: '15', label: 'Anos de Experiência' },
    { value: '120', label: 'Projetos Concluídos', suffix: '+' },
    { value: '45', label: 'Profissionais na Equipe' },
    { value: '08', label: 'Arquitetos Internacionais' }
  ];

  return (
    <section className="py-32 bg-[#111111] px-6 md:px-20 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[#D4AF37]/5 blur-[100px] pointer-events-none"></div>
      
      <div className="container mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 md:gap-20">
          {metrics.map((metric, index) => (
            <div key={index} className="flex flex-col items-center text-center space-y-4">
              <div className="flex items-baseline gap-1">
                <span className="text-5xl md:text-8xl font-montserrat font-thin text-white">
                  {metric.value}
                </span>
                {metric.suffix && (
                  <span className="text-3xl md:text-5xl font-light text-[#D4AF37]">
                    {metric.suffix}
                  </span>
                )}
              </div>
              <p className="text-neutral-500 uppercase tracking-[0.3em] text-[10px] md:text-xs font-medium">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Metrics;
