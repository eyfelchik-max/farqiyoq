"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileUp, Clock, CheckCircle, AlertTriangle, ChevronRight, FileText } from "lucide-react";

const HOMEWORKS = [
  { id: 1, title: "Arduino Blink Challenge", deadline: "May 10, 2026", status: "pending", score: null },
  { id: 2, title: "Sensor Data Collection", deadline: "May 05, 2026", status: "submitted", score: "95/100" },
  { id: 3, title: "LED Matrix Animation", deadline: "April 28, 2026", status: "graded", score: "100/100" },
];

export default function HomeworkPage() {
  const [submittedId, setSubmittedId] = useState<number | null>(null);

  const handleSubmit = (id: number) => {
    setSubmittedId(id);
    setTimeout(() => setSubmittedId(null), 3000);
  };

  return (
    <div className="flex-1 p-6 lg:p-12 max-w-5xl mx-auto w-full relative">
      
      {/* Success Notification */}
      <AnimatePresence>
        {submittedId && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          >
            <div className="glass-card p-10 border border-neon-green/30 text-center max-w-sm">
               <div className="w-20 h-20 rounded-full bg-neon-green/20 flex items-center justify-center mx-auto mb-6 glow-green">
                 <CheckCircle size={40} className="text-neon-green" />
               </div>
               <h2 className="text-2xl font-bold text-white mb-2">Success!</h2>
               <p className="text-gray-400">Your homework has been submitted for grading.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <FileText className="text-neon-green" /> Assignments & Homework
        </h1>
        <p className="text-gray-400">Track your tasks and submit your solutions.</p>
      </div>

      <div className="space-y-6">
        {HOMEWORKS.map((hw) => (
          <div key={hw.id} className="glass-card p-6 border border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 group hover:border-white/10 transition-colors">
            <div className="flex items-center gap-6 flex-1">
              <div className={`p-4 rounded-xl ${hw.status === 'pending' ? 'bg-yellow-500/10 text-yellow-500' : hw.status === 'submitted' ? 'bg-neon-cyan/10 text-neon-cyan' : 'bg-neon-green/10 text-neon-green'}`}>
                {hw.status === 'pending' ? <Clock size={24} /> : <CheckCircle size={24} />}
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-1">{hw.title}</h3>
                <div className="flex items-center gap-4 text-xs font-mono">
                   <span className="text-gray-500 uppercase">Deadline: {hw.deadline}</span>
                   {hw.score && <span className="text-neon-green font-bold">Grade: {hw.score}</span>}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 w-full md:w-auto">
               {hw.status === 'pending' ? (
                 <button 
                  onClick={() => handleSubmit(hw.id)}
                  className="btn-neon flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-2 bg-yellow-500/20 border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black"
                 >
                   <FileUp size={18} /> Submit Now
                 </button>
               ) : (
                 <button className="glass flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-2 text-sm text-gray-400 hover:text-white transition-colors">
                   View Submission <ChevronRight size={16} />
                 </button>
               )}
            </div>
          </div>
        ))}
      </div>

      {/* Submission Modal Mockup */}
      <div className="mt-16 glass-card p-8 border border-white/5 border-dashed bg-black/40 text-center">
         <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-6">
            <AlertTriangle className="text-gray-500" />
         </div>
         <h3 className="text-lg font-bold text-white mb-2">Need Help?</h3>
         <p className="text-sm text-gray-500 max-w-md mx-auto mb-6">
           If you encounter any issues with the simulator or code submission, please reach out to your instructor via chat.
         </p>
         <button className="text-neon-cyan text-sm font-bold hover:underline">Contact Support</button>
      </div>

    </div>
  );
}
