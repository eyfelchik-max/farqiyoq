"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PlayCircle, CheckCircle, Lock, ChevronRight, ArrowLeft, FileText, Code as CodeIcon } from "lucide-react";
import Link from "next/link";

const LESSONS = [
  { id: 1, title: "Introduction to Arduino", duration: "10:00", completed: true, type: "video" },
  { id: 2, title: "Setting up the IDE", duration: "15:00", completed: true, type: "video" },
  { id: 3, title: "Your First Program: Blink", duration: "20:00", completed: false, type: "code" },
  { id: 4, title: "Understanding Variables", duration: "12:00", completed: false, type: "video" },
  { id: 5, title: "Sensors Basics", duration: "18:00", completed: false, type: "video" },
  { id: 6, title: "Working with Leds", duration: "05:00", completed: false, type: "pdf" },
];

export default function CourseDetailPage() {
  const [activeLesson, setActiveLesson] = useState(LESSONS[2]);

  return (
    <div className="flex-1 flex flex-col md:flex-row h-[calc(100vh-80px)] overflow-hidden">
      
      {/* Sidebar - Lesson List */}
      <div className="w-full md:w-80 glass border-r border-white/10 flex flex-col h-full overflow-y-auto">
        <div className="p-6 border-b border-white/10">
          <Link href="/courses" className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mb-4">
            <ArrowLeft size={16} /> Back to Courses
          </Link>
          <h1 className="text-xl font-bold text-white">Arduino Masterclass</h1>
          <div className="w-full bg-white/10 rounded-full h-1.5 mt-4">
            <div className="bg-neon-cyan h-1.5 rounded-full" style={{ width: '33%' }}></div>
          </div>
          <p className="text-xs text-gray-500 mt-2">2 of 6 lessons completed</p>
        </div>

        <div className="flex-1">
          {LESSONS.map((lesson) => (
            <button 
              key={lesson.id}
              onClick={() => setActiveLesson(lesson)}
              className={`w-full flex items-center gap-4 p-4 text-left transition-colors border-b border-white/5 hover:bg-white/5 ${activeLesson.id === lesson.id ? 'bg-neon-cyan/10 border-l-4 border-l-neon-cyan' : ''}`}
            >
              <div className={lesson.completed ? 'text-neon-green' : 'text-gray-500'}>
                {lesson.completed ? <CheckCircle size={20} /> : <PlayCircle size={20} />}
              </div>
              <div className="flex-1">
                <p className={`text-sm font-medium ${activeLesson.id === lesson.id ? 'text-neon-cyan' : 'text-gray-300'}`}>{lesson.title}</p>
                <div className="flex items-center gap-2 mt-1">
                   <span className="text-[10px] text-gray-500 uppercase">{lesson.type}</span>
                   <span className="text-[10px] text-gray-500">•</span>
                   <span className="text-[10px] text-gray-500">{lesson.duration}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content - Lesson Viewer */}
      <div className="flex-1 bg-black/20 overflow-y-auto p-6 lg:p-12">
        <div className="max-w-4xl mx-auto">
          
          {/* Content Header */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">{activeLesson.title}</h2>
            <p className="text-gray-400">In this lesson, we will explore the core concepts of {activeLesson.title.toLowerCase()}.</p>
          </div>

          {/* Viewer Area */}
          <div className="aspect-video glass rounded-2xl border border-white/10 mb-8 flex items-center justify-center relative overflow-hidden bg-black/40">
            {activeLesson.type === 'video' && (
              <div className="flex flex-col items-center">
                 <PlayCircle size={64} className="text-neon-cyan opacity-20" />
                 <p className="text-gray-500 mt-4">Video Player Mock</p>
              </div>
            )}
            {activeLesson.type === 'code' && (
              <div className="w-full h-full flex flex-col">
                <div className="p-4 border-b border-white/5 flex justify-between items-center bg-white/5">
                   <span className="text-xs font-mono text-gray-400">blink_example.ino</span>
                   <Link href="/simulator" className="text-xs text-neon-cyan hover:underline flex items-center gap-1">
                     <CodeIcon size={12} /> Open in Simulator
                   </Link>
                </div>
                <pre className="flex-1 p-6 text-sm font-mono text-gray-300 overflow-auto">
{`void setup() {
  // initialize digital pin LED_BUILTIN as an output.
  pinMode(LED_BUILTIN, OUTPUT);
}

// the loop function runs over and over again forever
void loop() {
  digitalWrite(LED_BUILTIN, HIGH);   // turn the LED on
  delay(1000);                       // wait for a second
  digitalWrite(LED_BUILTIN, LOW);    // turn the LED off
  delay(1000);                       // wait for a second
}`}
                </pre>
              </div>
            )}
            {activeLesson.type === 'pdf' && (
              <div className="flex flex-col items-center">
                 <FileText size={64} className="text-purple-400 opacity-20" />
                 <p className="text-gray-500 mt-4">PDF Document Viewer Mock</p>
              </div>
            )}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between items-center border-t border-white/10 pt-8 gap-4">
            <button 
              onClick={() => {
                const idx = LESSONS.findIndex(l => l.id === activeLesson.id);
                if (idx > 0) setActiveLesson(LESSONS[idx - 1]);
              }}
              className="text-gray-400 hover:text-white flex items-center gap-2 transition-colors disabled:opacity-30"
              disabled={activeLesson.id === 1}
            >
              <ChevronRight className="rotate-180" size={20} /> Previous
            </button>
            
            <button 
              onClick={() => {
                // Simulate marking as complete
                const idx = LESSONS.findIndex(l => l.id === activeLesson.id);
                if (idx < LESSONS.length - 1) setActiveLesson(LESSONS[idx + 1]);
              }}
              className="btn-neon px-8 py-2 flex items-center gap-2"
            >
              Next Lesson <ChevronRight size={20} />
            </button>
          </div>

        </div>
      </div>

    </div>
  );
}
