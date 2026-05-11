"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { BookOpen, Search, Filter } from "lucide-react";
import { useState } from "react";

const INITIAL_COURSES = [
  { id: 1, title: "Arduino Masterclass: Basics", category: "ROBOTICS", lessons: 12, description: "Learn the fundamentals of building and programming your own robots." },
  { id: 2, title: "Sensors and Data Logging", category: "SENSORS", lessons: 8, description: "Master various sensors and how to log data to SD cards." },
  { id: 3, title: "Robotics: Arms and Motion", category: "ROBOTICS", lessons: 15, description: "Build complex robotic arms with servo control." },
  { id: 4, title: "ESP32 & IoT Projects", category: "IOT", lessons: 20, description: "Connect your projects to the cloud using ESP32." },
  { id: 5, title: "Smart Home Automation", category: "IOT", lessons: 10, description: "Automate your room with Arduino and relays." },
  { id: 6, title: "Programming Basics with C++", category: "CODING", lessons: 6, description: "Fundamental programming concepts for embedded systems." },
  { id: 7, title: "Real World Projects", category: "PRO", lessons: 14, description: "Build industry-standard projects from scratch." },
  { id: 8, title: "Advanced Robotics Control", category: "ROBOTICS", lessons: 18, description: "Advanced PID control and sensor fusion." },
];

export default function CoursesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [courses, setCourses] = useState(INITIAL_COURSES);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    const filtered = INITIAL_COURSES.filter(course => 
      course.title.toLowerCase().includes(query.toLowerCase()) || 
      course.category.toLowerCase().includes(query.toLowerCase())
    );
    setCourses(filtered);
  };

  return (
    <div className="flex-1 p-6 lg:p-12 w-full max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
            <BookOpen className="text-neon-cyan" /> 
            Course Catalog
          </h1>
          <p className="text-gray-400">Discover all modules from Basic Arduino to Advanced Robotics.</p>
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search courses..." 
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full bg-black/40 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-white focus:border-neon-cyan focus:outline-none focus:ring-1 focus:ring-neon-cyan transition-all"
            />
          </div>
          <button className="glass p-2 rounded-lg text-gray-300 hover:text-neon-cyan transition-colors border border-white/10">
            <Filter size={20} />
          </button>
        </div>
      </div>

      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {courses.map((course) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              key={course.id}
            >
              <Link href={`/courses/${course.id}`}>
                <div className="glass-card flex flex-col h-full overflow-hidden group cursor-pointer border border-white/10 hover:border-neon-cyan/50">
                  <div className="h-40 bg-black/50 relative overflow-hidden flex items-center justify-center">
                    <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-80 z-10"></div>
                    <span className="text-gray-500 font-mono text-xs z-0 absolute">{'#include <Servo.h>'}</span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <span className="text-xs font-semibold text-neon-cyan mb-2 tracking-wider">{course.category}</span>
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-neon-cyan transition-colors">{course.title}</h3>
                    <p className="text-sm text-gray-400 mb-4 line-clamp-2">{course.description}</p>
                    <div className="mt-auto flex justify-between items-center text-sm font-medium">
                      <span className="text-gray-300">{course.lessons} Lessons</span>
                      <span className="text-neon-green">Enrolled</span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      
      {courses.length === 0 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20"
        >
          <p className="text-gray-500 text-lg">No courses found matching "{searchQuery}"</p>
        </motion.div>
      )}
    </div>
  );
}
