
import React from 'react';
import Navbar from './components/navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import AIStylist from './components/AIStylist';
import CartDrawer from './components/CartDrawer';
import Admin from './components/Admin';
import InstagramWall from './components/InstagramWall';
import { Category, Product, CartItem, StoreConfig } from './types';
import { INITIAL_PRODUCTS, INITIAL_CONFIG } from './data';
import { MessageCircle, Instagram, Facebook, Heart, Lock } from 'lucide-react';

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = React.useState<Category>('Início');
  
  // Inicialização síncrona para evitar bugs de lifecycle
  const [products, setProducts] = React.useState<Product[]>(() => {
    const saved = localStorage.getItem('quero_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [config, setConfig] = React.useState<StoreConfig>(() => {
    const saved = localStorage.getItem('quero_config');
    return saved ? JSON.parse(saved) : INITIAL_CONFIG;
  });

  const [cartItems, setCartItems] = React.useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = React.useState(false);
  const [isAdminOpen, setIsAdminOpen] = React.useState(false);

  // Efeito de persistência unificado
  React.useEffect(() => {
    localStorage.setItem('quero_products', JSON.stringify(products));
  }, [products]);

  React.useEffect(() => {
    localStorage.setItem('quero_config', JSON.stringify(config));
  }, [config]);

  const updateProducts = (newProducts: Product[]) => {
    setProducts([...newProducts]);
  };

  const updateConfig = (newConfig: StoreConfig) => {
    setConfig({ ...newConfig });
  };

  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateCartQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
      }
      return item;
    }));
  };

  const handleRemoveFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const categoriesCards = [
    { title: 'Acessórios', img: 'https://images.unsplash.com/photo-15356333027efd-890288869c0d?auto=format&fit=crop&q=80&w=600' },
    { title: 'Roupas', img: 'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&q=80&w=600' },
  ];

  return (
    <div className="min-h-screen bg-[#fffcfd]">
      <Navbar activeCategory={activeCategory} setCategory={setActiveCategory} />

      <main>
        {activeCategory === 'Início' && (
          <>
            <Hero />
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {categoriesCards.map((cat) => (
                  <div 
                    key={cat.title}
                    className="group relative h-72 md:h-96 rounded-[2.5rem] overflow-hidden shadow-2xl cursor-pointer border-8 border-white"
                    onClick={() => setActiveCategory(cat.title as Category)}
                  >
                    <img src={cat.img} alt={cat.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                      <Heart className="text-white/50 mb-4 scale-0 group-hover:scale-100 transition-transform" />
                      <h3 className="text-white text-4xl font-black uppercase tracking-tighter mb-2">{cat.title}</h3>
                      <span className="text-white/80 text-xs font-bold uppercase tracking-[0.3em]">Ver Coleção</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="flex flex-col md:flex-row justify-between items-center mb-16 space-y-4 md:space-y-0 text-center md:text-left">
            <div>
              <h2 className="text-4xl font-black text-black uppercase tracking-tighter">
                {activeCategory === 'Início' ? 'Últimos Drops' : activeCategory}
              </h2>
              <div className="h-1.5 w-24 bg-[#d15b8d] rounded-full mx-auto md:mx-0 mt-2"></div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {products
              .filter(p => activeCategory === 'Início' || p.category === activeCategory)
              .map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={handleAddToCart}
                />
              ))}
          </div>

          {products.filter(p => activeCategory === 'Início' || p.category === activeCategory).length === 0 && (
            <div className="py-20 text-center text-slate-400 font-bold uppercase tracking-widest">
              Nenhum produto cadastrado nesta categoria.
            </div>
          )}
        </div>

        {activeCategory === 'Início' && <InstagramWall />}
      </main>

      <footer className="bg-white border-t border-pink-50 pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-16">
          <div className="space-y-8">
            <div className="flex flex-col items-start">
               <h1 className="text-3xl font-black tracking-tighter text-black uppercase scale-y-110 origin-left">QUERO<span className="text-[#d15b8d] font-light">+</span></h1>
               <div className="mt-1 px-3 py-0.5 border border-black rounded-sm">
                  <span className="text-[8px] uppercase tracking-widest text-[#d15b8d] font-bold">Acessórios e moda</span>
               </div>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              Elevando o conceito de acessórios e moda com curadoria exclusiva e qualidade impecável.
            </p>
            <div className="flex space-x-5">
              <a href={config.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-slate-100 flex items-center justify-center hover:bg-[#d15b8d] hover:text-white transition-all cursor-pointer">
                <Instagram size={20} />
              </a>
              <a href={config.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-slate-100 flex items-center justify-center hover:bg-[#d15b8d] hover:text-white transition-all cursor-pointer">
                <Facebook size={20} />
              </a>
            </div>
          </div>
          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.2em] mb-8">Loja</h4>
            <ul className="space-y-5 text-xs font-black uppercase tracking-widest text-slate-400">
              <li className="hover:text-[#d15b8d] cursor-pointer" onClick={() => setActiveCategory('Acessórios')}>Acessórios</li>
              <li className="hover:text-[#d15b8d] cursor-pointer" onClick={() => setActiveCategory('Roupas')}>Roupas</li>
              <li className="hover:text-[#d15b8d] cursor-pointer" onClick={() => window.open(config.instagram, '_blank')}>Feed</li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.2em] mb-8">Admin</h4>
            <button 
              onClick={() => setIsAdminOpen(true)}
              className="flex items-center space-x-2 text-slate-200 hover:text-[#d15b8d] transition-colors text-xs font-bold uppercase tracking-widest"
            >
              <Lock size={12} /> <span>Acesso Restrito</span>
            </button>
          </div>
          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.2em] mb-8">Atendimento</h4>
            <div className="space-y-4 text-xs font-bold text-slate-500 uppercase tracking-widest">
              <p>WhatsApp: {config.whatsapp}</p>
              <p>📍 Envio para todo o Brasil</p>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 pt-8 border-t border-slate-100 text-center">
          <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.3em]">
            © 2024 QUERO+ | ACESSÓRIOS E MODA. PROJETADO PARA VOCÊ.
          </p>
        </div>
      </footer>

      <button 
        onClick={() => window.open(`https://wa.me/${config.whatsapp}`, '_blank')}
        className="fixed bottom-8 right-8 w-16 h-16 bg-[#25D366] text-white rounded-full shadow-2xl flex items-center justify-center transition-transform hover:scale-110 z-50 group"
      >
        <MessageCircle size={32} />
      </button>

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemove={handleRemoveFromCart}
        config={config}
      />

      <Admin 
        isOpen={isAdminOpen} 
        onClose={() => setIsAdminOpen(false)}
        products={products}
        config={config}
        onUpdateProducts={updateProducts}
        onUpdateConfig={updateConfig}
      />

      <AIStylist products={products} />
    </div>
  );
};

export default App;
