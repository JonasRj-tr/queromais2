
import React from 'react';
import { X, Minus, Plus, ShoppingBag, Send, ArrowLeft } from 'lucide-react';
import { CartItem, StoreConfig } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  config: StoreConfig;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, items, onUpdateQuantity, onRemove, config }) => {
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleFinishOrder = () => {
    if (items.length === 0) return;

    let message = "🛍️ *Novo Pedido - QUERO+*\n\n";
    items.forEach(item => {
      message += `• ${item.name} (x${item.quantity}) - R$ ${(item.price * item.quantity).toFixed(2)}\n`;
    });
    message += `\n💰 *Total: R$ ${subtotal.toFixed(2)}*`;
    
    const whatsappUrl = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl transition-transform duration-500 transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b border-slate-100 bg-[#fcf0f2]">
            <div className="flex items-center space-x-3 text-[#d15b8d]">
              <ShoppingBag size={24} />
              <h2 className="text-xl font-bold uppercase tracking-tighter">Meu Carrinho ({items.length})</h2>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white rounded-full transition-colors">
              <X size={24} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center text-slate-200">
                  <ShoppingBag size={48} strokeWidth={1} />
                </div>
                <div className="space-y-2">
                  <p className="font-black uppercase tracking-widest text-slate-400 text-sm">Seu carrinho está vazio</p>
                  <p className="text-xs text-slate-400">Adicione itens para começar seu pedido.</p>
                </div>
                <button 
                  onClick={onClose}
                  className="bg-black text-white px-8 py-4 rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-[#d15b8d] transition-all"
                >
                  Explorar Coleção
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="flex space-x-4 group">
                  <div className="w-20 h-20 bg-slate-50 rounded-xl overflow-hidden flex-shrink-0 border border-slate-100">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex justify-between items-start">
                      <h3 className="text-sm font-black text-slate-800 leading-tight uppercase tracking-tighter">{item.name}</h3>
                      <button onClick={() => onRemove(item.id)} className="text-slate-300 hover:text-rose-500 transition-colors">
                        <X size={16} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center bg-slate-50 rounded-lg p-1">
                        <button onClick={() => onUpdateQuantity(item.id, -1)} className="p-1 hover:text-[#d15b8d]"><Minus size={14} /></button>
                        <span className="w-8 text-center text-xs font-black">{item.quantity}</span>
                        <button onClick={() => onUpdateQuantity(item.id, 1)} className="p-1 hover:text-[#d15b8d]"><Plus size={14} /></button>
                      </div>
                      <p className="text-sm font-black text-[#d15b8d]">R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {items.length > 0 && (
            <div className="p-6 border-t border-slate-100 bg-slate-50 space-y-3">
              <div className="flex justify-between items-center text-xl font-black mb-4">
                <span className="uppercase tracking-tighter">Subtotal</span>
                <span className="text-[#d15b8d]">R$ {subtotal.toFixed(2).replace('.', ',')}</span>
              </div>
              
              <button 
                onClick={handleFinishOrder}
                className="w-full bg-[#25D366] text-white py-4 rounded-2xl font-black uppercase tracking-widest flex items-center justify-center space-x-3 shadow-lg hover:brightness-110 transition-all transform active:scale-[0.98]"
              >
                <Send size={20} />
                <span>Finalizar no WhatsApp</span>
              </button>

              <button 
                onClick={onClose}
                className="w-full bg-white border-2 border-slate-200 text-slate-500 py-4 rounded-2xl font-black uppercase tracking-widest flex items-center justify-center space-x-3 hover:bg-slate-100 hover:text-slate-800 transition-all transform active:scale-[0.98]"
              >
                <ArrowLeft size={18} />
                <span>Continuar Comprando</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CartDrawer;
