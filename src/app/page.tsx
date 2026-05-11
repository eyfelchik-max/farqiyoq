"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Cpu, Terminal, Zap, BookOpen, Rocket, PlayCircle } from "lucide-react";

const CATEGORIES = [
  { name: "Arduino Beginner", icon: Cpu, color: "text-neon-cyan" },
  { name: "Sensors & Modules", icon: Zap, color: "text-neon-green" },
  { name: "Robotics", icon: Rocket, color: "text-purple-400" },
  { name: "ESP32 / IoT", icon: Terminal, color: "text-neon-cyan" },
  { name: "Smart Home", icon: BookOpen, color: "text-neon-green" },
  { name: "Programming Basics", icon: PlayCircle, color: "text-purple-400" },
];

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center p-6 lg:p-24 overflow-hidden">
      
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-4xl mt-12 bg-transparent flex flex-col items-center"
      >
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-48 h-48 mb-6 relative group"
        >
          <div className="absolute inset-0 bg-neon-cyan/20 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <img src="/logo.png" alt="Arduino Academiya Logo" className="w-full h-full object-contain relative z-10 drop-shadow-[0_0_20px_rgba(0,255,255,0.3)]" />
        </motion.div>
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
          Master the Future with <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-neon to-secondary-neon glow-text-primary">
            Arduino Academiya
          </span>
        </h1>
        <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
          The ultimate platform for learning Robotics, IoT, and embedded programming. Learn with interactive simulators and real-time guidance.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <Link href="/courses" className="btn-neon text-lg px-8 py-3 text-center">Explore Courses</Link>
          <Link href="/simulator" className="glass flex items-center justify-center gap-2 px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors text-white">
            <Terminal className="text-neon-cyan" size={20} />
            Try Wokwi Simulator
          </Link>
        </div>
      </motion.section>

      {/* Categories Grid */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="w-full max-w-6xl mt-32"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Discover Your Path</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-neon to-secondary-neon mx-auto rounded-full glow-cyan"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {CATEGORIES.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <Link 
                href="/courses"
                key={cat.name}
                className="block"
              >
                <motion.div 
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="glass-card p-6 flex items-start gap-4 cursor-pointer relative overflow-hidden group h-full"
                >
                  <div className={`p-4 rounded-xl bg-white/5 ${cat.color} group-hover:glow-cyan transition-shadow`}>
                    <Icon size={32} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{cat.name}</h3>
                    <p className="text-sm text-gray-400">Master real-world projects and embedded systems logic.</p>
                  </div>
                  
                  {/* Decorative border highlight */}
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-primary-neon/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-tr-2xl"></div>
                </motion.div>
              </Link>
            )
          })}
        </div>
      </motion.section>

      {/* Simulator Highlight */}
      <motion.section
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-6xl mt-32 mb-20 p-1 bg-gradient-to-br from-primary-neon via-transparent to-secondary-neon rounded-3xl"
      >
        <div className="glass rounded-[23px] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex-1">
            <h2 className="text-3xl font-bold mb-4">Integrated <span className="text-neon-green">Wokwi</span> Simulator</h2>
            <p className="text-gray-300 mb-6">
              Write, compile, and run Arduino code directly in your browser. No hardware required. Verify your assignments in real-time.
            </p>
            <Link href="/simulator" className="btn-neon text-sm px-6 py-2 border-secondary-neon text-secondary-neon hover:bg-secondary-neon hover:shadow-[0_0_15px_rgba(0,255,128,0.5)] inline-block">
               Launch Playground
            </Link>
          </div>
          <div className="flex-1 w-full bg-black/50 rounded-xl border border-white/10 p-4 aspect-video flex items-center justify-center relative overflow-hidden">
             <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/8/87/Arduino_Logo.svg')] bg-center bg-no-repeat opacity-5"></div>
             <div className="text-center z-10">
                <p className="font-mono text-neon-cyan mb-2">void setup() {'{'}</p>
                <p className="font-mono text-gray-400 pl-4">Serial.begin(115200);</p>
                <p className="font-mono text-neon-cyan mb-2">{'}'}</p>
                <p className="font-mono text-neon-cyan mb-2">void loop() {'{'}</p>
                <p className="font-mono text-gray-400 pl-4">delay(1000);</p>
                <p className="font-mono text-neon-cyan">{'}'}</p>
             </div>
          </div>
        </div>
      </motion.section>

    </div>
  );
}
