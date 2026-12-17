"use client";

import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { CreateArtistForm } from "@/components/forms/CreateArtistForm";
import { AlertCircle } from "lucide-react";

export default function CreateArtistPage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [isSuperAdmin, setIsSuperAdmin] = useState(false);

  useEffect(() => {
    if (!isLoading) {
      if (!user) {
        router.push("/artist/login");
        return;
      }

      if (user.role !== "superadmin") {
        setIsSuperAdmin(false);
        return;
      }

      setIsSuperAdmin(true);
    }
  }, [user, isLoading, router]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-slate-400">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  if (!isSuperAdmin) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-2xl">
          <div className="p-6 bg-red-900/20 border border-red-700 rounded-lg flex gap-4">
            <AlertCircle className="size-6 text-red-400 shrink-0" />
            <div>
              <h2 className="font-semibold text-red-400 mb-2">Access Denied</h2>
              <p className="text-red-300 text-sm mb-4">
                Only SuperAdmin users can create artists. Your current role is: <span className="font-medium">{user.role}</span>
              </p>
              <button
                onClick={() => router.push("/dashboard")}
                className="px-4 py-2 bg-red-900/30 hover:bg-red-900/50 border border-red-700 text-red-400 rounded text-sm font-medium transition"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Create Artist</h1>
        <p className="text-slate-400">
          Create a new artist and automatically set up an admin account.
        </p>
      </div>

      <CreateArtistForm
        onSuccess={(artist) => {
          setTimeout(() => {
            router.push("/dashboard");
          }, 2000);
        }}
      />
    </div>
  );
}
