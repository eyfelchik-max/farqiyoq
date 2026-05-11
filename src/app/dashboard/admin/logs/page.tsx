"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Shield, 
  AlertCircle, 
  CheckCircle, 
  Info, 
  Filter, 
  Download, 
  Search, 
  Clock, 
  Activity, 
  ChevronRight,
  Terminal,
  Server,
  Zap,
  Database
} from "lucide-react";

const LOGS = [
  { id: 1, type: "error", message: "Database connection timeout (Retry 3)", user: "System", time: "2 mins ago", origin: "DB-Server-01", code: "ERR_DB_TIMEOUT" },
  { id: 2, type: "success", message: "Teacher account approved: Professor Rahim", user: "Admin_01", time: "15 mins ago", origin: "Auth-Module", code: "AUTH_APPROVED" },
  { id: 3, type: "info", message: "New course published: Advanced IOT", user: "Teacher_Rahim", time: "1 hour ago", origin: "CMS-API", code: "COURSE_PUB" },
  { id: 4, type: "warning", message: "High CPU usage detected on Node_04", user: "Monitor", time: "3 hours ago", origin: "K8s-Cluster", code: "SYS_LOAD_HIGH" },
  { id: 5, type: "success", message: "Weekly backup completed (12.4GB)", user: "System", time: "Today, 04:00 AM", origin: "Storage-Service", code: "BKUP_OK" },
  { id: 6, type: "error", message: "SMTP Server rejected handshake", user: "Mailer", time: "Today, 02:15 AM", origin: "Notify-Worker", code: "MAIL_SEND_FAIL" },
];

export default function PlatformLogsPage() {
  const router = useRouter();
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [logs, setLogs] = useState(LOGS);
  const [selectedLog, setSelectedLog] = useState<any>(null);
  const [isExecuting, setIsExecuting] = useState(false);

  const filteredLogs = logs.filter(log => {
    const matchesFilter = filter === "all" || 
                         (filter === "errors" && log.type === "error") || 
                         (filter === "security" && log.type === "warning");
    const matchesSearch = log.message.toLowerCase().includes(search.toLowerCase()) || 
                         log.code.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const newLogs = [
        { id: Date.now(), type: "success", message: "User session authenticated: Student_42", user: "Auth", time: "Hozirgina", origin: "OAuth-Srv", code: "AUTH_OK" },
        { id: Date.now() + 1, type: "info", message: "Code simulation started: Arduino Uno", user: "Simulator", time: "Hozirgina", origin: "Wokwi-Bridge", code: "SIM_START" },
        { id: Date.now() + 2, type: "error", message: "Packet drop detected in eth0", user: "Network", time: "Hozirgina", origin: "Gateway-01", code: "NET_PACKET_DROP" },
      ];
      
      const randomLog = newLogs[Math.floor(Math.random() * newLogs.length)];
      setLogs(prev => [randomLog, ...prev.slice(0, 14)]); // Keep last 15 logs
    }, 12000);

    return () => clearInterval(interval);
  }, []);

  const handleReExecute = () => {
    if (!selectedLog) return;
    setIsExecuting(true);
    
    // Simulate task re-execution
    setTimeout(() => {
      setLogs(prev => prev.map(log => 
        log.id === selectedLog.id 
          ? { 
              ...log, 
              type: 'success', 
              message: `System Resolved: ${log.message.replace(/\(.*\)/, "").trim()}`, 
              code: 'SYS_RESOLVED',
              time: 'Hozirgina'
            } 
          : log
      ));
      setIsExecuting(false);
      setSelectedLog(null);
    }, 1500);
  };

  return (
    <div className="flex-1 p-6 lg:p-12 max-w-7xl mx-auto w-full space-y-10 relative">
      
      {/* Details Modal */}
      <AnimatePresence>
        {selectedLog && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl p-6"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              className="glass-card max-w-2xl w-full p-8 border border-white/10 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-cyan to-purple-600"></div>
              
              <div className="flex justify-between items-start mb-8">
                <div className="flex items-center gap-5">
                  <div className={`p-4 rounded-2xl ${
                    selectedLog.type === 'error' ? 'bg-red-500/10 text-red-400' : 
                    selectedLog.type === 'success' ? 'bg-neon-green/10 text-neon-green' : 
                    'bg-neon-cyan/10 text-neon-cyan'
                  }`}>
                    <Terminal size={28} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-white tracking-tight">Event Analysis</h2>
                    <div className="flex items-center gap-2 text-xs font-mono text-gray-500 uppercase tracking-widest mt-1">
                      <Clock size={12} /> {selectedLog.time}
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedLog(null)} 
                  className="p-2 hover:bg-white/10 rounded-xl text-gray-500 hover:text-white transition-all"
                >
                  <Zap size={20} className="rotate-45" />
                </button>
              </div>

              <div className="space-y-8">
                 <div className="bg-white/2 p-5 rounded-2xl border border-white/5">
                   <label className="block text-[10px] text-gray-600 uppercase font-bold tracking-[0.2em] mb-3">Diagnostic Message</label>
                   <p className="text-xl text-white font-bold leading-tight">{selectedLog.message}</p>
                 </div>

                 <div className="grid grid-cols-2 gap-8">
                   <div>
                     <label className="block text-[10px] text-gray-600 uppercase font-bold tracking-[0.2em] mb-2">Actor / Module</label>
                     <div className="flex items-center gap-2 text-neon-cyan font-black italic">
                       <Activity size={14} /> {selectedLog.user}
                     </div>
                   </div>
                   <div>
                     <label className="block text-[10px] text-gray-600 uppercase font-bold tracking-[0.2em] mb-2">Severity Code</label>
                     <p className={`font-black font-mono tracking-tighter ${selectedLog.type === 'error' ? 'text-red-500' : 'text-neon-green'}`}>
                       {selectedLog.code}
                     </p>
                   </div>
                 </div>

                 <div className="bg-black/60 rounded-2xl p-6 border border-white/10 relative group">
                    <div className="absolute top-4 right-4 text-[10px] text-gray-700 font-mono">JSON_FEED</div>
                    <label className="block text-[10px] text-gray-600 uppercase font-bold tracking-[0.2em] mb-4">Raw System Metadata</label>
                    <pre className="text-xs text-gray-400 font-mono overflow-auto max-h-40 leading-relaxed scrollbar-hide">
{`{
  "request_id": "REQ_${Math.random().toString(36).substr(2, 9).toUpperCase()}",
  "origin_service": "${selectedLog.origin}",
  "timestamp": "${new Date().toISOString()}",
  "environment": "production-v4",
  "node_id": "worker-eu-west-01",
  "execution_time": "42ms"
}`}
                    </pre>
                 </div>
              </div>

              <div className="flex gap-4 mt-10">
                <button 
                  onClick={() => setSelectedLog(null)} 
                  disabled={isExecuting}
                  className="flex-1 bg-white/5 hover:bg-white/10 py-4 rounded-2xl text-sm font-black text-white transition-all border border-white/5 disabled:opacity-50"
                >
                  DISMISS
                </button>
                {selectedLog.origin === 'Wokwi-Bridge' || selectedLog.code.includes('SIM') ? (
                  <button 
                    onClick={() => router.push('/simulator')}
                    className="flex-1 btn-neon py-4 rounded-2xl text-sm font-black transition-all shadow-lg flex items-center justify-center gap-2"
                  >
                    <Zap size={16} /> VIEW SIMULATOR
                  </button>
                ) : (
                  <button 
                    onClick={handleReExecute}
                    disabled={isExecuting}
                    className="flex-1 btn-neon py-4 rounded-2xl text-sm font-black transition-all shadow-lg min-w-[160px] disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {isExecuting ? (
                      <>
                        <Activity size={16} className="animate-spin" /> EXECUTING...
                      </>
                    ) : "RE-EXECUTE TASK"}
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-neon-cyan/10 rounded-lg">
              <Shield className="text-neon-cyan" size={24} />
            </div>
            <h1 className="text-3xl font-black text-white tracking-tighter">System Intelligence Logs</h1>
          </div>
          <p className="text-gray-400 font-medium">Real-time monitoring of platform health and security events.</p>
        </div>
        <div className="flex gap-4">
          <button className="glass flex items-center gap-2 px-6 py-3 border border-white/10 hover:border-white/20 transition-all text-white font-bold text-sm">
            <Download size={18} /> Download Archive
          </button>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex p-1.5 bg-white/5 rounded-2xl border border-white/5 backdrop-blur-sm w-full md:w-auto">
           {[
             { id: 'all', label: 'All Activity', icon: Activity },
             { id: 'errors', label: 'System Errors', icon: AlertCircle },
             { id: 'security', label: 'Security Threats', icon: Shield },
           ].map((t) => (
             <button 
               key={t.id}
               onClick={() => setFilter(t.id)}
               className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-black transition-all ${
                 filter === t.id ? 'bg-neon-cyan text-black shadow-[0_0_20px_rgba(0,255,255,0.3)]' : 'text-gray-500 hover:text-white'
               }`}
             >
               <t.icon size={14} />
               {t.label}
             </button>
           ))}
        </div>
        <div className="relative w-full md:w-80 group">
           <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-neon-cyan transition-colors" size={18} />
           <input 
             type="text" 
             placeholder="Search log markers..." 
             className="w-full bg-black/40 border border-white/10 rounded-2xl pl-12 pr-4 py-3 text-sm text-white focus:outline-none focus:border-neon-cyan/40 transition-all placeholder:text-gray-700"
             value={search}
             onChange={(e) => setSearch(e.target.value)}
           />
        </div>
      </div>

      {/* Logs Feed */}
      <div className="glass-card border border-white/5 overflow-hidden relative">
        <div className="absolute top-0 right-0 p-4 flex gap-2">
           <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse shadow-[0_0_10px_rgba(34,197,94,1)]"></div>
           <span className="text-[10px] font-black text-neon-green uppercase tracking-widest">Live Stream</span>
        </div>
        
        <div className="divide-y divide-white/5">
          <AnimatePresence mode="popLayout">
            {filteredLogs.map((log, idx) => (
              <motion.div 
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ delay: idx * 0.05 }}
                key={log.id} 
                className="p-8 flex items-center gap-8 hover:bg-white/[0.02] transition-all group relative overflow-hidden"
              >
                <div className={`p-4 rounded-2xl relative z-10 ${
                  log.type === 'error' ? 'bg-red-500/10 text-red-500 shadow-[0_0_15px_rgba(239,68,68,0.1)]' : 
                  log.type === 'warning' ? 'bg-yellow-500/10 text-yellow-500' : 
                  log.type === 'success' ? 'bg-neon-green/10 text-neon-green' : 
                  'bg-neon-cyan/10 text-neon-cyan'
                }`}>
                   {log.type === 'error' ? <Server size={22} /> : log.type === 'success' ? <CheckCircle size={22} /> : <Info size={22} />}
                </div>
                
                <div className="flex-1 min-w-0 relative z-10">
                  <div className="flex items-center gap-3 mb-2">
                    <p className="text-white font-black text-lg tracking-tight group-hover:text-neon-cyan transition-colors truncate">{log.message}</p>
                    <span className="px-2 py-0.5 rounded bg-white/5 text-[9px] font-mono text-gray-600 border border-white/5">{log.code}</span>
                  </div>
                  <div className="flex items-center gap-5 text-[10px] font-bold uppercase tracking-widest">
                    <span className="text-neon-cyan/60">{log.user}</span>
                    <span className="text-gray-800">/</span>
                    <span className="text-gray-600">{log.origin}</span>
                    <span className="text-gray-800">/</span>
                    <span className="text-gray-600 flex items-center gap-1"><Clock size={10} /> {log.time}</span>
                  </div>
                </div>

                <button 
                  onClick={() => setSelectedLog(log)}
                  className="relative z-10 flex items-center gap-2 text-[10px] font-black text-gray-600 hover:text-white bg-white/5 hover:bg-white/10 px-5 py-3 rounded-xl transition-all border border-white/5 group-hover:border-white/20 active:scale-95"
                >
                  DECRYPT <ChevronRight size={14} />
                </button>
                
                {/* Decorative background element */}
                <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 text-[120px] font-black text-white/[0.02] pointer-events-none select-none tracking-tighter italic">
                  {log.code.split('_')[0]}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Footer Info */}
      <div className="flex justify-center">
         <div className="glass-card px-8 py-3 border border-white/10 rounded-full flex items-center gap-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">
            <div className="flex items-center gap-2">
               <div className="w-1.5 h-1.5 rounded-full bg-neon-cyan shadow-[0_0_10px_rgba(0,255,255,1)]"></div>
               Service: Operational
            </div>
            <div className="w-[1px] h-3 bg-white/10"></div>
            <div>Retention: 30 Days</div>
            <div className="w-[1px] h-3 bg-white/10"></div>
            <div className="flex items-center gap-2">
               <Database size={12} className="text-purple-400" />
               Index: #83.4k
            </div>
         </div>
      </div>

    </div>
  );
}
