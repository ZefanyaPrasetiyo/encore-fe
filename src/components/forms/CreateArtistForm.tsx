"use client";

import { useState, useEffect } from "react";
import { apiClient } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, AlertCircle, Loader2 } from "lucide-react";

interface CreateArtistFormProps {
  onSuccess?: (artist: any) => void;
}

type AdminMode = "existing" | "create";

export function CreateArtistForm({ onSuccess }: CreateArtistFormProps) {
  // Form state
  const [artistName, setArtistName] = useState("");
  const [artistDescription, setArtistDescription] = useState("");
  const [adminMode, setAdminMode] = useState<AdminMode>("create");

  // Existing admin mode
  const [adminId, setAdminId] = useState("");
  const [existingAdmins, setExistingAdmins] = useState<any[]>([]);

  // Create admin mode
  const [adminEmail, setAdminEmail] = useState("");
  const [adminName, setAdminName] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [passwordStrength, setPasswordStrength] = useState<"weak" | "medium" | "strong">("weak");

  // UI state
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [successData, setSuccessData] = useState<any>(null);

  // Calculate password strength
  useEffect(() => {
    if (adminPassword.length < 8) {
      setPasswordStrength("weak");
    } else if (adminPassword.length < 12 || !/[A-Z]/.test(adminPassword) || !/[0-9]/.test(adminPassword)) {
      setPasswordStrength("medium");
    } else {
      setPasswordStrength("strong");
    }
  }, [adminPassword]);

  const validateForm = (): boolean => {
    if (!artistName.trim()) {
      setError("Artist name is required");
      return false;
    }
    if (artistName.trim().length < 2 || artistName.trim().length > 100) {
      setError("Artist name must be between 2 and 100 characters");
      return false;
    }

    if (adminMode === "existing") {
      if (!adminId) {
        setError("Please select an admin");
        return false;
      }
    } else {
      if (!adminEmail.trim()) {
        setError("Admin email is required");
        return false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(adminEmail)) {
        setError("Invalid email format");
        return false;
      }
      if (!adminName.trim()) {
        setError("Admin name is required");
        return false;
      }
      if (adminName.trim().length < 2) {
        setError("Admin name must be at least 2 characters");
        return false;
      }
      if (adminPassword.length < 8) {
        setError("Password must be at least 8 characters");
        return false;
      }
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    try {
      const payload: any = {
        name: artistName.trim(),
      };

      if (artistDescription.trim()) {
        payload.description = artistDescription.trim();
      }

      if (adminMode === "existing") {
        payload.admin_id = adminId;
      } else {
        payload.admin_email = adminEmail.trim();
        payload.admin_name = adminName.trim();
        payload.admin_password = adminPassword;
      }

      console.log("[CreateArtistForm] Submitting payload:", payload);

      const response = await apiClient.createArtist(payload);
      console.log("[CreateArtistForm] Response:", response);

      setSuccessData(response.data);
      setSuccess(true);
      
      // Reset form
      setArtistName("");
      setArtistDescription("");
      setAdminMode("create");
      setAdminId("");
      setAdminEmail("");
      setAdminName("");
      setAdminPassword("");

      if (onSuccess) {
        onSuccess(response.data);
      }
    } catch (err: any) {
      console.error("[CreateArtistForm] Error:", err);
      setError(err.message || "Failed to create artist");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>Create New Artist</CardTitle>
          <CardDescription>Create a new artist with an admin account</CardDescription>
        </CardHeader>
        <CardContent>
          {/* Success Message */}
          {success && successData && (
            <div className="mb-6 p-4 bg-green-900/20 border border-green-700 rounded-lg">
              <div className="flex gap-3 mb-3">
                <Check className="size-5 text-green-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-green-400 mb-1">Artist created successfully!</p>
                  <div className="text-sm text-green-300 space-y-1">
                    <p><span className="font-medium">Artist ID:</span> {successData.id}</p>
                    <p><span className="font-medium">Artist Name:</span> {successData.name}</p>
                    {successData.admin && (
                      <>
                        <p><span className="font-medium">Admin Email:</span> {successData.admin.email}</p>
                        <p><span className="font-medium">Admin Name:</span> {successData.admin.full_name}</p>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-900/20 border border-red-700 rounded-lg flex gap-3">
              <AlertCircle className="size-5 text-red-400 shrink-0 mt-0.5" />
              <p className="text-red-400 text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Artist Section */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Artist Name <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={artistName}
                  onChange={(e) => setArtistName(e.target.value)}
                  placeholder="e.g., The Weeknd, Taylor Swift"
                  disabled={isLoading}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-500 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                />
                <p className="text-xs text-slate-400 mt-1">Between 2-100 characters</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Description
                </label>
                <textarea
                  value={artistDescription}
                  onChange={(e) => setArtistDescription(e.target.value)}
                  placeholder="Artist bio or description..."
                  disabled={isLoading}
                  rows={3}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-500 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                />
              </div>
            </div>

            {/* Admin Mode Toggle */}
            <div className="border-t border-slate-600 pt-6">
              <label className="block text-sm font-medium text-slate-300 mb-3">
                Admin Account <span className="text-red-400">*</span>
              </label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    value="create"
                    checked={adminMode === "create"}
                    onChange={(e) => setAdminMode(e.target.value as AdminMode)}
                    disabled={isLoading}
                    className="w-4 h-4"
                  />
                  <span className="text-sm text-slate-300">Create New Admin</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    value="existing"
                    checked={adminMode === "existing"}
                    onChange={(e) => setAdminMode(e.target.value as AdminMode)}
                    disabled={isLoading}
                    className="w-4 h-4"
                  />
                  <span className="text-sm text-slate-300">Use Existing Admin</span>
                </label>
              </div>
            </div>

            {/* Admin Fields - Conditional */}
            {adminMode === "create" ? (
              <div className="space-y-4 bg-slate-800/50 p-4 rounded border border-slate-700">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Admin Email <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="email"
                    value={adminEmail}
                    onChange={(e) => setAdminEmail(e.target.value)}
                    placeholder="admin@artist.com"
                    disabled={isLoading}
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-500 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Admin Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={adminName}
                    onChange={(e) => setAdminName(e.target.value)}
                    placeholder="e.g., John Manager"
                    disabled={isLoading}
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-500 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Password <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="password"
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    placeholder="••••••••"
                    disabled={isLoading}
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-500 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                  />
                  <div className="mt-2 flex items-center gap-2">
                    <div className="flex gap-1 flex-1">
                      <div className={`h-1 flex-1 rounded ${passwordStrength === "weak" ? "bg-red-500" : "bg-slate-600"}`} />
                      <div className={`h-1 flex-1 rounded ${passwordStrength === "strong" ? "bg-yellow-500" : passwordStrength === "medium" ? "bg-yellow-500" : "bg-slate-600"}`} />
                      <div className={`h-1 flex-1 rounded ${passwordStrength === "strong" ? "bg-green-500" : "bg-slate-600"}`} />
                    </div>
                    <span className={`text-xs font-medium ${
                      passwordStrength === "weak" ? "text-red-400" : 
                      passwordStrength === "medium" ? "text-yellow-400" : 
                      "text-green-400"
                    }`}>
                      {passwordStrength.charAt(0).toUpperCase() + passwordStrength.slice(1)}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">Minimum 8 characters</p>
                </div>
              </div>
            ) : (
              <div className="bg-slate-800/50 p-4 rounded border border-slate-700">
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Select Admin <span className="text-red-400">*</span>
                </label>
                <select
                  value={adminId}
                  onChange={(e) => setAdminId(e.target.value)}
                  disabled={isLoading || existingAdmins.length === 0}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                >
                  <option value="">Choose an admin...</option>
                  {existingAdmins.map((admin) => (
                    <option key={admin.id} value={admin.id}>
                      {admin.full_name} ({admin.email})
                    </option>
                  ))}
                </select>
                {existingAdmins.length === 0 && (
                  <p className="text-xs text-slate-400 mt-2">No existing admins found</p>
                )}
              </div>
            )}

            {/* Submit Button */}
            <div className="flex gap-3 pt-4">
              <Button
                type="submit"
                disabled={isLoading}
                className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-medium"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Creating...
                  </>
                ) : (
                  "Create Artist"
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
