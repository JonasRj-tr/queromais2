
import React from 'react';
import { Product } from '../types';
import { ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-50 overflow-hidden group">
      <div className="aspect-square relative overflow-hidden bg-slate-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/600x600?text=Foto+Indisponivel'; }}
        />
        <div className="absolute top-4 right-4">
           <span className="text-[10px] bg-white/90 backdrop-blur-sm text-[#d15b8d] px-3 py-1 rounded-full font-black uppercase tracking-widest shadow-sm">{product.category}</span>
        </div>
      </div>
      <div className="p-6 space-y-4">
        <div>
          <h3 className="text-slate-900 font-black text-lg leading-tight uppercase tracking-tighter">{product.name}</h3>
          <p className="text-slate-500 text-xs line-clamp-2 mt-2 font-medium leading-relaxed">{product.description}</p>
        </div>
        <div className="flex items-center justify-between border-t border-slate-50 pt-4">
          <p className="text-2xl font-black text-[#d15b8d]">
            R$ {product.price.toFixed(2).replace('.', ',')}
          </p>
        </div>
        <button 
          onClick={() => onAddToCart(product)}
          className="w-full bg-black text-white py-4 rounded-2xl font-black uppercase text-xs tracking-[0.2em] flex items-center justify-center space-x-2 hover:bg-[#d15b8d] transition-all transform active:scale-95 shadow-lg"
        >
          <ShoppingCart size={18} />
          <span>No Carrinho</span>
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
