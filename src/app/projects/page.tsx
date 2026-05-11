import { motion } from "framer-motion";
import { FolderGit2, Star, CircleDot } from "lucide-react";
import Link from "next/link";

export default function ProjectsPage() {
  const PROJECTS = [
    { id: "322062421191557714", title: "Smart Home Hub ESP32", author: "Student_IoT", likes: 124 },
    { id: "305566932847821378", title: "Line Follower Robot", author: "RoboMaster", likes: 89 },
    { id: "322062421191557714", title: "Weather Station Panel", author: "Teacher_Rahim", likes: 302 },
    { id: "305566932847821378", title: "Led Cube 8x8x8", author: "MatrixNeo", likes: 45 },
    { id: "322062421191557714", title: "Radar using Ultrasonic", author: "SensorGuy", likes: 210 },
    { id: "305566932847821378", title: "RFID Door Lock", author: "Security101", likes: 177 }
  ];

  return (
    <div className="flex-1 p-6 lg:p-12 w-full max-w-7xl mx-auto">
      <div className="text-center mb-12 mt-10">
        <div className="w-20 h-20 mx-auto rounded-full bg-purple-500/10 flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(139,92,246,0.3)]">
          <FolderGit2 size={40} className="text-purple-400" />
        </div>
        <h1 className="text-4xl font-bold text-white mb-4">Project Showcase</h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Explore real-world projects built by Arduino Academiya students and teachers. Clone, run, and learn from them in the simulator.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS.map((proj, idx) => (
          <Link href={`/simulator?project=${proj.id}`} key={idx}>
            <div className="glass-card p-6 flex flex-col h-full relative overflow-hidden group border border-white/5 hover:border-neon-cyan/50 transition-all">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors">{proj.title}</h3>
                <div className="flex items-center gap-1 text-yellow-400 text-sm">
                  <Star size={14} fill="currentColor" /> {proj.likes}
                </div>
              </div>
              <p className="text-sm text-gray-500 mb-6">Built by <span className="text-neon-cyan">{proj.author}</span></p>
              
              <div className="mt-auto flex items-center justify-between">
                <div className="flex gap-2">
                  <span className="text-[10px] px-2 py-1 rounded bg-white/5 border border-white/10 text-gray-300">C++</span>
                  <span className="text-[10px] px-2 py-1 rounded bg-white/5 border border-white/10 text-gray-300">Wokwi</span>
                </div>
                <div className="text-neon-green flex items-center gap-1 text-sm font-semibold group-hover:glow-green transition-all">
                  <CircleDot size={14} /> Open
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
