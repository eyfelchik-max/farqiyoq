"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import { useRouter } from "next/navigation";
import {
  User as UserIcon,
  Mail,
  Shield,
  BookOpen,
  Award,
  LayoutDashboard,
  LogOut,
  Edit3,
  Cpu,
  Zap,
  ChevronRight,
} from "lucide-react";
import { motion } from "framer-motion";

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<string>("student");
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const savedRole = localStorage.getItem("userRole") || "student";
    setRole(savedRole);

    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    localStorage.removeItem("userRole");
    router.push("/login");
  };

  const dashboardHref =
    role === "admin"
      ? "/dashboard/admin"
      : role === "teacher"
      ? "/dashboard/teacher"
      : "/dashboard/student";

  const roleColor =
    role === "admin"
      ? "text-red-400 border-red-400/30 bg-red-400/10"
      : role === "teacher"
      ? "text-yellow-400 border-yellow-400/30 bg-yellow-400/10"
      : "text-neon-cyan border-neon-cyan/30 bg-neon-cyan/10";

  const roleLabel =
    role === "admin" ? "Admin" : role === "teacher" ? "Teacher" : "Student";

  const stats = [
    { label: "Courses", value: "4", icon: BookOpen, color: "text-neon-cyan" },
    { label: "Projects", value: "12", icon: Cpu, color: "text-neon-green" },
    { label: "Certificates", value: "2", icon: Award, color: "text-yellow-400" },
    { label: "XP Points", value: "1,240", icon: Zap, color: "text-purple-400" },
  ];

  const quickLinks = [
    { label: "Go to Dashboard", href: dashboardHref, icon: LayoutDashboard },
    { label: "Browse Courses", href: "/courses", icon: BookOpen },
    { label: "Simulator", href: "/simulator", icon: Cpu },
  ];

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="w-10 h-10 rounded-full border-2 border-neon-cyan border-t-transparent animate-spin" />
      </div>
    );
  }

  const displayName = user?.displayName || localStorage.getItem("userName") || "Akademiya Member";
  const displayEmail = user?.email || "—";
  const avatarUrl = user?.photoURL || null;

  return (
    <div className="flex-1 bg-[url('/grid.svg')] bg-center relative min-h-screen">
      <div className="absolute inset-0 bg-background/85 backdrop-blur-sm z-0" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 py-12 space-y-8">
        {/* Header Card */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-card p-8 flex flex-col sm:flex-row items-center sm:items-start gap-6"
        >
          {/* Avatar */}
          <div className="relative">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt="avatar"
                className="w-24 h-24 rounded-full object-cover ring-2 ring-neon-cyan/50"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-neon-cyan/10 ring-2 ring-neon-cyan/40 flex items-center justify-center">
                <UserIcon size={40} className="text-neon-cyan" />
              </div>
            )}
            <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-green-500 border-2 border-background" />
          </div>

          {/* Info */}
          <div className="flex-1 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-1">
              <h1 className="text-2xl font-bold text-white">{displayName}</h1>
              <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${roleColor} self-center`}>
                {roleLabel}
              </span>
            </div>
            <p className="flex items-center justify-center sm:justify-start gap-2 text-gray-400 text-sm mt-1">
              <Mail size={14} /> {displayEmail}
            </p>
            <p className="text-gray-500 text-sm mt-1 flex items-center justify-center sm:justify-start gap-2">
              <Shield size={14} /> Arduino Academiya Member
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-2">
            <button className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg border border-white/10 text-gray-300 hover:bg-white/5 transition-all">
              <Edit3 size={14} /> Edit Profile
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-all"
            >
              <LogOut size={14} /> Log out
            </button>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="glass-card p-5 text-center">
              <stat.icon size={24} className={`mx-auto mb-2 ${stat.color}`} />
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-xs text-gray-400 mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="glass-card p-6 space-y-3"
        >
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4">
            Quick Links
          </h2>
          {quickLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center justify-between p-3 rounded-xl border border-white/5 hover:border-neon-cyan/30 hover:bg-neon-cyan/5 text-gray-300 hover:text-white transition-all group"
            >
              <div className="flex items-center gap-3">
                <link.icon size={18} className="text-neon-cyan group-hover:scale-110 transition-transform" />
                <span className="text-sm font-medium">{link.label}</span>
              </div>
              <ChevronRight size={16} className="text-gray-600 group-hover:text-neon-cyan transition-colors" />
            </Link>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
