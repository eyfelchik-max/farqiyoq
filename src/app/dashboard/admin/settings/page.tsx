"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Settings, 
  Bell, 
  Lock, 
  Eye, 
  Globe, 
  Shield, 
  Save, 
  Trash2, 
  Database, 
  Cloud,
  Monitor,
  Smartphone,
  Mail,
  User,
  Activity,
  AlertCircle
} from "lucide-react";

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState("general");

  const TABS = [
    { id: "general", label: "General", icon: Settings },
    { id: "security", label: "Security", icon: Lock },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "system", label: "System Health", icon: Activity },
  ];

  return (
    <div className="flex-1 p-6 lg:p-12 max-w-7xl mx-auto w-full space-y-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-neon-cyan/10 rounded-lg">
              <Settings className="text-neon-cyan" size={24} />
            </div>
            <h1 className="text-3xl font-black text-white tracking-tighter">Platform Control Center</h1>
          </div>
          <p className="text-gray-400 font-medium">Global configuration and system-wide security settings.</p>
        </div>
        <button className="btn-neon flex items-center gap-2 px-8 py-3 font-bold shadow-[0_0_20px_rgba(0,255,255,0.2)] group">
          <Save size={20} className="group-hover:rotate-12 transition-transform" /> Save Changes
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Navigation Sidebar */}
        <div className="lg:col-span-3 space-y-2">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all font-bold text-sm ${
                activeTab === tab.id 
                ? "bg-neon-cyan text-black shadow-[0_0_25px_rgba(0,255,255,0.3)]" 
                : "text-gray-500 hover:bg-white/5 hover:text-white border border-transparent hover:border-white/5"
              }`}
            >
              <tab.icon size={20} />
              {tab.label}
            </button>
          ))}
          <div className="pt-10">
             <button className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-red-500 hover:bg-red-500/10 transition-all font-bold text-sm border border-transparent hover:border-red-500/20">
               <Trash2 size={20} /> Reset Platform
             </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-9 space-y-8">
          
          {activeTab === "general" && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <div className="glass-card p-8 border border-white/5 space-y-8">
                <h3 className="text-xl font-bold text-white flex items-center gap-3">
                  <Monitor className="text-neon-cyan" size={20} /> Platform Identity
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Platform Name</label>
                    <input 
                      type="text" 
                      defaultValue="Arduino Academiya" 
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-3.5 text-white focus:border-neon-cyan/50 outline-none transition-all font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">System Language</label>
                    <select className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-3.5 text-white focus:border-neon-cyan/50 outline-none transition-all font-medium appearance-none">
                      <option>Uzbek (Lotin)</option>
                      <option>English (US)</option>
                      <option>Russian</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Public Support Email</label>
                  <div className="relative">
                    <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                    <input 
                      type="email" 
                      defaultValue="support@arduino.uz" 
                      className="w-full bg-black/40 border border-white/10 rounded-xl pl-14 pr-5 py-3.5 text-white focus:border-neon-cyan/50 outline-none transition-all font-medium"
                    />
                  </div>
                </div>
              </div>

              <div className="glass-card p-8 border border-white/5 space-y-6">
                <h3 className="text-xl font-bold text-white flex items-center gap-3">
                  <Cloud className="text-purple-400" size={20} /> Infrastructure
                </h3>
                <div className="space-y-4">
                  {[
                    { label: "Enable Public API Access", desc: "Allows 3rd party integrations to fetch course data.", active: true },
                    { label: "Maintenance Mode", desc: "Display a 'Under Maintenance' screen for all users.", active: false },
                    { label: "AI Tutor Engine", desc: "Activates the GPT-4 based coding assistant for students.", active: true },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-white/2 border border-white/5 hover:border-white/10 transition-all">
                       <div>
                         <p className="text-sm font-bold text-white">{item.label}</p>
                         <p className="text-xs text-gray-500">{item.desc}</p>
                       </div>
                       <button className={`w-12 h-6 rounded-full relative transition-all ${item.active ? 'bg-neon-cyan' : 'bg-gray-800'}`}>
                         <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${item.active ? 'right-1' : 'left-1'}`}></div>
                       </button>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "security" && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <div className="glass-card p-8 border border-white/5 space-y-8">
                <h3 className="text-xl font-bold text-white flex items-center gap-3">
                  <Shield className="text-red-400" size={20} /> Advanced Security
                </h3>
                
                <div className="space-y-6">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Admin Session Timeout</label>
                        <select className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-3.5 text-white focus:border-neon-cyan/50 outline-none appearance-none">
                          <option>30 Minutes</option>
                          <option>1 Hour</option>
                          <option>8 Hours</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Encryption Protocol</label>
                        <div className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 text-gray-400 font-mono text-sm">
                          AES-256-GCM (Hardware Accelerated)
                        </div>
                      </div>
                   </div>

                   <div className="p-6 rounded-2xl bg-red-500/5 border border-red-500/10 space-y-4">
                      <div className="flex items-center gap-3 text-red-400 font-bold">
                        <AlertCircle size={20} /> Critical Actions
                      </div>
                      <p className="text-sm text-gray-400">These actions impact all users. Verification will be required.</p>
                      <div className="flex flex-wrap gap-4">
                        <button className="px-6 py-2.5 rounded-xl bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 transition-all font-bold text-sm">
                          Revoke All Tokens
                        </button>
                        <button className="px-6 py-2.5 rounded-xl bg-white/5 text-white border border-white/10 hover:bg-white/10 transition-all font-bold text-sm">
                          Audit Trail Archive
                        </button>
                      </div>
                   </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "system" && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {[
                    { label: "Database Engine", status: "Healthy", icon: Database, color: "text-neon-cyan" },
                    { label: "Storage Node", status: "82% Capacity", icon: Cloud, color: "text-purple-400" },
                  ].map((node, i) => (
                    <div key={i} className="glass-card p-8 border border-white/5 flex items-center justify-between">
                       <div className="flex items-center gap-4">
                         <div className={`p-4 rounded-2xl bg-white/5 ${node.color}`}>
                           <node.icon size={24} />
                         </div>
                         <div>
                            <p className="text-sm font-bold text-white">{node.label}</p>
                            <p className="text-xs text-neon-green font-mono">{node.status}</p>
                         </div>
                       </div>
                       <div className="w-12 h-1 bg-white/10 rounded-full overflow-hidden">
                          <div className="w-2/3 h-full bg-neon-cyan"></div>
                       </div>
                    </div>
                  ))}
               </div>
            </motion.div>
          )}

        </div>
      </div>

    </div>
  );
}


