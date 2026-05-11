"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  BookOpen, 
  FileText, 
  MessageSquare, 
  Award, 
  Settings,
  ChevronRight,
  LogOut,
  Users,
  Shield,
  Video
} from "lucide-react";
import { motion } from "framer-motion";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  
  const isStudent = pathname.includes("/student");
  const isTeacher = pathname.includes("/teacher");
  const isAdmin = pathname.includes("/admin");

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, href: isStudent ? "/dashboard/student" : isTeacher ? "/dashboard/teacher" : "/dashboard/admin" },
    ...(isStudent ? [
      { name: "My Courses", icon: BookOpen, href: "/courses" },
      { name: "Homework", icon: FileText, href: "/dashboard/student/homework" },
      { name: "Chat", icon: MessageSquare, href: "/dashboard/student/chat" },
      { name: "Certificates", icon: Award, href: "/dashboard/student/certificates" },
    ] : []),
    ...(isTeacher ? [
      { name: "Students", icon: Users, href: "/dashboard/teacher" },
      { name: "Courses", icon: BookOpen, href: "/dashboard/teacher" },
      { name: "Live Session", icon: Shield, href: "/live-lessons" },
    ] : []),
    ...(isAdmin ? [
      { name: "Platform Logs", icon: Shield, href: "/dashboard/admin/logs" },
      { name: "Course Management", icon: BookOpen, href: "/dashboard/admin/courses" },
      { name: "Live Sessions", icon: Video, href: "/dashboard/admin/live" },
      { name: "User Management", icon: Users, href: "/dashboard/admin/users" },
    ] : []),
    { name: "Settings", icon: Settings, href: isAdmin ? "/dashboard/admin/settings" : isTeacher ? "/dashboard/teacher/settings" : "/dashboard/student/settings" },
  ];

  return (
    <div className="flex flex-1 h-full">
      {/* Sidebar */}
      <aside className="w-64 glass border-r border-white/10 hidden lg:flex flex-col sticky top-[72px] h-[calc(100vh-72px)] overflow-y-auto">
        <div className="p-6 flex-1">
          <div className="space-y-2">
            {menuItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link 
                  key={item.name} 
                  href={item.href}
                  className={`flex items-center justify-between p-3 rounded-xl transition-all group ${isActive ? 'bg-neon-cyan/10 text-white' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
                >
                  <div className="flex items-center gap-3">
                    <item.icon size={20} className={isActive ? 'text-neon-cyan' : 'group-hover:text-neon-cyan'} />
                    <span className="text-sm font-medium">{item.name}</span>
                  </div>
                  {isActive && <motion.div layoutId="sidebar-dot" className="w-1.5 h-1.5 rounded-full bg-neon-cyan glow-cyan"></motion.div>}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="p-6 border-t border-white/5">
           <Link href="/login" className="flex items-center gap-3 p-3 w-full text-gray-500 hover:text-red-400 transition-colors">
              <LogOut size={20} />
              <span className="text-sm font-medium">Logout</span>
           </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto bg-black/40">
        {children}
      </main>
    </div>
  );
}
