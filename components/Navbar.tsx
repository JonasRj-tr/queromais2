
import React from 'react';
import { ShoppingBag, Search, Menu, X, Heart } from 'lucide-react';
import { Category } from '../types';

interface NavbarProps {
  activeCategory: Category;
  setCategory: (cat: Category) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeCategory, setCategory }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const categories: Category[] = ['Início', 'Acessórios', 'Roupas'];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md z-50 border-b border-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24 md:h-28">
          {/* Logo Estilizada */}
          <div 
            className="flex flex-col items-center cursor-pointer group" 
            onClick={() => setCategory('Início')}
          >
            <div className="flex items-center space-x-1">
              <h1 className="text-3xl md:text-4xl font-black tracking-tighter text-black font-sans uppercase scale-y-125 origin-bottom">
                QUERO
              </h1>
              <span className="text-3xl md:text-4xl font-light text-[#d15b8d] leading-none mb-1">+</span>
              <div className="relative ml-1">
                 <Heart className="text-[#d15b8d] fill-[#d15b8d]" size={14} />
              </div>
            </div>
            <div className="mt-1 px-3 py-0.5 bg-white border border-black rounded-sm relative hidden sm:block">
              <span className="text-[8px] uppercase tracking-widest text-[#d15b8d] font-bold">
                Acessórios e moda
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`text-xs font-black tracking-[0.2em] transition-all hover:text-[#d15b8d] ${
                  activeCategory === cat ? 'text-[#d15b8d] border-b-2 border-[#d15b8d]' : 'text-slate-600'
                }`}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-6 text-slate-800">
            <Search size={20} className="cursor-pointer hover:text-[#d15b8d] transition-colors" />
            <div className="relative">
              <ShoppingBag size={20} className="cursor-pointer hover:text-[#d15b8d] transition-colors" />
            </div>
            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100">
          <div className="p-4 space-y-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => { setCategory(cat); setIsMenuOpen(false); }}
                className={`block w-full text-left py-4 px-6 rounded-2xl font-black uppercase tracking-widest text-xs ${
                  activeCategory === cat ? 'bg-pink-50 text-[#d15b8d]' : 'text-slate-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
