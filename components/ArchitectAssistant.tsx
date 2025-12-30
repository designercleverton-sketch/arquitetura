
import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, Loader2 } from 'lucide-react';
import { askArchitect } from '../geminiService';

const ArchitectAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'bot'; text: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setLoading(true);

    const botReply = await askArchitect(userMsg);
    setMessages(prev => [...prev, { role: 'bot', text: botReply }]);
    setLoading(false);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      {!isOpen ? (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 bg-[#D4AF37] rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300 group"
        >
          <MessageSquare className="text-black group-hover:rotate-12 transition-transform" size={24} />
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full animate-pulse"></div>
        </button>
      ) : (
        <div className="w-[350px] md:w-[400px] h-[500px] bg-[#171717] border border-neutral-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-fade-in-up">
          <div className="bg-[#111111] p-5 flex justify-between items-center border-b border-neutral-800">
            <div>
              <h3 className="text-[#D4AF37] font-montserrat text-xs uppercase tracking-[0.2em] font-bold">Assistente Nordic</h3>
              <p className="text-[10px] text-neutral-500 uppercase tracking-widest">Especialista em Minimalismo</p>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-neutral-500 hover:text-white transition-colors">
              <X size={20} />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-4 scrollbar-hide">
            {messages.length === 0 && (
              <p className="text-neutral-500 text-xs font-light italic leading-relaxed text-center mt-10">
                "A arquitetura começa quando se colocam dois tijolos juntos cuidadosamente." <br />
                — Como posso ajudar a conceber seu refúgio?
              </p>
            )}
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-4 rounded-xl text-sm leading-relaxed ${
                  m.role === 'user' 
                    ? 'bg-[#262626] text-neutral-200' 
                    : 'bg-[#D4AF37]/10 border border-[#D4AF37]/20 text-white italic font-light'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-[#D4AF37]/10 p-4 rounded-xl border border-[#D4AF37]/20">
                  <Loader2 size={16} className="text-[#D4AF37] animate-spin" />
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-[#111111] border-t border-neutral-800 flex gap-2">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Pergunte sobre sua futura obra..." 
              className="bg-transparent border border-neutral-800 rounded-full px-4 py-2 text-xs flex-1 outline-none focus:border-[#D4AF37] transition-colors"
            />
            <button 
              onClick={handleSend}
              className="w-10 h-10 bg-[#D4AF37] rounded-full flex items-center justify-center text-black hover:bg-[#F5F5DC] transition-colors"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ArchitectAssistant;
