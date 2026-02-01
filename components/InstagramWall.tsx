
import React from 'react';
import { Instagram, Heart, MessageCircle } from 'lucide-react';

const InstagramWall: React.FC = () => {
  const instaLink = "https://www.instagram.com/queromaisacessoriosemoda";
  
  // Mock de fotos que representam o estilo do feed da loja
  const feedItems = [
    { id: 1, url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600&auto=format&fit=crop', likes: '1.2k' },
    { id: 2, url: 'https://images.unsplash.com/photo-1539109132314-34a9c615b29c?q=80&w=600&auto=format&fit=crop', likes: '850' },
    { id: 3, url: 'https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?q=80&w=600&auto=format&fit=crop', likes: '2.1k' },
    { id: 4, url: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=600&auto=format&fit=crop', likes: '940' },
    { id: 5, url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=600&auto=format&fit=crop', likes: '1.5k' },
    { id: 6, url: 'https://images.unsplash.com/photo-1520006403909-838d6b92c22e?q=80&w=600&auto=format&fit=crop', likes: '1.1k' },
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <div className="flex items-center justify-center space-x-2 text-[#d15b8d]">
            <Instagram size={20} />
            <span className="text-xs font-black uppercase tracking-[0.3em]">Instagram Feed</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-black uppercase tracking-tighter">
            Siga nosso estilo <br />
            <a 
              href={instaLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[#d15b8d] hover:underline transition-all"
            >
              @queromais...
            </a>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 md:gap-4">
          {feedItems.map((item) => (
            <a 
              key={item.id}
              href={instaLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden rounded-2xl md:rounded-3xl bg-slate-100 block"
            >
              <img 
                src={item.url} 
                alt="Instagram Post" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white space-y-2">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-1">
                    <Heart size={16} fill="white" />
                    <span className="text-xs font-bold">{item.likes}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MessageCircle size={16} fill="white" />
                    <span className="text-xs font-bold">...</span>
                  </div>
                </div>
                <Instagram size={24} />
              </div>
            </a>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a 
            href={instaLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-3 bg-slate-50 px-8 py-4 rounded-full text-xs font-black uppercase tracking-widest text-slate-800 hover:bg-[#d15b8d] hover:text-white transition-all shadow-sm"
          >
            <Instagram size={18} />
            <span>Ver perfil completo</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default InstagramWall;
