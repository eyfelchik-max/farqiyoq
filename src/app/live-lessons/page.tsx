"use client";

import { Video, Calendar, Clock, ExternalLink } from "lucide-react";
import { useState, useEffect } from "react";

export default function LiveLessonsPage() {
  const [timeLeft, setTimeLeft] = useState(3600 * 2 + 15 * 60 + 30); // 2:15:30 in seconds
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    const checkLive = () => {
      if (typeof window !== "undefined") {
        const liveActive = localStorage.getItem("arduino_live_active");
        if (liveActive === "true") {
          setIsLive(true);
        } else if (timeLeft > 0) {
          setIsLive(false);
        }
      }
    };

    const timer = setInterval(() => {
      checkLive();
      setTimeLeft((prev) => {
        if (prev <= 0) {
          setIsLive(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex-1 p-6 lg:p-12 w-full max-w-7xl mx-auto flex flex-col items-center justify-center h-[calc(100vh-100px)]">
      <div className="w-24 h-24 rounded-full bg-neon-cyan/10 flex items-center justify-center mb-6 glow-cyan">
        <Video size={48} className="text-neon-cyan" />
      </div>
      <h1 className="text-4xl font-bold text-white mb-4">Live Lessons Hub</h1>
      <p className="text-gray-400 text-lg text-center max-w-2xl mb-10">
        Join upcoming interactive Zoom/Google Meet sessions with expert instructors to troubleshoot your Arduino code in real-time.
      </p>

      <div className="glass-card w-full max-w-3xl p-6 md:p-10 border border-white/10 relative overflow-hidden group">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-neon-cyan/5 blur-3xl rounded-full group-hover:bg-neon-cyan/10 transition-all"></div>
        
        <div className="flex items-center gap-4 mb-6">
          <Calendar className="text-neon-cyan" size={24} />
          <h2 className="text-2xl font-bold text-white">Upcoming Session</h2>
        </div>
        
        {isLive ? (
          <div className="space-y-6">
            <div className="aspect-video bg-black rounded-3xl overflow-hidden border border-neon-cyan/20 shadow-[0_0_50px_rgba(0,255,255,0.1)] relative group">
               <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
               <div className="absolute top-6 left-6 flex items-center gap-3">
                  <div className="px-3 py-1 bg-red-500 text-white text-[10px] font-black uppercase rounded-lg animate-pulse shadow-[0_0_15px_rgba(239,68,68,0.5)]">
                    Live
                  </div>
                  <div className="px-3 py-1 bg-black/40 backdrop-blur-md text-white text-[10px] font-black uppercase rounded-lg border border-white/10">
                    45 Watching
                  </div>
               </div>
               
               {/* Mock Video Feed Visualizer */}
               <div className="w-full h-full flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1553444836-bc6c8d340ba7?q=80&w=2069&auto=format&fit=crop')] bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-[10s]">
                  <div className="text-center">
                    <Video size={64} className="text-neon-cyan mb-4 mx-auto animate-bounce" />
                    <p className="text-white font-black text-xl tracking-tighter uppercase italic">Stream Encrypted & Secure</p>
                  </div>
               </div>

               <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">Advanced ESP32 Networking</h3>
                    <p className="text-xs text-gray-400 font-medium">Instructor: Teacher Rahim</p>
                  </div>
                  <button 
                    onClick={() => window.open('https://meet.google.com/abc-defg-hij', '_blank')}
                    className="btn-neon px-6 py-2.5 text-xs font-black shadow-[0_0_20px_rgba(0,255,255,0.4)]"
                  >
                    OPEN IN FULLSCREEN
                  </button>
               </div>
            </div>
          </div>
        ) : (
          <div className="bg-black/40 rounded-xl p-6 border border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                 <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                 <span className="text-[10px] font-bold uppercase tracking-widest text-yellow-500">
                   Scheduled
                 </span>
              </div>
              <h3 className="text-xl font-bold text-neon-green mb-1">Advanced ESP32 Networking</h3>
              <p className="text-gray-300">Instructor: Teacher Rahim</p>
              <p className="text-sm text-gray-500 mt-2 flex items-center gap-2">
                <Clock size={14} /> Starts in: <span className="text-white font-mono">{formatTime(timeLeft)}</span>
              </p>
            </div>
            
            <button 
              className="px-8 py-3 w-full md:w-auto glass rounded-lg text-gray-500 font-bold border border-white/10 cursor-not-allowed"
              disabled
            >
              Starting Soon
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
