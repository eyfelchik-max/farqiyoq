"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Users, 
  UserPlus, 
  Search, 
  MoreVertical, 
  Shield, 
  Trash2, 
  Edit, 
  Filter, 
  Mail, 
  Calendar,
  ChevronDown,
  UserCheck,
  UserMinus,
  MailQuestion
} from "lucide-react";

const USERS = [
  { id: 1, name: "Ali Valiyev", email: "ali@gmail.com", role: "Student", joined: "2026-04-12", status: "Active" },
  { id: 2, name: "Professor Rahim", email: "rahim@arduino.uz", role: "Teacher", joined: "2026-01-05", status: "Active" },
  { id: 3, name: "Sarah Connor", email: "sarah@sky.net", role: "Student", joined: "2026-05-01", status: "Inactive" },
  { id: 4, name: "John Doe", email: "john@example.com", role: "Student", joined: "2026-03-20", status: "Active" },
  { id: 5, name: "Maria Garcia", email: "maria@edu.it", role: "Teacher", joined: "2026-02-15", status: "Pending" },
];

export default function UserManagementPage() {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All Roles");
  const [users, setUsers] = useState(USERS);

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(search.toLowerCase()) || 
                         user.email.toLowerCase().includes(search.toLowerCase());
    const matchesRole = roleFilter === "All Roles" || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const deleteUser = (id: number) => {
    if (confirm("Are you sure you want to remove this user? This action cannot be undone.")) {
      setUsers(users.filter(u => u.id !== id));
    }
  };

  return (
    <div className="flex-1 p-6 lg:p-12 max-w-7xl mx-auto w-full space-y-8">
      
      {/* Header Area */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-neon-cyan/10 rounded-lg">
              <Users className="text-neon-cyan" size={24} />
            </div>
            <h1 className="text-3xl font-black text-white tracking-tighter">User Management</h1>
          </div>
          <p className="text-gray-400 font-medium">Manage student and teacher accounts across the platform.</p>
        </div>
        <div className="flex gap-4">
           <button className="glass px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 border border-white/10 hover:border-white/20 transition-all">
             <MailQuestion size={18} className="text-gray-400" /> Bulk Invitation
           </button>
           <button className="btn-neon flex items-center gap-2 px-8 py-2.5 font-bold shadow-[0_0_20px_rgba(0,255,255,0.2)]">
             <UserPlus size={20} /> Add New User
           </button>
        </div>
      </div>

      {/* Control Bar */}
      <div className="glass-card p-4 border border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 bg-white/2">
         <div className="relative w-full md:w-96 group">
           <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-neon-cyan transition-colors" size={18} />
           <input 
             type="text" 
             placeholder="Search by name, email or ID..." 
             className="w-full bg-black/40 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-sm text-white focus:outline-none focus:border-neon-cyan/50 focus:ring-1 focus:ring-neon-cyan/20 transition-all placeholder:text-gray-600"
             value={search}
             onChange={(e) => setSearch(e.target.value)}
           />
         </div>
         <div className="flex gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:flex-none">
              <select 
                className="w-full appearance-none bg-black/40 border border-white/10 rounded-xl px-5 py-3 text-sm text-gray-400 focus:outline-none focus:border-neon-cyan/50 cursor-pointer pr-10"
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
              >
                <option>All Roles</option>
                <option>Student</option>
                <option>Teacher</option>
              </select>
              <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 pointer-events-none" />
            </div>
            <button className="p-3 bg-white/5 border border-white/10 rounded-xl text-gray-500 hover:text-white transition-colors">
              <Filter size={20} />
            </button>
         </div>
      </div>

      {/* Users Table */}
      <div className="glass-card overflow-hidden border border-white/5 relative">
        <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-neon-cyan/50 to-transparent"></div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] uppercase tracking-[0.2em] text-gray-500 bg-white/5 border-b border-white/5">
                <th className="px-8 py-5 font-bold">User Information</th>
                <th className="px-8 py-5 font-bold">Role / Permission</th>
                <th className="px-8 py-5 font-bold">Joined On</th>
                <th className="px-8 py-5 font-bold">Status</th>
                <th className="px-8 py-5 font-bold text-right">Management</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              <AnimatePresence mode="popLayout">
                {filteredUsers.map((user, idx) => (
                  <motion.tr 
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: idx * 0.05 }}
                    key={user.id} 
                    className="border-b border-white/5 hover:bg-white/5 transition-all group/row"
                  >
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="relative">
                          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-neon-cyan/20 to-purple-600/20 flex items-center justify-center font-black text-neon-cyan border border-white/5 group-hover/row:scale-105 transition-transform">
                            {user.name.charAt(0)}
                          </div>
                          {user.status === 'Active' && (
                            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-neon-green border-2 border-black rounded-full shadow-[0_0_8px_rgba(34,197,94,0.5)]"></div>
                          )}
                        </div>
                        <div>
                          <p className="font-bold text-white text-base group-hover/row:text-neon-cyan transition-colors">{user.name}</p>
                          <div className="flex items-center gap-1.5 text-gray-500 text-xs">
                            <Mail size={12} /> {user.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2">
                        <div className={`p-1.5 rounded-lg ${user.role === 'Teacher' ? 'bg-purple-500/10 text-purple-400' : 'bg-neon-cyan/10 text-neon-cyan'}`}>
                          <Shield size={14} />
                        </div>
                        <span className="font-bold text-xs uppercase tracking-wider text-gray-300">
                          {user.role}
                        </span>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-gray-500">
                      <div className="flex items-center gap-2 font-mono text-xs">
                        <Calendar size={14} className="text-gray-700" />
                        {user.joined}
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${
                        user.status === 'Active' ? 'bg-neon-green/10 text-neon-green border border-neon-green/20' : 
                        user.status === 'Inactive' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 
                        'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20'
                      }`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center justify-end gap-2">
                        <button className="p-2.5 bg-white/5 border border-white/5 hover:border-neon-cyan/30 rounded-xl text-gray-500 hover:text-white transition-all">
                          <Edit size={16} />
                        </button>
                        <button 
                          onClick={() => deleteUser(user.id)}
                          className="p-2.5 bg-white/5 border border-white/5 hover:border-red-500/30 rounded-xl text-gray-500 hover:text-red-400 transition-all"
                        >
                          <Trash2 size={16} />
                        </button>
                        <button className="p-2.5 bg-white/5 border border-white/5 rounded-xl text-gray-500 hover:text-white transition-all">
                          <MoreVertical size={16} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
        
        {/* Pagination Mock */}
        <div className="p-6 bg-white/2 border-t border-white/5 flex justify-between items-center">
          <p className="text-xs text-gray-500">Showing <span className="text-white font-bold">{filteredUsers.length}</span> of <span className="text-white font-bold">{users.length}</span> users</p>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-xs font-bold text-gray-400 hover:text-white transition-colors cursor-not-allowed" disabled>Previous</button>
            <button className="px-4 py-2 bg-neon-cyan/10 border border-neon-cyan/20 rounded-lg text-xs font-bold text-neon-cyan hover:bg-neon-cyan/20 transition-colors">Next</button>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         {[
           { label: "Approved Students", value: "1,840", icon: UserCheck, color: "text-neon-green" },
           { label: "Pending Approvals", value: "12", icon: UserPlus, color: "text-yellow-400" },
           { label: "Banned Users", value: "3", icon: UserMinus, color: "text-red-400" },
         ].map((card, i) => (
           <div key={i} className="glass-card p-6 border border-white/5 flex items-center gap-6">
             <div className={`p-4 rounded-2xl bg-white/5 ${card.color}`}>
               <card.icon size={24} />
             </div>
             <div>
               <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">{card.label}</p>
               <p className="text-2xl font-black text-white">{card.value}</p>
             </div>
           </div>
         ))}
      </div>

    </div>
  );
}
