"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { apiClient } from "@/lib/api";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isLoading, logout } = useAuth();
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/artist/login");
    }
  }, [user, isLoading, router]);

  const handleLogout = async () => {
    try {
      await apiClient.logout();
      logout();
      router.push("/artist/login");
    } catch (err) {
      console.error("Logout failed:", err);
      logout();
      router.push("/artist/login");
    }
  };

  if (isLoading) {
    return <div className="p-8 text-center">Loading...</div>;
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      {/* Header */}
      <header className="bg-slate-900/80 border-b border-slate-700 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo / Brand */}
            <Link href="/dashboard" className="text-xl font-bold text-white">
              Encore
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex gap-8 items-center flex-1 mx-8">
              <Link
                href="/dashboard"
                className="text-slate-300 hover:text-white transition"
              >
                Dashboard
              </Link>
              <Link
                href="/dashboard/events"
                className="text-slate-300 hover:text-white transition"
              >
                Events
              </Link>
            </nav>

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="flex items-center gap-2 px-4 py-2 rounded bg-slate-800 hover:bg-slate-700 transition text-white text-sm"
              >
                <span>{user.email}</span>
                <span className="text-xs bg-purple-600 px-2 py-1 rounded">
                  {user.role}
                </span>
              </button>

              {/* Dropdown Menu */}
              {isMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-slate-800 border border-slate-700 rounded shadow-lg z-50">
                  <div className="p-4 border-b border-slate-700">
                    <p className="text-white font-medium">{user.full_name}</p>
                    <p className="text-slate-400 text-sm">{user.email}</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-red-400 hover:bg-slate-700 transition"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden ml-4 p-2 text-slate-300"
            >
              ☰
            </button>
          </div>

          {/* Mobile Nav */}
          {isMenuOpen && (
            <nav className="md:hidden pb-4 border-t border-slate-700 pt-4 flex flex-col gap-2">
              <Link
                href="/dashboard"
                className="text-slate-300 hover:text-white transition block"
                onClick={() => setIsMenuOpen(false)}
              >
                Dashboard
              </Link>
              <Link
                href="/dashboard/events"
                className="text-slate-300 hover:text-white transition block"
                onClick={() => setIsMenuOpen(false)}
              >
                Events
              </Link>
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main>{children}</main>
    </div>
  );
}
