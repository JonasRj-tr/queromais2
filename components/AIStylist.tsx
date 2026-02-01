
import React from 'react';
import { Sparkles, X, Send, Loader2, Bot } from 'lucide-react';
import { getStylistResponse } from '../geminiService';
import { Message, Product } from '../types';

interface AIStylistProps {
  products: Product[];
}

const AIStylist: React.FC<AIStylistProps> = ({ products }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [input, setInput] = React.useState('');
  const [messages, setMessages] = React.useState<Message[]>([
    { role: 'model', text: "Olá! Sou a consultora virtual da **QUERO+**. Como posso ajudar você a escolher o acessório perfeito hoje?" }
  ]);
  const [isLoading, setIsLoading] = React.useState(false);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    // Pass the current products to the stylist response generator.
    const response = await getStylistResponse(
      messages.map(m => ({ role: m.role, text: m.text })),
      userMsg,
      products
    );

    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-28 right-8 z-[100]">
      {/* Botão Flutuante */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 ${
          isOpen ? 'bg-slate-900 rotate-90' : 'bg-[#d15b8d] hover:scale-110'
        }`}
      >
        {isOpen ? <X className="text-white" /> : <Sparkles className="text-white" />}
      </button>

      {/* Janela de Chat */}
      <div className={`absolute bottom-20 right-0 w-[320px] md:w-[400px] h-[500px] bg-white rounded-3xl shadow-2xl flex flex-col transition-all duration-300 origin-bottom-right ${
        isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'
      }`}>
        <div className="p-5 bg-slate-900 rounded-t-3xl flex items-center space-x-3 text-white">
          <div className="w-10 h-10 bg-[#d15b8d] rounded-full flex items-center justify-center">
            <Bot size={20} />
          </div>
          <div>
            <h3 className="font-bold text-sm">Consultora QUERO+</h3>
            <p className="text-[10px] text-pink-400 font-bold uppercase tracking-widest">IA Inteligente</p>
          </div>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-pink-50/20">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] px-4 py-2 rounded-2xl text-sm ${
                m.role === 'user' 
                  ? 'bg-[#d15b8d] text-white rounded-br-none' 
                  : 'bg-white text-slate-800 border border-slate-100 rounded-bl-none shadow-sm'
              }`}>
                {m.text}
              </div>
            </div>
          ))}
          {isLoading && <Loader2 className="animate-spin text-[#d15b8d] mx-auto" size={20} />}
        </div>

        <div className="p-4 border-t border-slate-100">
          <div className="relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Pergunte algo..."
              className="w-full pl-4 pr-12 py-3 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-[#d15b8d] outline-none"
            />
            <button onClick={handleSend} className="absolute right-2 p-2 text-[#d15b8d]">
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIStylist;
