"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, User, MessageSquare, Search, Phone, Video, Info } from "lucide-react";

const MESSAGES = [
  { id: 1, text: "Assalomu alaykum ustoz, Arduino darsidagi 4-vazifada xatolik bo'lyapti.", sender: "me", time: "10:00 AM" },
  { id: 2, text: "Va alaykum assalom! Qaysi qismida tushunmovchilik bo'ldi? Kodni simulyatorda tekshirib ko'rdingizmi?", sender: "teacher", time: "10:05 AM" },
  { id: 3, text: "Ha, lekin LED yonmayapti. Pin raqami to'g'ri ko'rinadi.", sender: "me", time: "10:07 AM" },
  { id: 4, text: "Kodni menga bu yerga yuboring, hozir ko'rib chiqaman.", sender: "teacher", time: "10:10 AM" },
];

export default function ChatPage() {
  const [inputText, setInputText] = useState("");
  const [messages, setMessages] = useState(MESSAGES);

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMessage = {
      id: messages.length + 1,
      text: inputText,
      sender: "me",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages([...messages, newMessage]);
    setInputText("");
  };

  return (
    <div className="flex-1 flex h-[calc(100vh-80px)] overflow-hidden">
      
      {/* Contact List (Sidebar) */}
      <div className="w-80 glass border-r border-white/10 hidden md:flex flex-col">
        <div className="p-6">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <MessageSquare size={20} className="text-neon-cyan" /> Messages
          </h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
            <input 
              type="text" 
              placeholder="Search chats..." 
              className="w-full bg-black/40 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-neon-cyan"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {[
            { name: "Professor Rahim", status: "online", last: "Kodni menga yuboring...", time: "10:10 AM" },
            { name: "Robotics Support", status: "offline", last: "Vazifa qabul qilindi.", time: "Yesterday" },
            { name: "Arduino Community", status: "online", last: "Kimda DHT11 kodi bor?", time: "Monday" },
          ].map((contact, i) => (
            <div key={i} className={`p-4 flex items-center gap-4 cursor-pointer hover:bg-white/5 transition-colors ${i === 0 ? 'bg-neon-cyan/5 border-l-2 border-neon-cyan' : ''}`}>
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center font-bold">
                  {contact.name.charAt(0)}
                </div>
                {contact.status === 'online' && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-neon-green rounded-full border-2 border-[#0a0a0b]"></div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-1">
                  <h3 className="text-sm font-bold text-white truncate">{contact.name}</h3>
                  <span className="text-[10px] text-gray-500">{contact.time}</span>
                </div>
                <p className="text-xs text-gray-500 truncate">{contact.last}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-black/20">
        
        {/* Chat Header */}
        <div className="p-4 border-b border-white/10 flex justify-between items-center bg-black/40 backdrop-blur-md">
          <div className="flex items-center gap-4">
             <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center font-bold">
               P
             </div>
             <div>
               <h3 className="text-sm font-bold text-white">Professor Rahim</h3>
               <p className="text-xs text-neon-green">Active now</p>
             </div>
          </div>
          <div className="flex items-center gap-4 text-gray-400">
             <button className="hover:text-white transition-colors"><Phone size={20} /></button>
             <button className="hover:text-white transition-colors"><Video size={20} /></button>
             <button className="hover:text-white transition-colors"><Info size={20} /></button>
          </div>
        </div>

        {/* Message History */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[70%] p-4 rounded-2xl text-sm ${msg.sender === 'me' ? 'bg-neon-cyan/20 text-white border border-neon-cyan/30 rounded-tr-none' : 'glass text-gray-300 border border-white/10 rounded-tl-none'}`}>
                 <p>{msg.text}</p>
                 <p className="text-[10px] text-gray-500 mt-2 text-right">{msg.time}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Message Input */}
        <div className="p-6 border-t border-white/10 bg-black/40">
           <form onSubmit={sendMessage} className="flex gap-4">
              <input 
                type="text" 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Type your message or share code..." 
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-6 py-3 text-white focus:outline-none focus:border-neon-cyan transition-all"
              />
              <button type="submit" className="p-3 bg-neon-cyan rounded-xl text-black hover:shadow-[0_0_15px_rgba(0,255,255,0.4)] transition-all">
                <Send size={24} />
              </button>
           </form>
        </div>

      </div>

    </div>
  );
}
