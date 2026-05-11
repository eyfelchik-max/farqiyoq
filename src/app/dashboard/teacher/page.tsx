"use client";

import { motion } from "framer-motion";
import { Users, BookOpen, Video, MessageSquare, Plus, ArrowUpRight, CheckCircle } from "lucide-react";
import Link from "next/link";

export default function TeacherDashboard() {
  return (
    <div className="flex-1 p-6 lg:p-12 max-w-7xl mx-auto w-full">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Teacher Panel</h1>
          <p className="text-gray-400">Welcome back, Professor Rahim! Manage your courses and students.</p>
        </div>
        <Link href="/dashboard/teacher/create-course" className="btn-neon flex items-center gap-2 px-6 py-3">
          <Plus size={20} /> Create New Course
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {[
          { label: "Active Students", value: "154", icon: Users, color: "text-neon-cyan", bg: "bg-neon-cyan/10" },
          { label: "Published Courses", value: "6", icon: BookOpen, color: "text-neon-green", bg: "bg-neon-green/10" },
          { label: "Upcoming Live", value: "2", icon: Video, color: "text-purple-400", bg: "bg-purple-400/10" },
          { label: "Unread Messages", value: "12", icon: MessageSquare, color: "text-yellow-400", bg: "bg-yellow-400/10" },
        ].map((stat, i) => (
          <div key={i} className="glass-card p-6 border border-white/5">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon size={24} />
              </div>
              <span className="text-neon-green text-xs font-bold flex items-center gap-1">
                +12% <ArrowUpRight size={14} />
              </span>
            </div>
            <p className="text-sm text-gray-400 mb-1">{stat.label}</p>
            <p className="text-3xl font-bold text-white">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Recent Student Activity */}
        <div className="glass-card p-6 border border-white/5">
          <h2 className="text-xl font-bold text-white mb-6">Recent Activity</h2>
          <div className="space-y-6">
            {[
              { user: "Ali Valiyev", action: "Submitted Homework #4", time: "2 mins ago", status: "pending" },
              { user: "Sarah Connor", action: "Completed Arduino Basics", time: "1 hour ago", status: "done" },
              { user: "John Doe", action: "Posted a question in Q&A", time: "3 hours ago", status: "message" },
              { user: "Mike Tyson", action: "Enrolled in ESP32 course", time: "5 hours ago", status: "new" },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between border-b border-white/5 pb-4 last:border-0 last:pb-0">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center font-bold text-xs">
                    {item.user.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{item.user}</p>
                    <p className="text-xs text-gray-400">{item.action}</p>
                  </div>
                </div>
                <span className="text-[10px] text-gray-500">{item.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Course Performance */}
        <div className="glass-card p-6 border border-white/5">
          <h2 className="text-xl font-bold text-white mb-6">Course Performance</h2>
          <div className="space-y-6">
            {[
              { name: "Arduino Basics", progress: 85, color: "bg-neon-cyan" },
              { name: "Robotics 101", progress: 62, color: "bg-neon-green" },
              { name: "IOT with ESP32", progress: 45, color: "bg-purple-500" },
              { name: "Sensors Advanced", progress: 30, color: "bg-yellow-500" },
            ].map((course, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-300">{course.name}</span>
                  <span className="text-white font-mono">{course.progress}%</span>
                </div>
                <div className="w-full bg-white/5 rounded-full h-2 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${course.progress}%` }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className={`${course.color} h-full rounded-full`}
                  ></motion.div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
