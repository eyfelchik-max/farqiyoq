"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import { useRouter } from "next/navigation";
import { User as UserIcon, LogOut, LayoutDashboard, ChevronDown } from "lucide-react";

export default function Navbar() {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<string>("student");
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const savedRole = localStorage.getItem("userRole") || "student";
    setRole(savedRole);

    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
    });

    // Close dropdown on outside click
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => {
      unsub();
      document.removeEventListener("mousedown", handleClick);
    };
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    localStorage.removeItem("userRole");
    setOpen(false);
    router.push("/login");
  };

  const dashboardHref =
    role === "admin"
      ? "/dashboard/admin"
      : role === "teacher"
      ? "/dashboard/teacher"
      : "/dashboard/student";

  const roleLabel =
    role === "admin" ? "Admin" : role === "teacher" ? "Teacher" : "Student";

  const roleColor =
    role === "admin"
      ? "text-red-400"
      : role === "teacher"
      ? "text-yellow-400"
      : "text-neon-cyan";

  // Also check localStorage for demo login (no Firebase user)
  const isLoggedIn = user !== null || (typeof window !== "undefined" && localStorage.getItem("userRole") !== null && localStorage.getItem("demoLogin") === "true");

  return (
    <nav className="glass sticky top-0 z-50 py-4 px-6 lg:px-12 flex justify-between items-center">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 rounded-full overflow-hidden transition-all group-hover:scale-110">
            <img src="/logo.png" alt="Logo" className="w-full h-full object-cover" />
          </div>
          <div className="flex flex-col -space-y-1">
            <span className="text-lg font-black tracking-tighter text-white uppercase">Arduino</span>
            <span className="text-xs font-bold tracking-[0.3em] text-neon-cyan uppercase">Academiya</span>
          </div>
        </Link>
      </div>

      {/* Nav links */}
      <div className="hidden md:flex gap-8 font-medium">
        <Link href="/courses" className="hover:text-neon-cyan transition-colors">Courses</Link>
        <Link href="/live-lessons" className="hover:text-neon-cyan transition-colors">Live Lessons</Link>
        <Link href="/projects" className="hover:text-neon-cyan transition-colors">Projects</Link>
        <Link href="/simulator" className="hover:text-neon-cyan transition-colors">Simulator</Link>
      </div>

      {/* Auth area */}
      <div className="flex items-center gap-4">
        {user ? (
          /* ── Logged in: show avatar + dropdown ── */
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setOpen((prev) => !prev)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-all"
            >
              {user.photoURL ? (
                <img src={user.photoURL} alt="avatar" className="w-8 h-8 rounded-full object-cover ring-1 ring-neon-cyan/40" />
              ) : (
                <div className="w-8 h-8 rounded-full bg-neon-cyan/10 flex items-center justify-center ring-1 ring-neon-cyan/40">
                  <UserIcon size={16} className="text-neon-cyan" />
                </div>
              )}
              <span className="text-sm text-white hidden sm:block max-w-[100px] truncate">
                {user.displayName || user.email?.split("@")[0] || "User"}
              </span>
              <span className={`text-xs font-semibold hidden sm:block ${roleColor}`}>{roleLabel}</span>
              <ChevronDown size={14} className={`text-gray-400 transition-transform ${open ? "rotate-180" : ""}`} />
            </button>

            {/* Dropdown */}
            {open && (
              <div className="absolute right-0 mt-2 w-48 rounded-xl border border-white/10 bg-[#0d1117] shadow-2xl overflow-hidden z-50">
                <Link
                  href="/profile"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 text-sm text-gray-300 hover:bg-white/5 hover:text-white transition-all"
                >
                  <UserIcon size={15} /> My Profile
                </Link>
                <Link
                  href={dashboardHref}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 text-sm text-gray-300 hover:bg-white/5 hover:text-white transition-all"
                >
                  <LayoutDashboard size={15} /> Dashboard
                </Link>
                <div className="border-t border-white/5" />
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 px-4 py-3 text-sm text-red-400 hover:bg-red-500/10 transition-all w-full text-left"
                >
                  <LogOut size={15} /> Log out
                </button>
              </div>
            )}
          </div>
        ) : (
          /* ── Logged out: show Login + Register ── */
          <>
            <Link href="/login" className="text-sm font-semibold hover:text-neon-cyan transition-colors">
              Login
            </Link>
            <Link href="/register" className="btn-neon text-sm py-2 px-4">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
