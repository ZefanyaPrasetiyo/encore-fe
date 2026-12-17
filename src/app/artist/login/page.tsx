"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
import { Music, AlertCircle, Loader2 } from "lucide-react";

export default function ArtistLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { login, user } = useAuth();
  const router = useRouter();

  // Redirect ke dashboard setelah login berhasil
  useEffect(() => {
    if (user) {
      router.push("/dashboard");
    }
  }, [user, router]);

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
    <div className="min-h-screen w-full bg-[#160720] flex items-center justify-center p-4 overflow-hidden relative">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient orbs */}
        <div className="absolute top-20 right-10 w-96 h-96 bg-[#8F1330] opacity-5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-20 w-80 h-80 bg-[#4E326D] opacity-5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/3 w-72 h-72 bg-[#8F1330] opacity-3 rounded-full blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="w-full max-w-md relative z-10">
        <div className="backdrop-blur-sm bg-[#4E326D]/40 rounded-2xl shadow-2xl p-8 border border-[#7B5B9E]/40">
          {/* Header */}
          <div className="text-center mb-8">
            {/* Logo */}
            <div className="flex justify-center mb-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#8F1330] to-[#160720] flex items-center justify-center shadow-lg">
                <Music className="w-7 h-7 text-[#F5EFF7]" />
              </div>
            </div>

            <h1 className="text-4xl font-bold text-[#F5EFF7] mb-2 tracking-tight">
              Encore
            </h1>
            <p className="text-[#CBBCD6] text-sm font-medium">
              Artist Dashboard
            </p>
          </div>

          {/* Error Message */}
          {error && !user && (
            <div className="mb-6 p-4 bg-[#8F1330]/10 border border-[#8F1330]/30 rounded-lg flex gap-3">
              <AlertCircle className="w-5 h-5 text-[#8F1330] flex-shrink-0 mt-0.5" />
              <p className="text-[#CBBCD6] text-sm">{error}</p>
            </div>
          )}

          {/* Form */}
          {!user && (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email Input */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-[#F5EFF7]">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@example.com"
                  required
                  disabled={isLoading}
                  className="w-full px-4 py-3 bg-[#160720]/60 border border-[#7B5B9E]/40 rounded-lg text-[#F5EFF7] placeholder-[#CBBCD6]/40 focus:outline-none focus:border-[#8F1330] focus:ring-2 focus:ring-[#8F1330]/30 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>

              {/* Password Input */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-[#F5EFF7]">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  disabled={isLoading}
                  className="w-full px-4 py-3 bg-[#160720]/60 border border-[#7B5B9E]/40 rounded-lg text-[#F5EFF7] placeholder-[#CBBCD6]/40 focus:outline-none focus:border-[#8F1330] focus:ring-2 focus:ring-[#8F1330]/30 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 mt-7 bg-gradient-to-r from-[#8F1330] to-[#A01A3F] hover:from-[#A01A3F] hover:to-[#B71F46] disabled:from-[#7B5B9E] disabled:to-[#7B5B9E] disabled:cursor-not-allowed text-[#F5EFF7] font-semibold rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl disabled:shadow-md flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Logging in...</span>
                  </>
                ) : (
                  <span>Sign In</span>
                )}
              </button>
            </form>
          )}

          {/* Loading / Redirect State */}
          {user && (
            <div className="p-4 bg-[#8F1330]/10 border border-[#8F1330]/30 rounded-lg text-center space-y-2">
              <div className="flex justify-center">
                <Loader2 className="w-5 h-5 text-[#8F1330] animate-spin" />
              </div>
              <p className="text-[#F5EFF7] font-medium text-sm">
                Redirecting to dashboard...
              </p>
              <p className="text-[#CBBCD6] text-xs">
                Welcome, {user.full_name}
              </p>
            </div>
          )}

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#7B5B9E]/20"></div>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-2 bg-[#4E326D]/40 text-[#CBBCD6]">
                Staff & Admin Access
              </span>
            </div>
          </div>

          {/* Footer Info */}
          <div className="text-center space-y-2">
            <p className="text-[#CBBCD6] text-xs font-medium">
              Contact administrator for access
            </p>
            <p className="text-[#7B5B9E] text-xs">
              Secure authentication • Encrypted session
            </p>
          </div>
        </div>

        {/* Bottom Text */}
        <div className="text-center mt-6">
          <p className="text-[#CBBCD6]/60 text-xs">
            Encore Concert & Event Ticketing Platform
          </p>
        </div>
      </div>
    </div>
  );
}
