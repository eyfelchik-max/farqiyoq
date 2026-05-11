"use client";

import { motion } from "framer-motion";
import { Award, Download, Share2, CheckCircle2 } from "lucide-react";

const CERTIFICATES = [
  { id: 1, title: "Arduino Fundamentals", date: "April 12, 2026", grade: "A+", instructor: "Professor Rahim" },
];

export default function CertificatesPage() {
  return (
    <div className="flex-1 p-6 lg:p-12 max-w-7xl mx-auto w-full">
      
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <Award className="text-neon-cyan" /> My Certificates
        </h1>
        <p className="text-gray-400">View and download your earned achievements.</p>
      </div>

      {CERTIFICATES.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CERTIFICATES.map((cert) => (
            <div key={cert.id} className="glass-card p-8 border border-white/5 relative overflow-hidden group">
               {/* Certificate Mockup Visual */}
               <div className="aspect-[1.414/1] bg-black/40 rounded-xl border border-white/10 mb-6 flex flex-col items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
                  <Award size={80} className="text-neon-cyan/20 mb-4" />
                  <h3 className="text-xl font-serif text-white/40 uppercase tracking-widest italic">Certificate of Completion</h3>
                  <div className="mt-8 text-center">
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Presented to</p>
                    <p className="text-lg font-bold text-white font-serif">THE STUDENT</p>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end opacity-20">
                     <div className="h-0.5 w-16 bg-white"></div>
                     <div className="h-0.5 w-16 bg-white"></div>
                  </div>
               </div>

               <div className="flex justify-between items-end">
                 <div>
                   <h3 className="text-xl font-bold text-white mb-1">{cert.title}</h3>
                   <p className="text-sm text-gray-400">Issued on {cert.date}</p>
                   <p className="text-xs text-neon-green mt-2 flex items-center gap-1 font-bold">
                     <CheckCircle2 size={12} /> Verified by Arduino Academiya
                   </p>
                 </div>
                 <div className="flex gap-2">
                    <button className="glass p-2 rounded-lg text-gray-400 hover:text-white transition-colors">
                      <Share2 size={20} />
                    </button>
                    <button className="btn-neon p-2 rounded-lg text-sm flex items-center gap-2">
                      <Download size={20} /> Download PDF
                    </button>
                 </div>
               </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-card p-12 text-center border border-white/5">
           <Award size={64} className="text-gray-600 mx-auto mb-6 opacity-20" />
           <h3 className="text-xl font-bold text-gray-400">No certificates yet</h3>
           <p className="text-gray-500 mt-2">Complete a course and pass the final exam to earn your first certificate.</p>
        </div>
      )}

    </div>
  );
}
