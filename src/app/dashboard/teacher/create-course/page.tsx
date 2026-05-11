"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, Video, FileText, Code, Save, ArrowLeft, GripVertical, Image as ImageIcon } from "lucide-react";
import Link from "next/link";

export default function CreateCoursePage() {
  const [courseData, setCourseData] = useState({
    title: "",
    description: "",
    category: "ROBOTICS",
  });

  const [lessons, setLessons] = useState([
    { id: 1, title: "Introduction", type: "video" },
  ]);

  const addLesson = () => {
    const newId = lessons.length > 0 ? Math.max(...lessons.map(l => l.id)) + 1 : 1;
    setLessons([...lessons, { id: newId, title: "New Lesson", type: "video" }]);
  };

  const removeLesson = (id: number) => {
    setLessons(lessons.filter(l => l.id !== id));
  };

  return (
    <div className="flex-1 p-6 lg:p-12 max-w-5xl mx-auto w-full">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/teacher" className="p-2 glass rounded-lg text-gray-400 hover:text-white transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-white">Create New Course</h1>
            <p className="text-gray-400">Design your curriculum and upload materials.</p>
          </div>
        </div>
        <button className="btn-neon flex items-center gap-2 px-8 py-3">
          <Save size={20} /> Publish Course
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Course Details (Left) */}
        <div className="lg:col-span-2 space-y-8">
          
          <section className="glass-card p-8 border border-white/5 space-y-6">
            <h2 className="text-xl font-bold text-white border-b border-white/5 pb-4">Basic Information</h2>
            
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Course Title</label>
              <input 
                type="text" 
                className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-neon-cyan focus:outline-none transition-all"
                placeholder="e.g. Advanced Robotics with Arduino"
                value={courseData.title}
                onChange={(e) => setCourseData({...courseData, title: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Description</label>
              <textarea 
                rows={4}
                className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-neon-cyan focus:outline-none transition-all"
                placeholder="Describe what students will learn..."
                value={courseData.description}
                onChange={(e) => setCourseData({...courseData, description: e.target.value})}
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Category</label>
                <select className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-neon-cyan focus:outline-none transition-all">
                  <option>ROBOTICS</option>
                  <option>IOT / ESP32</option>
                  <option>SENSORS</option>
                  <option>CODING</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Course Thumbnail</label>
                <button className="w-full border-2 border-dashed border-white/10 rounded-lg py-3 flex items-center justify-center gap-2 text-gray-500 hover:border-neon-cyan hover:text-neon-cyan transition-all">
                  <ImageIcon size={18} /> Upload Image
                </button>
              </div>
            </div>
          </section>

          {/* Curriculum Builder */}
          <section className="glass-card p-8 border border-white/5">
            <div className="flex justify-between items-center mb-6 border-b border-white/5 pb-4">
              <h2 className="text-xl font-bold text-white">Curriculum Builder</h2>
              <button 
                onClick={addLesson}
                className="text-neon-cyan text-sm font-bold flex items-center gap-1 hover:underline"
              >
                <Plus size={16} /> Add Lesson
              </button>
            </div>

            <div className="space-y-4">
              <AnimatePresence mode="popLayout">
                {lessons.map((lesson, idx) => (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    key={lesson.id}
                    className="flex items-center gap-4 p-4 glass rounded-xl border border-white/5 group"
                  >
                    <GripVertical className="text-gray-600 cursor-grab" size={20} />
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-xs font-bold text-gray-400">
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <input 
                        type="text" 
                        className="bg-transparent border-none p-0 text-white focus:ring-0 w-full font-medium"
                        value={lesson.title}
                        onChange={(e) => {
                          const newLessons = [...lessons];
                          newLessons[idx].title = e.target.value;
                          setLessons(newLessons);
                        }}
                      />
                    </div>
                    <div className="flex items-center gap-2">
                       <select className="bg-black/40 border-none rounded text-xs text-gray-400 py-1 px-2 focus:ring-0">
                         <option>Video</option>
                         <option>PDF</option>
                         <option>Code</option>
                         <option>Quiz</option>
                       </select>
                       <button 
                        onClick={() => removeLesson(lesson.id)}
                        className="p-2 text-gray-500 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                       >
                         <Trash2 size={16} />
                       </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </section>

        </div>

        {/* Right Sidebar - Preview/Tips */}
        <div className="space-y-8">
           <div className="glass-card p-6 border border-white/5 bg-neon-cyan/5">
             <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
               <Video size={20} className="text-neon-cyan" /> Pro Tips
             </h3>
             <ul className="text-sm text-gray-400 space-y-4">
               <li className="flex gap-2">
                 <div className="w-1.5 h-1.5 rounded-full bg-neon-cyan mt-1.5 flex-shrink-0"></div>
                 Keep lesson titles short and descriptive.
               </li>
               <li className="flex gap-2">
                 <div className="w-1.5 h-1.5 rounded-full bg-neon-cyan mt-1.5 flex-shrink-0"></div>
                 Mix video content with interactive Arduino code snippets for better engagement.
               </li>
               <li className="flex gap-2">
                 <div className="w-1.5 h-1.5 rounded-full bg-neon-cyan mt-1.5 flex-shrink-0"></div>
                 Add a quiz at the end of each module to verify student progress.
               </li>
             </ul>
           </div>

           <div className="glass-card p-6 border border-white/5">
             <h3 className="text-lg font-bold text-white mb-4">Course Preview</h3>
             <div className="aspect-video bg-black/50 rounded-lg border border-white/10 mb-4 flex items-center justify-center overflow-hidden relative">
                <ImageIcon size={40} className="text-white/10" />
                <div className="absolute bottom-2 left-2 text-[10px] text-gray-500 font-mono">1920x1080 Mock</div>
             </div>
             <h4 className="text-white font-bold mb-1">{courseData.title || "Untitled Course"}</h4>
             <p className="text-xs text-gray-500 line-clamp-2 mb-4">{courseData.description || "No description provided yet..."}</p>
             <div className="flex justify-between items-center text-xs">
                <span className="text-neon-cyan font-bold">{courseData.category}</span>
                <span className="text-gray-500">{lessons.length} Lessons</span>
             </div>
           </div>
        </div>

      </div>

    </div>
  );
}
