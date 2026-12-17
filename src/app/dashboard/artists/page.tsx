"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiClient, AuthUser } from "@/lib/api";
import { AlertCircle, Trash2, Edit2, Loader2 } from "lucide-react";

interface Artist {
  id: string;
  name: string;
  description: string;
  admin_id: string;
  admin: {
    id: string;
    full_name: string;
    email: string;
  };
  created_by_id: string;
  created_by: {
    id: string;
    full_name: string;
    email: string;
  };
  created_at: string;
}

interface EditingArtist {
  id: string;
  name: string;
  description: string;
}

export default function ManageArtistsPage() {
  const router = useRouter();
  const [artists, setArtists] = useState<Artist[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<AuthUser | undefined>(undefined);
  const [error, setError] = useState<string>("");
  const [editingArtist, setEditingArtist] = useState<EditingArtist | null>(null);
  const [editForm, setEditForm] = useState({ name: "", description: "" });
  const [isSaving, setIsSaving] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const checkAuthAndFetch = async () => {
      try {
        // Check user auth
        const userRes = await apiClient.getCurrentUser();
        const userData = userRes.data;
        setUser(userData);

        // Only SuperAdmin can access
        if (userData?.role !== "superadmin") {
          return;
        }

        // Fetch artists list
        const res = await apiClient.getArtists();
        const artistsList = res.data || [];

        // Fetch detail for each artist to get admin data
        const artistsWithDetail = await Promise.all(
          artistsList.map(async (artist: any) => {
            try {
              const detailRes = await apiClient.getArtist(artist.id);
              return detailRes.data;
            } catch (err) {
              console.error(`Failed to fetch detail for artist ${artist.id}:`, err);
              return artist; // Fallback to list data if detail fetch fails
            }
          })
        );

        setArtists(artistsWithDetail);
      } catch (err: any) {
        console.error("Error fetching data:", err);
        setError(err.message || "Failed to load data");
      } finally {
        setLoading(false);
      }
    };

    checkAuthAndFetch();
  }, []);

  const handleEdit = (artist: Artist) => {
    setEditingArtist({ id: artist.id, name: artist.name, description: artist.description });
    setEditForm({ name: artist.name, description: artist.description });
  };

  const handleSaveEdit = async () => {
    if (!editingArtist) return;

    try {
      setIsSaving(true);
      await apiClient.updateArtist(editingArtist.id, {
        name: editForm.name,
        description: editForm.description,
      });

      // Update local list
      setArtists(
        artists.map((a) =>
          a.id === editingArtist.id
            ? { ...a, name: editForm.name, description: editForm.description }
            : a
        )
      );

      setEditingArtist(null);
    } catch (err: any) {
      console.error("Error updating artist:", err);
      setError(err.message || "Failed to update artist");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (artistId: string) => {
    try {
      setIsDeleting(true);
      await apiClient.deleteArtist(artistId);

      // Remove from local list
      setArtists(artists.filter((a) => a.id !== artistId));
      setDeleteConfirm(null);
    } catch (err: any) {
      console.error("Error deleting artist:", err);
      setError(err.message || "Failed to delete artist");
    } finally {
      setIsDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#160720] p-4 md:p-8">
        <div className="flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-[#8F1330]" />
        </div>
      </div>
    );
  }

  if (user?.role !== "superadmin") {
    return (
      <div className="min-h-screen bg-[#160720] p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-[#8F1330]/10 border border-[#8F1330]/30 rounded-lg p-4 flex items-center gap-3">
            <AlertCircle className="h-5 w-5 text-[#8F1330]" />
            <p className="text-[#CBBCD6]">Access Denied: Only SuperAdmin can manage artists</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#160720] p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#F5EFF7] mb-2">Manage Artists</h1>
          <p className="text-[#CBBCD6]">View, edit, and delete all artists</p>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 bg-[#8F1330]/10 border border-[#8F1330]/30 rounded-lg p-4 flex items-center gap-3">
            <AlertCircle className="h-5 w-5 text-[#8F1330]" />
            <p className="text-[#CBBCD6]">{error}</p>
          </div>
        )}

        {/* Artists List */}
        {artists.length === 0 ? (
          <div className="bg-[#4E326D]/30 rounded-lg p-8 text-center border border-[#7B5B9E]">
            <p className="text-[#CBBCD6]">No artists found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {artists.map((artist) => (
              <div
                key={artist.id}
                className="bg-[#4E326D]/30 rounded-lg p-6 border border-[#7B5B9E] hover:border-[#8F1330] transition"
              >
                {/* Edit Mode */}
                {editingArtist?.id === artist.id ? (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-[#F5EFF7] mb-2">
                        Artist Name
                      </label>
                      <input
                        type="text"
                        value={editForm.name}
                        onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                        className="w-full px-3 py-2 bg-[#160720]/60 border border-[#7B5B9E] rounded text-[#F5EFF7] placeholder-[#CBBCD6]/40 focus:outline-none focus:border-[#8F1330] focus:ring-1 focus:ring-[#8F1330]/30"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#F5EFF7] mb-2">
                        Description
                      </label>
                      <textarea
                        value={editForm.description}
                        onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                        rows={3}
                        className="w-full px-3 py-2 bg-[#160720]/60 border border-[#7B5B9E] rounded text-[#F5EFF7] placeholder-[#CBBCD6]/40 focus:outline-none focus:border-[#8F1330] focus:ring-1 focus:ring-[#8F1330]/30"
                      />
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={handleSaveEdit}
                        disabled={isSaving}
                        className="px-4 py-2 bg-[#8F1330] hover:bg-[#A01A3F] disabled:bg-[#7B5B9E] text-[#F5EFF7] rounded font-medium transition flex items-center gap-2"
                      >
                        {isSaving && <Loader2 className="h-4 w-4 animate-spin" />}
                        Save
                      </button>
                      <button
                        onClick={() => setEditingArtist(null)}
                        className="px-4 py-2 bg-[#4E326D] hover:bg-[#4E326D]/80 text-[#F5EFF7] rounded font-medium transition"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    {/* View Mode */}
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-[#F5EFF7]">{artist.name}</h3>
                        <p className="text-[#CBBCD6] text-sm">ID: {artist.id}</p>
                      </div>
                    </div>

                    <div className="mb-6">
                      <p className="text-[#CBBCD6] text-sm leading-relaxed">{artist.description || "No description"}</p>
                    </div>

                    {artist.admin_id && (
                      <div className="mb-4 p-3 bg-[#160720]/40 rounded border border-[#7B5B9E]">
                        <p className="text-xs text-[#7B5B9E] mb-1">Admin ID</p>
                        <p className="text-[#F5EFF7] font-mono text-sm break-all">{artist.admin_id}</p>
                      </div>
                    )}

                    <div className="text-xs text-[#7B5B9E] mb-4">
                      Created: {new Date(artist.created_at).toLocaleDateString()}
                    </div>

                    {/* Actions */}
                    {deleteConfirm === artist.id ? (
                      <div className="bg-[#8F1330]/10 border border-[#8F1330]/30 rounded p-4">
                        <p className="text-[#CBBCD6] mb-4">
                          Are you sure you want to delete this artist? This action cannot be undone.
                        </p>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleDelete(artist.id)}
                            disabled={isDeleting}
                            className="px-4 py-2 bg-[#8F1330] hover:bg-[#A01A3F] disabled:bg-[#7B5B9E] text-[#F5EFF7] rounded font-medium transition flex items-center gap-2"
                          >
                            {isDeleting && <Loader2 className="h-4 w-4 animate-spin" />}
                            Delete
                          </button>
                          <button
                            onClick={() => setDeleteConfirm(null)}
                            className="px-4 py-2 bg-[#4E326D] hover:bg-[#4E326D]/80 text-[#F5EFF7] rounded font-medium transition"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(artist)}
                          className="px-4 py-2 bg-[#8F1330]/20 hover:bg-[#8F1330]/40 border border-[#8F1330] text-[#8F1330] rounded font-medium transition flex items-center gap-2"
                        >
                          <Edit2 className="h-4 w-4" />
                          Edit
                        </button>
                        <button
                          onClick={() => setDeleteConfirm(artist.id)}
                          className="px-4 py-2 bg-[#8F1330] hover:bg-[#A01A3F] text-[#F5EFF7] rounded font-medium transition flex items-center gap-2"
                        >
                          <Trash2 className="h-4 w-4" />
                          Delete
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
