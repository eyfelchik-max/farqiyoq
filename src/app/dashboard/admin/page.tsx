"use client";

import { motion, AnimatePresence } from "framer-motion";
import { 
  ShieldCheck, 
  UserPlus, 
  Database, 
  PieChart, 
  AlertCircle, 
  Settings, 
  TrendingUp, 
  Activity, 
  Zap, 
  Server, 
  Clock,
  MoreHorizontal,
  ChevronRight,
  ArrowUpRight
} from "lucide-react";
import { useState } from "react";
import Link from "next/link";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  const QUICK_STATS = [
    { label: "Active Sessions", value: "142", icon: Activity, color: "text-neon-cyan", trend: "+12%" },
    { label: "Server CPU", value: "24%", icon: Server, color: "text-neon-green", trend: "Stable" },
    { label: "API Requests", value: "4.2k", icon: Zap, color: "text-purple-400", trend: "+8%" },
    { label: "Uptime", value: "99.9%", icon: Clock, color: "text-blue-400", trend: "Optimal" },
  ];

  return (
    <div className="flex-1 p-6 lg:p-12 max-w-7xl mx-auto w-full space-y-12">
      
      {/* Header with Glassmorphism */}
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-neon-cyan to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
        <div className="relative glass-card p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-neon-cyan/10 rounded-lg">
                <ShieldCheck className="text-neon-cyan" size={24} />
              </div>
              <h1 className="text-3xl font-black text-white tracking-tighter">SuperAdmin Console</h1>
            </div>
            <p className="text-gray-400 font-medium">Control center for the Arduino Academiya ecosystem.</p>
          </div>
          <div className="flex gap-4">
            <Link href="/dashboard/admin/settings" className="glass px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 border border-white/10 hover:border-neon-cyan transition-all hover:scale-105 active:scale-95 text-white">
              <Settings size={18} /> System Config
            </Link>
            <Link href="/dashboard/admin/users" className="btn-neon flex items-center gap-2 px-8 py-2.5 font-bold shadow-[0_0_20px_rgba(0,255,255,0.3)] hover:shadow-[0_0_30px_rgba(0,255,255,0.5)]">
              <UserPlus size={20} /> Add Teacher
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {QUICK_STATS.map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-6 border border-white/5 hover:border-white/20 transition-all group"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl bg-white/5 ${stat.color} group-hover:scale-110 transition-transform`}>
                <stat.icon size={20} />
              </div>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/5 ${stat.trend.includes('+') ? 'text-neon-green' : 'text-gray-400'}`}>
                {stat.trend}
              </span>
            </div>
            <h3 className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">{stat.label}</h3>
            <p className="text-2xl font-black text-white font-mono">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Main Analytics Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Growth Chart */}
        <div className="lg:col-span-2 glass-card p-8 border border-white/5 relative overflow-hidden group">
           <div className="absolute top-0 right-0 p-4">
              <button className="text-gray-500 hover:text-white transition-colors">
                <MoreHorizontal size={20} />
              </button>
           </div>
           <div className="flex justify-between items-center mb-10">
             <div>
               <h2 className="text-xl font-bold text-white mb-1">Platform Traction</h2>
               <p className="text-xs text-gray-500">Student enrollment and activity over time</p>
             </div>
             <div className="flex items-center gap-2 text-neon-green text-sm bg-neon-green/10 px-3 py-1 rounded-full font-bold">
               <TrendingUp size={16} /> +24% Growth
             </div>
           </div>
           
           <div className="h-72 w-full flex items-end gap-3 px-2">
             {[40, 70, 45, 90, 65, 80, 100, 55, 85, 75, 95, 110].map((h, i) => (
               <div key={i} className="flex-1 flex flex-col items-center gap-3 group/bar">
                 <div className="relative w-full">
                    <motion.div 
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ delay: i * 0.05, duration: 0.8, ease: "easeOut" }}
                      className="w-full bg-gradient-to-t from-neon-cyan/5 via-neon-cyan/40 to-neon-cyan rounded-t-lg relative group-hover/bar:brightness-125 transition-all shadow-[0_0_15px_rgba(0,255,255,0.1)]"
                    >
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black/80 text-neon-cyan text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover/bar:opacity-100 transition-opacity border border-neon-cyan/30">
                        {h}%
                      </div>
                    </motion.div>
                 </div>
                 <span className="text-[9px] text-gray-600 font-bold group-hover/bar:text-gray-300 transition-colors">
                   {['J','F','M','A','M','J','J','A','S','O','N','D'][i]}
                 </span>
               </div>
             ))}
           </div>
        </div>

        {/* User Distribution Card */}
        <div className="glass-card p-8 border border-white/5 flex flex-col group">
           <div className="flex justify-between items-start mb-8">
             <div>
               <h2 className="text-xl font-bold text-white mb-1">User Base</h2>
               <p className="text-xs text-gray-500 font-medium">Total: 2,450 accounts</p>
             </div>
             <PieChart className="text-purple-400" size={20} />
           </div>

           <div className="flex-1 space-y-8">
             {[
               { label: "Students", count: 2100, color: "bg-neon-cyan", glow: "shadow-[0_0_10px_rgba(0,255,255,0.3)]" },
               { label: "Teachers", count: 320, color: "bg-neon-green", glow: "shadow-[0_0_10px_rgba(0,255,100,0.3)]" },
               { label: "Administrators", count: 30, color: "bg-purple-500", glow: "shadow-[0_0_10px_rgba(168,85,247,0.3)]" },
             ].map((type, i) => (
               <div key={i} className="group/item">
                 <div className="flex justify-between text-sm mb-3">
                    <span className="text-gray-400 group-hover/item:text-gray-200 transition-colors font-medium">{type.label}</span>
                    <span className="text-white font-bold">{type.count}</span>
                 </div>
                 <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden p-[1px] border border-white/5">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${(type.count / 2450) * 100}%` }}
                      transition={{ duration: 1, delay: i * 0.2 }}
                      className={`${type.color} h-full rounded-full ${type.glow}`}
                    ></motion.div>
                 </div>
               </div>
             ))}
           </div>

           <button className="mt-10 group/btn bg-white/5 border border-white/10 hover:border-neon-cyan/50 py-3 rounded-xl flex items-center justify-center gap-2 text-sm font-bold text-gray-400 hover:text-neon-cyan transition-all">
             View Full Report <ArrowUpRight size={16} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
           </button>
        </div>
      </div>

      {/* Security Logs & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Table View */}
        <div className="lg:col-span-2 glass-card border border-white/5 overflow-hidden">
          <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/5">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <AlertCircle size={18} className="text-neon-cyan" /> System Security Logs
            </h2>
            <button className="text-[10px] font-bold text-neon-cyan border border-neon-cyan/20 px-3 py-1 rounded-lg hover:bg-neon-cyan/10 transition-colors uppercase tracking-widest">
              View All Logs
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-[10px] uppercase tracking-widest text-gray-500 bg-white/5 border-b border-white/5">
                <tr>
                  <th className="px-6 py-4 font-bold">Event Type</th>
                  <th className="px-6 py-4 font-bold">Origin / User</th>
                  <th className="px-6 py-4 font-bold">Time</th>
                  <th className="px-6 py-4 font-bold">Status</th>
                </tr>
              </thead>
              <tbody className="text-gray-300">
                {[
                  { event: "Teacher Registration", user: "Rahim Admin", time: "10:45 AM", status: "Success", color: "bg-neon-green/20 text-neon-green" },
                  { event: "Failed Authentication", user: "192.168.1.45", time: "09:12 AM", status: "Blocked", color: "bg-red-500/20 text-red-400" },
                  { event: "Platform Backup", user: "System", time: "Yesterday", status: "Success", color: "bg-neon-green/20 text-neon-green" },
                  { event: "Global Cache Flush", user: "Admin01", time: "Yesterday", status: "Executed", color: "bg-neon-cyan/20 text-neon-cyan" },
                  { event: "Config Injection", user: "System Dev", time: "Yesterday", status: "Verified", color: "bg-purple-500/20 text-purple-400" },
                ].map((log, i) => (
                  <tr key={i} className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors group">
                    <td className="px-6 py-5">
                      <div className="flex flex-col">
                        <span className="font-bold text-white text-xs">{log.event}</span>
                        <span className="text-[10px] text-gray-600">Event ID: #SYS-{742 + i}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-gray-400 font-medium">{log.user}</td>
                    <td className="px-6 py-5 text-[11px] font-mono text-gray-500">{log.time}</td>
                    <td className="px-6 py-5">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${log.color}`}>
                        {log.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Resource Monitor / Quick Actions */}
        <div className="space-y-8">
           <div className="glass-card p-6 border border-white/5">
             <h3 className="text-sm font-bold text-white mb-6 uppercase tracking-wider">Quick Actions</h3>
             <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Clear Cache", icon: Zap },
                  { label: "Restart Node", icon: Server },
                  { label: "User Audit", icon: Activity },
                  { label: "DB Export", icon: Database },
                ].map((action, i) => (
                  <button key={i} className="p-4 bg-white/5 border border-white/10 rounded-2xl hover:border-neon-cyan/40 hover:bg-white/10 transition-all flex flex-col items-center gap-3 group">
                    <action.icon size={20} className="text-gray-500 group-hover:text-neon-cyan transition-colors" />
                    <span className="text-[10px] font-bold text-gray-400 group-hover:text-white">{action.label}</span>
                  </button>
                ))}
             </div>
           </div>

           <div className="glass-card p-6 border border-white/5 relative overflow-hidden group">
              <div className="absolute -right-10 -bottom-10 opacity-10 group-hover:opacity-20 group-hover:scale-125 transition-all duration-700">
                <Database size={160} className="text-neon-cyan" />
              </div>
              <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Database Status</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-500 font-medium">Storage Used</span>
                  <span className="text-white font-bold">12.4 GB / 50 GB</span>
                </div>
                <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                   <div className="bg-neon-cyan h-full shadow-[0_0_10px_rgba(0,255,255,0.5)]" style={{ width: '25%' }}></div>
                </div>
                <div className="flex gap-2 items-center text-[10px] text-neon-green font-bold bg-neon-green/5 p-2 rounded-lg border border-neon-green/10">
                   <div className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse"></div>
                   All nodes healthy and synchronized
                </div>
              </div>
           </div>
        </div>

      </div>

    </div>
  );
}
