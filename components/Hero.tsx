
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative bg-[#fcf0f2] pt-36 pb-20 md:pt-48 md:pb-40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-10 text-center md:text-left">
            <div className="space-y-4">
              <div className="inline-block px-4 py-1 bg-white border border-[#d15b8d] rounded-full">
                <span className="text-[#d15b8d] text-xs font-bold uppercase tracking-[0.2em]">Exclusividade Quero+</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-black text-black leading-[0.9] tracking-tighter uppercase">
                Estilo <br />
                <span className="text-[#d15b8d]">& Atitude</span>
              </h2>
              <p className="text-slate-600 text-lg md:text-xl font-medium max-w-md mx-auto md:mx-0">
                Acessórios e moda para quem não abre mão de ser protagonista da própria história.
              </p>
            </div>
            <button className="bg-black text-white px-12 py-5 rounded-full font-black uppercase tracking-[0.2em] shadow-2xl hover:bg-[#d15b8d] transition-all transform hover:scale-105 active:scale-95">
              Explorar Coleção
            </button>
          </div>
          
          <div className="relative hidden md:flex justify-center">
            <div className="relative w-full max-w-lg">
                <img 
                  src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=1000" 
                  alt="Modelo com acessórios"
                  className="rounded-[3rem] shadow-2xl animate-float relative z-10"
                />
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#d15b8d] rounded-full mix-blend-multiply opacity-20 animate-pulse"></div>
                <div className="absolute -bottom-10 -left-10 w-56 h-56 border-2 border-[#d15b8d] rounded-full opacity-30"></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Elementos Decorativos */}
      <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-pink-100/50 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
    </div>
  );
};

export default Hero;
