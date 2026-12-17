"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { apiClient } from "@/lib/api";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ArtistLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { login, logout, user } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      await login(email, password);
    } catch (err: any) {
      setError(err.message || "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-slate-800 rounded-lg shadow-xl p-8 border border-slate-700">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Encore</h1>
            <p className="text-slate-400">Artist Dashboard Login</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-3 bg-red-900/20 border border-red-700 text-red-400 rounded text-sm">
              {error}
            </div>
          )}

          {/* Success Message & Session Info */}
          {user && (
            <div className="mb-6 space-y-4">
              <div className="p-4 bg-green-900/20 border border-green-700 text-green-400 rounded text-sm text-center">
                <p className="font-medium mb-1">Login Berhasil!</p>
                <p className="text-green-300">
                  Selamat datang, <span className="font-semibold">{user.full_name}</span>
                </p>
              </div>

              {/* Session Info */}
              <div className="p-4 bg-slate-700/50 border border-slate-600 rounded text-sm space-y-2">
                <p className="font-medium text-slate-300">Session Info:</p>
                <div className="space-y-1 text-slate-400 text-xs">
                  {user.email && <p><span className="text-slate-300">Email:</span> {user.email}</p>}
                  {user.role && <p><span className="text-slate-300">Role:</span> {user.role}</p>}
                  {user.id && <p><span className="text-slate-300">ID:</span> {user.id.slice(0, 8)}...</p>}
                  {!user.id && user.email && <p><span className="text-slate-300">Status:</span> <span className="text-yellow-400">⚠</span> Partial user data</p>}
                  {user.id && <p><span className="text-slate-300">Status:</span> <span className="text-green-400">●</span> Active</p>}
                </div>
              </div>

              {/* Logout Button */}
              <button
                onClick={async () => {
                  await logout();
                  window.location.href = "/artist/login";
                }}
                className="w-full py-2 px-4 bg-red-900/30 hover:bg-red-900/50 border border-red-700 text-red-400 font-medium rounded transition text-sm"
              >
                Logout
              </button>
            </div>
          )}

          {/* Form */}
          {!user && (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                required
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2 bg-purple-600 hover:bg-purple-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-medium rounded transition"
            >
              {isLoading ? "Logging in..." : "Login"}
            </button>
          </form>
          )}

          {/* Footer */}
          <div className="mt-6 text-center text-slate-400 text-sm">
            <p>For staff and admin only</p>
          </div>
        </div>
      </div>
    </div>
  );
}
