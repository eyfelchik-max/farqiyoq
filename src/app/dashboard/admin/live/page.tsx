"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Video, 
  Plus, 
  Calendar, 
  Clock, 
  User, 
  MoreVertical, 
  Trash2, 
  Edit, 
  Play, 
  CheckCircle,
  AlertCircle,
  Users
} from "lucide-react";

const LIVE_SESSIONS = [
  { 
    id: 1, 
    title: "Advanced ESP32 Networking", 
    instructor: "Teacher Rahim", 
    date: "2026-05-10", 
    time: "14:00", 
    status: "Scheduled",
    attendees: 45
  },
  { 
    id: 2, 
    title: "Robotics Kinematics 101", 
    instructor: "Professor Ali", 
    date: "2026-05-12", 
    time: "10:30", 
    status: "Draft",
    attendees: 0
  },
];

export default function LiveSessionsManagementPage() {
  const [sessions, setSessions] = useState(LIVE_SESSIONS);
  const [countdown, setCountdown] = useState("02:15:28");
  const [selectedSession, setSelectedSession] = useState<any>(null);
  const [isBroadcasting, setIsBroadcasting] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);

  const handleBroadcast = async () => {
    try {
      setIsBroadcasting(true);
      const mediaStream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: true
      });
      setStream(mediaStream);
      localStorage.setItem("arduino_live_active", "true");
      setToast("Broadcast started! Your screen is now being shared live.");
      
      mediaStream.getVideoTracks()[0].onended = () => {
        stopBroadcast();
      };
    } catch (err) {
      console.error("Error starting broadcast:", err);
      setIsBroadcasting(false);
      setToast("Broadcast cancelled or failed.");
      setTimeout(() => setToast(null), 3000);
    }
  };

  const stopBroadcast = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }
    setStream(null);
    setIsBroadcasting(false);
    localStorage.removeItem("arduino_live_active");
    setToast("Broadcast ended successfully.");
    setTimeout(() => setToast(null), 3000);
  };

  const handleDelete = (id: number) => {
    setSessions(sessions.filter(s => s.id !== id));
    setToast("Session has been removed from the calendar.");
    setTimeout(() => setToast(null), 3000);
  };

  // Mock countdown effect
  useEffect(() => {
    const timer = setInterval(() => {
      // Logic for real-time countdown would go here
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex-1 p-6 lg:p-12 max-w-7xl mx-auto w-full space-y-10">
      
      {/* Live Stream Preview Modal */}
      <AnimatePresence>
        {stream && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-2xl p-6"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              className="glass-card max-w-5xl w-full p-8 border border-white/10 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-red-500 animate-pulse"></div>
              
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-3 h-3 rounded-full bg-red-500 animate-ping"></div>
                  <h2 className="text-xl font-black text-white uppercase tracking-tighter">Live Broadcast in Progress</h2>
                </div>
                <div className="flex items-center gap-4">
                   <div className="px-4 py-2 bg-white/5 rounded-xl border border-white/10 text-xs font-mono text-white">
                      00:12:45
                   </div>
                   <button 
                    onClick={stopBroadcast}
                    className="px-6 py-2 bg-red-500 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-red-600 transition-all"
                   >
                     End Stream
                   </button>
                </div>
              </div>

              <div className="aspect-video bg-black rounded-3xl overflow-hidden border border-white/5 shadow-2xl relative">
                 <video 
                   autoPlay 
                   playsInline 
                   ref={(el) => { if (el) el.srcObject = stream; }} 
                   className="w-full h-full object-cover"
                 />
                 <div className="absolute bottom-8 left-8 flex items-center gap-4 bg-black/40 backdrop-blur-md p-4 rounded-2xl border border-white/10">
                    <div className="w-10 h-10 rounded-full bg-neon-cyan/20 flex items-center justify-center">
                       <User className="text-neon-cyan" size={20} />
                    </div>
                    <div>
                       <p className="text-xs font-bold text-white">Teacher Rahim</p>
                       <p className="text-[10px] text-gray-400">Broadcasting to 42 Students</p>
                    </div>
                 </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-10 right-10 z-[100] bg-neon-green text-black px-8 py-4 rounded-2xl font-black shadow-[0_0_30px_rgba(0,255,128,0.4)] flex items-center gap-3"
          >
            <CheckCircle size={20} /> {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Edit/Schedule Modal */}
      <AnimatePresence>
        {(showScheduleModal || selectedSession) && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl p-6"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              className="glass-card max-w-lg w-full p-8 border border-white/10 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-neon-cyan"></div>
              <h2 className="text-2xl font-black text-white mb-6 uppercase">
                {selectedSession ? "Edit Session" : "Schedule New Session"}
              </h2>
              <div className="space-y-4 mb-8">
                 <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Session Title</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Advanced Robotics" 
                      defaultValue={selectedSession?.title || ""}
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-3 text-white focus:border-neon-cyan/50 outline-none" 
                    />
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                       <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Date</label>
                       <input 
                         type="date" 
                         defaultValue={selectedSession?.date || ""}
                         className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-3 text-white focus:border-neon-cyan/50 outline-none" 
                       />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Time</label>
                       <input 
                         type="time" 
                         defaultValue={selectedSession?.time || ""}
                         className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-3 text-white focus:border-neon-cyan/50 outline-none" 
                       />
                    </div>
                 </div>
              </div>
              <div className="flex gap-4">
                <button onClick={() => { setShowScheduleModal(false); setSelectedSession(null); }} className="flex-1 py-4 bg-white/5 rounded-2xl font-bold text-gray-400">Cancel</button>
                <button 
                  onClick={() => { 
                    setShowScheduleModal(false); 
                    setSelectedSession(null);
                    setToast(selectedSession ? "Session updated successfully!" : "New session scheduled successfully!"); 
                    setTimeout(() => setToast(null), 3000); 
                  }} 
                  className="flex-1 btn-neon py-4 rounded-2xl font-black text-xs uppercase"
                >
                  Confirm
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-neon-cyan/10 rounded-lg text-neon-cyan">
              <Video size={24} />
            </div>
            <h1 className="text-3xl font-black text-white tracking-tighter uppercase">Live Session HQ</h1>
          </div>
          <p className="text-gray-400 font-medium">Broadcast control and real-time session scheduling.</p>
        </div>
        <button 
          onClick={() => setShowScheduleModal(true)}
          className="btn-neon flex items-center gap-2 px-8 py-3 font-bold shadow-[0_0_20px_rgba(0,255,255,0.2)]"
        >
          <Plus size={20} /> Schedule Session
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Main Sessions List */}
        <div className="lg:col-span-8 space-y-6">
          <h2 className="text-sm font-black text-gray-500 uppercase tracking-widest flex items-center gap-2">
            <Calendar size={14} /> Upcoming Calendar
          </h2>
          
          <div className="space-y-4">
            {sessions.map((session) => (
              <motion.div 
                key={session.id}
                whileHover={{ x: 10 }}
                className="glass-card p-6 border border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 hover:border-neon-cyan/30 transition-all group"
              >
                <div className="flex items-center gap-6 w-full md:w-auto">
                   <div className="w-16 h-16 rounded-2xl bg-white/5 flex flex-col items-center justify-center border border-white/10 group-hover:bg-neon-cyan/10 transition-colors">
                      <span className="text-[10px] font-black text-gray-500 uppercase">May</span>
                      <span className="text-xl font-black text-white">{session.date.split('-')[2]}</span>
                   </div>
                   <div>
                      <div className="flex items-center gap-2 mb-1">
                         <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full ${
                           session.status === 'Scheduled' ? 'bg-neon-cyan/10 text-neon-cyan' : 'bg-gray-800 text-gray-400'
                         }`}>
                           {session.status}
                         </span>
                         <span className="text-xs text-gray-600 font-bold flex items-center gap-1">
                           <Clock size={12} /> {session.time}
                         </span>
                      </div>
                      <h3 className="text-lg font-bold text-white group-hover:text-neon-cyan transition-colors">{session.title}</h3>
                      <p className="text-xs text-gray-500 font-medium flex items-center gap-1">
                        <User size={12} /> {session.instructor}
                      </p>
                   </div>
                </div>

                <div className="flex items-center gap-4 w-full md:w-auto justify-end">
                   <div className="text-right hidden sm:block">
                      <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Attendees</p>
                      <p className="text-sm font-bold text-white">{session.attendees} Registered</p>
                   </div>
                   <button 
                     onClick={() => setSelectedSession(session)}
                     className="p-3 bg-white/5 hover:bg-white/10 rounded-xl text-gray-400 hover:text-white transition-all"
                   >
                      <Edit size={18} />
                   </button>
                   <button 
                     onClick={() => handleDelete(session.id)}
                     className="p-3 bg-red-500/5 hover:bg-red-500/10 rounded-xl text-red-500/50 hover:text-red-500 transition-all border border-transparent hover:border-red-500/20"
                   >
                      <Trash2 size={18} />
                   </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Featured Live Preview / Control */}
        <div className="lg:col-span-4 space-y-8">
           <div className="glass-card p-1 bg-gradient-to-br from-neon-cyan via-transparent to-purple-600 rounded-3xl overflow-hidden">
              <div className="glass rounded-[23px] p-6 space-y-6">
                 <div className="flex justify-between items-center">
                    <h3 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
                       <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div> Next Session
                    </h3>
                    <MoreVertical size={16} className="text-gray-500" />
                 </div>

                 <div className="p-4 bg-black/60 rounded-2xl border border-white/5 space-y-4">
                    <h4 className="text-neon-cyan font-black text-xl leading-tight">Advanced ESP32 Networking</h4>
                    <p className="text-xs text-gray-400">Instructor: Teacher Rahim</p>
                    
                    <div className="flex items-center gap-3 pt-2">
                       <div className="flex-1 bg-white/5 p-3 rounded-xl border border-white/5">
                          <p className="text-[10px] font-bold text-gray-500 uppercase mb-1">Starts in</p>
                          <p className="text-lg font-mono font-black text-white">{countdown}</p>
                       </div>
                    </div>
                 </div>

                 <div className="space-y-3">
                    <button 
                      onClick={handleBroadcast}
                      disabled={isBroadcasting}
                      className="w-full btn-neon py-4 flex items-center justify-center gap-2 font-black text-xs tracking-widest min-h-[52px]"
                    >
                       {isBroadcasting ? (
                         <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                       ) : (
                         <><Play size={16} /> BROADCAST LIVE</>
                       )}
                    </button>
                    <button className="w-full py-4 bg-white/5 hover:bg-white/10 rounded-2xl text-xs font-black text-gray-400 hover:text-white transition-all border border-white/5">
                       MANAGE WAITING ROOM
                    </button>
                 </div>
              </div>
           </div>

           <div className="glass-card p-6 border border-white/5 space-y-4">
              <h3 className="text-xs font-black text-gray-500 uppercase tracking-widest">Platform Capacity</h3>
              <div className="space-y-3">
                 <div className="flex justify-between text-xs">
                    <span className="text-gray-400">Streaming Bandwidth</span>
                    <span className="text-neon-green">98% Efficient</span>
                 </div>
                 <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-neon-green w-[98%]" />
                 </div>
              </div>
              <div className="flex items-center gap-2 text-[10px] text-gray-500 font-bold bg-white/5 p-3 rounded-xl border border-white/5">
                 <Users size={14} className="text-neon-cyan" /> 1,240 concurrent slots available
              </div>
           </div>
        </div>

      </div>

    </div>
  );
}
