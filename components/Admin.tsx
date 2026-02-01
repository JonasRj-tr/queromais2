
import React from 'react';
import { Product, StoreConfig } from '../types';
import { X, Plus, Trash2, Edit2, Save, Settings, Package, LogOut, Image as ImageIcon, AlertCircle } from 'lucide-react';

interface AdminProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  config: StoreConfig;
  onUpdateProducts: (products: Product[]) => void;
  onUpdateConfig: (config: StoreConfig) => void;
}

const Admin: React.FC<AdminProps> = ({ isOpen, onClose, products, config, onUpdateProducts, onUpdateConfig }) => {
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);
  const [loginForm, setLoginForm] = React.useState({ user: '', pass: '' });
  const [activeTab, setActiveTab] = React.useState<'products' | 'config'>('products');
  const [editingProduct, setEditingProduct] = React.useState<Product | null>(null);

  const formatImageUrl = (url: string) => {
    if (!url) return '';
    let formatted = url.trim();
    if (formatted.includes('imgur.com') && !formatted.includes('i.imgur.com')) {
      const id = formatted.split('/').pop();
      if (id && !id.includes('.')) {
        return `https://i.imgur.com/${id}.jpg`;
      }
    }
    return formatted;
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginForm.user === 'queromais' && loginForm.pass === 'deusefiel') {
      setIsLoggedIn(true);
    } else {
      alert('Credenciais incorretas!');
    }
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    const finalizedProduct = {
      ...editingProduct,
      image: formatImageUrl(editingProduct.image)
    };

    let newProductsList: Product[];

    // Verifica se é uma edição de produto existente
    const existingIndex = products.findIndex(p => p.id === finalizedProduct.id && finalizedProduct.id !== '');

    if (existingIndex !== -1) {
      newProductsList = products.map((p, idx) => idx === existingIndex ? finalizedProduct : p);
    } else {
      // Cria novo produto
      const newProduct = { 
        ...finalizedProduct, 
        id: Date.now().toString() 
      };
      newProductsList = [...products, newProduct];
    }

    onUpdateProducts(newProductsList);
    setEditingProduct(null);
  };

  const handleDeleteProduct = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    e.preventDefault();
    
    if (window.confirm('Deseja excluir este produto permanentemente?')) {
      const newList = products.filter(p => p.id !== id);
      onUpdateProducts(newList);
      if (editingProduct?.id === id) {
        setEditingProduct(null);
      }
    }
  };

  const handleEditClick = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    setEditingProduct({ ...product });
  };

  const handleNewProductClick = () => {
    setEditingProduct({
      id: '',
      name: '',
      price: 0,
      category: 'Acessórios',
      description: '',
      image: ''
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={onClose} />
      
      <div 
        className="relative w-full max-w-4xl bg-white rounded-[2rem] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 bg-slate-900 text-white flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Settings className="text-[#d15b8d]" />
            <h2 className="text-xl font-bold uppercase tracking-tighter">Gerenciamento Quero+</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors"><X /></button>
        </div>

        {!isLoggedIn ? (
          <div className="flex-1 flex items-center justify-center p-8 bg-slate-50">
            <form onSubmit={handleLogin} className="w-full max-w-xs space-y-4 bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
              <h3 className="text-center font-black text-slate-800 uppercase tracking-tighter text-lg">Acesso Admin</h3>
              <input 
                type="text" 
                placeholder="Usuário" 
                required
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-[#d15b8d]"
                value={loginForm.user}
                onChange={e => setLoginForm({...loginForm, user: e.target.value})}
              />
              <input 
                type="password" 
                placeholder="Senha" 
                required
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-[#d15b8d]"
                value={loginForm.pass}
                onChange={e => setLoginForm({...loginForm, pass: e.target.value})}
              />
              <button className="w-full bg-[#d15b8d] text-white py-4 rounded-xl font-bold uppercase tracking-widest hover:brightness-110 transition-all">Entrar</button>
            </form>
          </div>
        ) : (
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="flex border-b border-slate-100 bg-white">
              <button 
                onClick={() => setActiveTab('products')}
                className={`flex-1 py-4 text-xs font-black uppercase tracking-widest flex items-center justify-center space-x-2 ${activeTab === 'products' ? 'border-b-4 border-[#d15b8d] text-[#d15b8d]' : 'text-slate-400'}`}
              >
                <Package size={16} /> <span>Produtos</span>
              </button>
              <button 
                onClick={() => setActiveTab('config')}
                className={`flex-1 py-4 text-xs font-black uppercase tracking-widest flex items-center justify-center space-x-2 ${activeTab === 'config' ? 'border-b-4 border-[#d15b8d] text-[#d15b8d]' : 'text-slate-400'}`}
              >
                <Settings size={16} /> <span>Links & Contato</span>
              </button>
              <button onClick={() => setIsLoggedIn(false)} className="px-8 text-slate-300 hover:text-rose-500 transition-colors border-l border-slate-100"><LogOut size={20} /></button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 bg-slate-50/50">
              {activeTab === 'products' ? (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h4 className="font-black uppercase text-[10px] tracking-[0.2em] text-slate-400">Produtos Cadastrados ({products.length})</h4>
                    <button 
                      onClick={handleNewProductClick}
                      className="bg-[#d15b8d] text-white px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest flex items-center space-x-2 shadow-lg"
                    >
                      <Plus size={16} /> <span>Novo Produto</span>
                    </button>
                  </div>

                  <div className="grid gap-4">
                    {products.map(p => (
                      <div key={p.id} className="flex items-center justify-between p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
                        <div className="flex items-center space-x-4">
                          <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0">
                             <img 
                               src={p.image} 
                               className="w-full h-full object-cover" 
                               alt={p.name}
                               onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/400x400?text=Link+Invalido'; }}
                             />
                          </div>
                          <div>
                            <p className="font-black text-slate-800 uppercase tracking-tighter leading-none">{p.name}</p>
                            <p className="text-sm font-bold text-[#d15b8d] mt-1">R$ {p.price.toFixed(2)}</p>
                            <span className="text-[9px] bg-slate-50 px-2 py-0.5 rounded-full font-bold text-slate-400 uppercase">{p.category}</span>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <button 
                            onClick={(e) => handleEditClick(e, p)} 
                            className="w-10 h-10 flex items-center justify-center bg-blue-50 text-blue-500 rounded-xl hover:bg-blue-100 transition-colors"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button 
                            onClick={(e) => handleDeleteProduct(e, p.id)} 
                            className="w-10 h-10 flex items-center justify-center bg-rose-50 text-rose-500 rounded-xl hover:bg-rose-100 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                    {products.length === 0 && (
                      <p className="text-center py-10 text-slate-400 font-bold uppercase tracking-widest text-xs">Nenhum produto no catálogo.</p>
                    )}
                  </div>
                </div>
              ) : (
                <div className="max-w-xl mx-auto space-y-6 bg-white p-8 rounded-3xl border border-slate-100">
                   <div className="space-y-4">
                      <div>
                        <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">WhatsApp (Apenas Números)</label>
                        <input className="w-full px-4 py-3 bg-slate-50 rounded-xl outline-none focus:ring-2 focus:ring-[#d15b8d]" value={config.whatsapp} onChange={e => onUpdateConfig({...config, whatsapp: e.target.value.replace(/\D/g,'')})} />
                      </div>
                      <div>
                        <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Link Instagram</label>
                        <input className="w-full px-4 py-3 bg-slate-50 rounded-xl outline-none focus:ring-2 focus:ring-[#d15b8d]" value={config.instagram} onChange={e => onUpdateConfig({...config, instagram: e.target.value})} />
                      </div>
                      <div>
                        <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Link Facebook</label>
                        <input className="w-full px-4 py-3 bg-slate-50 rounded-xl outline-none focus:ring-2 focus:ring-[#d15b8d]" value={config.facebook} onChange={e => onUpdateConfig({...config, facebook: e.target.value})} />
                      </div>
                   </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Modal de Formulário de Produto */}
      {editingProduct && (
        <div className="absolute inset-0 z-[210] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setEditingProduct(null)} />
          <form 
            onSubmit={handleSaveProduct} 
            className="relative w-full max-w-xl bg-white rounded-[2.5rem] p-10 space-y-6 shadow-2xl overflow-y-auto max-h-[95vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center">
              <h3 className="font-black uppercase tracking-tighter text-2xl">
                {editingProduct.id ? 'Editar Produto' : 'Cadastrar Produto'}
              </h3>
              <button type="button" onClick={() => setEditingProduct(null)} className="p-2 bg-slate-50 rounded-full hover:bg-slate-100 transition-colors"><X size={20} /></button>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="col-span-2">
                <div className="w-full aspect-video rounded-3xl bg-slate-50 overflow-hidden border-2 border-dashed border-slate-200 flex items-center justify-center relative group">
                  {editingProduct.image ? (
                    <img 
                      src={formatImageUrl(editingProduct.image)} 
                      className="w-full h-full object-cover" 
                      alt="Preview" 
                      onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/800x450?text=URL+Invalida'; }}
                    />
                  ) : (
                    <div className="text-slate-300 flex flex-col items-center">
                      <ImageIcon size={48} strokeWidth={1} />
                      <span className="text-[10px] uppercase font-black tracking-widest mt-2">Preview da Imagem</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="col-span-2">
                <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Nome</label>
                <input required className="w-full px-5 py-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-[#d15b8d] font-bold" value={editingProduct.name} onChange={e => setEditingProduct({...editingProduct, name: e.target.value})} />
              </div>
              <div>
                <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Preço (R$)</label>
                <input required type="number" step="0.01" className="w-full px-5 py-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-[#d15b8d] font-bold" value={editingProduct.price || ''} onChange={e => setEditingProduct({...editingProduct, price: parseFloat(e.target.value) || 0})} />
              </div>
              <div>
                <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Categoria</label>
                <select className="w-full px-5 py-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-[#d15b8d] font-bold" value={editingProduct.category} onChange={e => setEditingProduct({...editingProduct, category: e.target.value})}>
                  <option>Acessórios</option>
                  <option>Roupas</option>
                </select>
              </div>
              <div className="col-span-2">
                <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1 flex items-center space-x-2">
                  <span>URL da Foto (Imgur ou outros)</span>
                  <AlertCircle size={12} className="text-blue-400" title="Links do Imgur serão corrigidos automaticamente" />
                </label>
                <input 
                  required 
                  placeholder="Ex: https://imgur.com/abcde"
                  className="w-full px-5 py-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-[#d15b8d] text-sm" 
                  value={editingProduct.image} 
                  onChange={e => setEditingProduct({...editingProduct, image: e.target.value})} 
                />
              </div>
              <div className="col-span-2">
                <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Descrição</label>
                <textarea required className="w-full px-5 py-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-[#d15b8d] h-24 text-sm resize-none" value={editingProduct.description} onChange={e => setEditingProduct({...editingProduct, description: e.target.value})} />
              </div>
            </div>
            
            <div className="flex space-x-4 pt-4">
              <button type="button" onClick={() => setEditingProduct(null)} className="flex-1 py-4 border-2 border-slate-100 rounded-2xl font-black uppercase text-xs text-slate-400">Cancelar</button>
              <button type="submit" className="flex-1 py-4 bg-black text-white rounded-2xl font-black uppercase text-xs flex items-center justify-center space-x-2 shadow-xl hover:bg-[#d15b8d] transition-all">
                <Save size={18} /> <span>Salvar Produto</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default Admin;
