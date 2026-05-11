"use client";

import { motion } from "framer-motion";
import { BookOpen, Award, Clock, ArrowRight, Play, Star, Trophy, Zap } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="flex-1 p-6 lg:p-12 max-w-7xl mx-auto w-full">
      
      {/* Header with XP Progress */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">My Dashboard</h1>
          <p className="text-gray-400">Welcome back! Here is your learning progress.</p>
        </div>
        <div className="glass p-4 rounded-xl flex items-center gap-6 border border-white/5 min-w-[280px]">
          <div className="p-3 bg-yellow-500/20 rounded-lg text-yellow-400 glow-yellow">
            <Zap size={24} />
          </div>
          <div className="flex-1">
             <div className="flex justify-between text-xs font-bold mb-1">
               <span className="text-gray-400">LEVEL 4</span>
               <span className="text-white">1,240 / 2,000 XP</span>
             </div>
             <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                <div className="bg-yellow-500 h-full" style={{ width: '62%' }}></div>
             </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="glass-card p-6 flex flex-col justify-center">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-neon-cyan/20 rounded-lg text-neon-cyan">
              <BookOpen size={24} />
            </div>
            <h3 className="text-lg font-semibold text-gray-200">Enrolled Courses</h3>
          </div>
          <p className="text-4xl font-bold text-white">4</p>
        </div>
        <div className="glass-card p-6 flex flex-col justify-center">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-neon-green/20 rounded-lg text-neon-green">
              <Clock size={24} />
            </div>
            <h3 className="text-lg font-semibold text-gray-200">Hours Learned</h3>
          </div>
          <p className="text-4xl font-bold text-white">12.5</p>
        </div>
        <div className="glass-card p-6 flex flex-col justify-center">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-purple-500/20 rounded-lg text-purple-400">
              <Award size={24} />
            </div>
            <h3 className="text-lg font-semibold text-gray-200">Certificates</h3>
          </div>
          <p className="text-4xl font-bold text-white">1</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Continue Learning */}
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold text-white mb-6">Continue Learning</h2>
          <div className="glass p-6 rounded-2xl flex flex-col md:flex-row items-center gap-8 relative overflow-hidden group border border-white/10 hover:border-neon-cyan transition-colors">
            <div className="absolute top-0 right-0 w-32 h-32 bg-neon-cyan/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="w-full md:w-64 aspect-video bg-black/50 rounded-xl flex items-center justify-center border border-white/5 relative">
               <Play className="text-neon-cyan opacity-50" size={48} />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">Arduino Basic Sensors</h3>
              <p className="text-gray-400 text-sm mb-4">Lesson 4: Reading Temperature with DHT11</p>
              <div className="w-full bg-white/10 rounded-full h-2.5 mb-2">
                <div className="bg-gradient-to-r from-neon-cyan to-neon-green h-2.5 rounded-full" style={{ width: '45%' }}></div>
              </div>
              <p className="text-xs text-neon-cyan font-semibold">45% Completed</p>
            </div>
            <button className="btn-neon px-6 py-2 text-sm">Resume</button>
          </div>
        </div>

        {/* Leaderboard */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <Trophy size={24} className="text-yellow-400" /> Leaderboard
          </h2>
          <div className="glass-card p-6 border border-white/5 space-y-4">
            {[
              { name: "Asilbek R.", xp: "4,520", rank: 1, current: false },
              { name: "John Wick", xp: "3,890", rank: 2, current: false },
              { name: "Sarah J.", xp: "3,100", rank: 3, current: false },
              { name: "You (Student)", xp: "1,240", rank: 45, current: true },
            ].map((user, i) => (
              <div key={i} className={`flex items-center justify-between p-3 rounded-lg ${user.current ? 'bg-neon-cyan/10 border border-neon-cyan/30' : 'bg-white/5'}`}>
                <div className="flex items-center gap-3">
                  <span className={`text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full ${user.rank <= 3 ? 'bg-yellow-500/20 text-yellow-400' : 'text-gray-500'}`}>
                    {user.rank}
                  </span>
                  <span className={`text-sm font-medium ${user.current ? 'text-neon-cyan' : 'text-gray-300'}`}>{user.name}</span>
                </div>
                <span className="text-xs font-mono text-gray-400">{user.xp} XP</span>
              </div>
            ))}
            <button className="w-full text-center text-xs text-neon-cyan font-bold hover:underline mt-2">View Full Rankings</button>
          </div>
        </div>

      </div>
      
    </div>
  );
}

