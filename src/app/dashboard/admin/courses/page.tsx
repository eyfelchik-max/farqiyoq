"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  BookOpen, 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  MoreVertical, 
  Video, 
  FileText, 
  Code,
  Layers,
  ChevronRight,
  Eye,
  Settings,
  Star
} from "lucide-react";

const COURSES = [
  { 
    id: 1, 
    title: "Arduino Masterclass", 
    category: "Robotics", 
    lessons: 12, 
    students: 840, 
    status: "Published", 
    rating: 4.8,
    lastUpdate: "2 days ago",
    syllabus: [
      { id: 1, title: "Introduction to Arduino" },
      { id: 2, title: "Electronic Components" },
      { id: 3, title: "Basic Programming" }
    ]
  },
  { 
    id: 2, 
    title: "IOT with ESP32", 
    category: "Connectivity", 
    lessons: 8, 
    students: 320, 
    status: "Draft", 
    rating: 0,
    lastUpdate: "1 week ago",
    syllabus: [
      { id: 1, title: "ESP32 Basics" },
      { id: 2, title: "WiFi Connectivity" }
    ]
  },
  { 
    id: 3, 
    title: "Python for Robotics", 
    category: "Programming", 
    lessons: 15, 
    students: 1200, 
    status: "Published", 
    rating: 4.9,
    lastUpdate: "Today",
    syllabus: [
      { id: 1, title: "Python Basics" },
      { id: 2, title: "OpenCV with Python" },
      { id: 3, title: "Robot Control" }
    ]
  },
];

export default function CourseManagementPage() {
  const [search, setSearch] = useState("");
  const [courses, setCourses] = useState(COURSES);
  const [selectedCourse, setSelectedCourse] = useState<any>(null);
  const [isEditing, setIsEditing] = useState(false);

  const filteredCourses = courses.filter(c => 
    c.title.toLowerCase().includes(search.toLowerCase()) || 
    c.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id: number) => {
    if (window.confirm("Haqiqatdan ham ushbu kursni o'chirmoqchimisiz?")) {
      setCourses(prev => prev.filter(c => c.id !== id));
      if (selectedCourse?.id === id) setSelectedCourse(null);
    }
  };

  const handleAddModule = () => {
    if (!selectedCourse) return;
    const newModule = {
      id: Date.now(),
      title: "New Module: Fundamentals"
    };
    setSelectedCourse({
      ...selectedCourse,
      syllabus: [...(selectedCourse.syllabus || []), newModule]
    });
  };

  const handleDeleteModule = (moduleId: number) => {
    if (!selectedCourse) return;
    setSelectedCourse({
      ...selectedCourse,
      syllabus: selectedCourse.syllabus.filter((m: any) => m.id !== moduleId)
    });
  };

  const handleCreateNew = () => {
    setSelectedCourse({
      id: Date.now(), 
      title: "",
      category: "",
      lessons: 0,
      students: 0,
      status: "Draft",
      rating: 0,
      lastUpdate: "Hozirgina",
      isNew: true,
      syllabus: []
    });
  };

  const handleSave = () => {
    if (!selectedCourse) return;
    setIsEditing(true);
    
    // Simulate API call
    setTimeout(() => {
      setCourses(prev => {
        const exists = prev.find(c => c.id === selectedCourse.id);
        if (exists) {
          return prev.map(c => c.id === selectedCourse.id ? selectedCourse : c);
        } else {
          const { isNew, ...rest } = selectedCourse;
          return [...prev, rest];
        }
      });
      setIsEditing(false);
      setSelectedCourse(null);
    }, 800);
  };

  return (
    <div className="flex-1 p-6 lg:p-12 max-w-7xl mx-auto w-full space-y-10">
      
      {/* Course Editor Modal */}
      <AnimatePresence>
        {selectedCourse && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl p-6"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              className="glass-card max-w-3xl w-full p-8 border border-white/10 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-cyan to-purple-600"></div>
              
              <div className="flex justify-between items-start mb-8">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-neon-cyan/10 rounded-xl">
                    <BookOpen className="text-neon-cyan" size={24} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-white tracking-tight">{selectedCourse.isNew ? "Create New Course" : "Edit Course Content"}</h2>
                    <p className="text-xs text-gray-500 font-mono uppercase tracking-widest mt-1">ID: {selectedCourse.isNew ? "#NEW" : `#CR-${selectedCourse.id}`}</p>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedCourse(null)}
                  className="p-2 hover:bg-white/10 rounded-xl text-gray-500 hover:text-white transition-all"
                >
                  <Plus size={24} className="rotate-45" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-600 uppercase tracking-[0.2em] ml-1">Course Title</label>
                    <input 
                      type="text" 
                      value={selectedCourse.title}
                      onChange={(e) => setSelectedCourse({...selectedCourse, title: e.target.value})}
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-3 text-white focus:border-neon-cyan/50 outline-none transition-all font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-600 uppercase tracking-[0.2em] ml-1">Category</label>
                    <input 
                      type="text" 
                      value={selectedCourse.category}
                      onChange={(e) => setSelectedCourse({...selectedCourse, category: e.target.value})}
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-3 text-white focus:border-neon-cyan/50 outline-none transition-all font-medium"
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-600 uppercase tracking-[0.2em] ml-1">Status</label>
                    <select 
                      value={selectedCourse.status}
                      onChange={(e) => setSelectedCourse({...selectedCourse, status: e.target.value})}
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-3 text-white focus:border-neon-cyan/50 outline-none appearance-none font-medium"
                    >
                      <option>Published</option>
                      <option>Draft</option>
                      <option>Archived</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-600 uppercase tracking-[0.2em] ml-1">Thumbnail Cover</label>
                    <div className="w-full h-[92px] rounded-xl border border-dashed border-white/10 flex items-center justify-center text-gray-700 bg-white/2 hover:bg-white/5 transition-all cursor-pointer">
                       <Plus size={20} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white/2 p-6 rounded-2xl border border-white/5 mb-8">
                 <div className="flex justify-between items-center mb-4">
                   <h4 className="text-sm font-bold text-white flex items-center gap-2">
                     <Layers size={16} className="text-purple-400" /> Syllabus Structure
                   </h4>
                   <button 
                     onClick={handleAddModule}
                     className="text-[10px] font-black text-neon-cyan hover:text-white transition-colors uppercase tracking-widest"
                   >
                     + Add Module
                   </button>
                 </div>
                 <div className="space-y-3">
                    {selectedCourse.syllabus?.map((module: any, i: number) => (
                      <div key={module.id} className="flex items-center justify-between p-3 bg-black/40 rounded-xl border border-white/5 group/mod">
                        <div className="flex items-center gap-3">
                          <span className="text-[10px] font-bold text-gray-600 w-4">0{i+1}</span>
                          <input 
                            type="text"
                            value={module.title}
                            onChange={(e) => {
                              const newSyllabus = [...selectedCourse.syllabus];
                              newSyllabus[i] = { ...module, title: e.target.value };
                              setSelectedCourse({ ...selectedCourse, syllabus: newSyllabus });
                            }}
                            className="text-xs text-gray-300 bg-transparent border-none outline-none focus:text-white font-medium w-64"
                          />
                        </div>
                        <button 
                          onClick={() => handleDeleteModule(module.id)}
                          className="text-gray-600 hover:text-red-500 transition-colors opacity-0 group-hover/mod:opacity-100"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                    {(!selectedCourse.syllabus || selectedCourse.syllabus.length === 0) && (
                      <div className="text-center py-4 text-gray-600 text-xs italic font-mono">No modules added yet.</div>
                    )}
                 </div>
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={() => handleDelete(selectedCourse.id)}
                  className="p-4 bg-red-500/10 hover:bg-red-500/20 rounded-2xl text-red-500 transition-all border border-red-500/20"
                  title="O'chirish"
                >
                  <Trash2 size={20} />
                </button>
                <button 
                  onClick={() => setSelectedCourse(null)}
                  className="flex-1 py-4 bg-white/5 hover:bg-white/10 rounded-2xl text-xs font-black text-white transition-all border border-white/5"
                >
                  CANCEL
                </button>
                <button 
                  onClick={handleSave}
                  disabled={isEditing}
                  className="flex-2 btn-neon py-4 rounded-2xl text-xs font-black transition-all shadow-lg min-w-[200px]"
                >
                  {isEditing ? "SAVING..." : "SAVE CHANGES"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-neon-cyan/10 rounded-lg">
              <BookOpen className="text-neon-cyan" size={24} />
            </div>
            <h1 className="text-3xl font-black text-white tracking-tighter">Course Management</h1>
          </div>
          <p className="text-gray-400 font-medium">Curate and manage the educational content of the platform.</p>
        </div>
        <button 
          onClick={handleCreateNew}
          className="btn-neon flex items-center gap-2 px-8 py-3 font-bold shadow-[0_0_20px_rgba(0,255,255,0.2)]"
        >
          <Plus size={20} /> Create New Course
        </button>
      </div>

      {/* Search and Filters */}
      <div className="glass-card p-4 border border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
         <div className="relative w-full md:w-96 group">
           <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-neon-cyan transition-colors" size={18} />
           <input 
             type="text" 
             placeholder="Search by title, category or instructor..." 
             className="w-full bg-black/40 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-sm text-white focus:outline-none focus:border-neon-cyan/50 transition-all"
             value={search}
             onChange={(e) => setSearch(e.target.value)}
           />
         </div>
         <div className="flex gap-3 w-full md:w-auto">
            <button className="px-5 py-3 bg-white/5 border border-white/10 rounded-xl text-gray-400 text-sm font-bold hover:text-white transition-all">
              Filter: All Categories
            </button>
            <button className="p-3 bg-white/5 border border-white/10 rounded-xl text-gray-500 hover:text-white transition-colors">
              <Settings size={20} />
            </button>
         </div>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredCourses.map((course, idx) => (
            <motion.div 
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: idx * 0.05 }}
              key={course.id}
              className="glass-card border border-white/5 overflow-hidden group hover:border-neon-cyan/30 transition-all flex flex-col"
            >
              <div className="h-40 bg-gradient-to-br from-black to-white/5 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Layers size={60} className="text-white/5 group-hover:scale-125 transition-transform duration-700" />
                </div>
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${
                    course.status === 'Published' ? 'bg-neon-green/10 text-neon-green' : 'bg-yellow-500/10 text-yellow-500'
                  }`}>
                    {course.status}
                  </span>
                </div>
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all transform translate-y-[-10px] group-hover:translate-y-0">
                  <button 
                    onClick={() => setSelectedCourse(course)}
                    className="p-2 bg-black/60 backdrop-blur-md rounded-lg text-white hover:text-neon-cyan transition-colors"
                  >
                    <Edit size={16} />
                  </button>
                  <button 
                    onClick={() => handleDelete(course.id)}
                    className="p-2 bg-black/60 backdrop-blur-md rounded-lg text-white hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              
              <div className="p-6 flex-1 flex flex-col">
                <div className="mb-4">
                  <span className="text-[10px] font-black text-neon-cyan uppercase tracking-widest">{course.category}</span>
                  <h3 className="text-xl font-bold text-white mt-1 group-hover:text-neon-cyan transition-colors">{course.title}</h3>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="flex items-center gap-2 text-gray-500 text-xs">
                    <Video size={14} /> {course.lessons} Lessons
                  </div>
                  <div className="flex items-center gap-2 text-gray-500 text-xs">
                    <Star size={14} className="text-yellow-500" /> {course.rating > 0 ? course.rating : "New"}
                  </div>
                </div>

                <div className="pt-6 border-t border-white/5 mt-auto flex justify-between items-center">
                  <div className="flex -space-x-2">
                    {[1,2,3].map(i => (
                      <div key={i} className="w-6 h-6 rounded-full border-2 border-black bg-white/10"></div>
                    ))}
                    <div className="w-6 h-6 rounded-full border-2 border-black bg-neon-cyan/20 flex items-center justify-center text-[8px] font-bold text-neon-cyan">
                      +{course.students > 100 ? '99' : course.students}
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedCourse(course)}
                    className="text-xs font-black text-gray-500 hover:text-white flex items-center gap-1 transition-colors group/btn"
                  >
                    MANAGE <ChevronRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Add New Placeholder */}
        <motion.button 
          whileHover={{ scale: 1.02 }}
          onClick={handleCreateNew}
          className="border-2 border-dashed border-white/5 rounded-3xl p-12 flex flex-col items-center justify-center gap-4 text-gray-600 hover:border-neon-cyan/30 hover:text-neon-cyan transition-all"
        >
          <div className="p-4 rounded-full bg-white/5">
            <Plus size={32} />
          </div>
          <span className="font-bold text-sm tracking-widest uppercase">Quick Add Course</span>
        </motion.button>
      </div>

    </div>
  );
}
