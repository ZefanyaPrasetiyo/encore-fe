"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiClient, AuthUser } from "@/lib/api";
import { Trash2, Edit2, Loader2, Plus } from "lucide-react";

interface VenueCategory {
  id: string;
  name: string;
  created_at: string;
  updated_at: string;
}

interface EditingCategory {
  id: string;
  name: string;
}

export default function ManageVenueCategoriesPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<VenueCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<AuthUser | undefined>(undefined);
  const [error, setError] = useState<string>("");
  const [editingCategory, setEditingCategory] = useState<EditingCategory | null>(null);
  const [editForm, setEditForm] = useState({ name: "" });
  const [isSaving, setIsSaving] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [createForm, setCreateForm] = useState({ name: "" });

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

        // Fetch categories
        const res = await apiClient.getVenueCategories();
        setCategories(res.data || []);
      } catch (err: any) {
        console.error("Error fetching data:", err);
        setError(err.message || "Failed to load data");
      } finally {
        setLoading(false);
      }
    };

    checkAuthAndFetch();
  }, []);

  const handleCreate = async () => {
    if (!createForm.name.trim()) {
      setError("Category name is required");
      return;
    }

    try {
      setIsCreating(true);
      const res = await apiClient.createVenueCategory({ name: createForm.name });

      // Add to list
      if (res.data) {
        setCategories([...categories, res.data]);
      }

      setCreateForm({ name: "" });
      setError("");
    } catch (err: any) {
      console.error("Error creating category:", err);
      setError(err.message || "Failed to create category");
    } finally {
      setIsCreating(false);
    }
  };

  const handleEdit = (category: VenueCategory) => {
    setEditingCategory({ id: category.id, name: category.name });
    setEditForm({ name: category.name });
  };

  const handleSaveEdit = async () => {
    if (!editingCategory) return;

    if (!editForm.name.trim()) {
      setError("Category name is required");
      return;
    }

    try {
      setIsSaving(true);
      await apiClient.updateVenueCategory(editingCategory.id, {
        name: editForm.name,
      });

      // Update local list
      setCategories(
        categories.map((c) =>
          c.id === editingCategory.id ? { ...c, name: editForm.name } : c
        )
      );

      setEditingCategory(null);
      setError("");
    } catch (err: any) {
      console.error("Error updating category:", err);
      setError(err.message || "Failed to update category");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      setIsDeleting(true);
      await apiClient.deleteVenueCategory(id);

      // Remove from list
      setCategories(categories.filter((c) => c.id !== id));
      setDeleteConfirm(null);
      setError("");
    } catch (err: any) {
      console.error("Error deleting category:", err);
      setError(err.message || "Failed to delete category");
    } finally {
      setIsDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#160720] flex items-center justify-center">
        <div className="text-[#F5EFF7] flex items-center gap-2">
          <Loader2 className="h-6 w-6 animate-spin text-[#8F1330]" />
          Loading...
        </div>
      </div>
    );
  }

  if (user?.role !== "superadmin") {
    return (
      <div className="min-h-screen bg-[#160720] flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl font-bold text-[#8F1330]">Access Denied</p>
          <p className="text-sm mt-2 text-[#CBBCD6]">Only SuperAdmin can access this page</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#160720] p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-[#F5EFF7] mb-2">Venue Categories</h1>
          <p className="text-[#CBBCD6]">Manage venue categories for your platform</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-[#8F1330]/10 border border-[#8F1330]/30 rounded-lg p-4 mb-6">
            <p className="text-[#CBBCD6]">{error}</p>
          </div>
        )}

        {/* Create Form */}
        <div className="bg-[#4E326D]/30 border border-[#7B5B9E] rounded-lg p-6 mb-8">
          <h2 className="text-xl font-bold text-[#F5EFF7] mb-4">Create New Category</h2>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Category name (e.g., Indoor, Outdoor, Large)"
              value={createForm.name}
              onChange={(e) => setCreateForm({ name: e.target.value })}
              className="flex-1 px-3 py-2 bg-[#160720]/60 border border-[#7B5B9E] rounded text-[#F5EFF7] placeholder-[#CBBCD6]/40 focus:outline-none focus:border-[#8F1330] focus:ring-1 focus:ring-[#8F1330]/30"
            />
            <button
              onClick={handleCreate}
              disabled={isCreating || !createForm.name.trim()}
              className="px-4 py-2 bg-[#8F1330] hover:bg-[#A01A3F] disabled:bg-[#7B5B9E] text-[#F5EFF7] rounded font-medium transition flex items-center gap-2 shadow-lg"
            >
              {isCreating && <Loader2 className="h-4 w-4 animate-spin" />}
              <Plus className="h-4 w-4" />
              Create
            </button>
          </div>
        </div>

        {/* Categories List */}
        {categories.length === 0 ? (
          <div className="bg-[#4E326D]/30 border border-[#7B5B9E] rounded-lg p-8 text-center">
            <p className="text-[#CBBCD6]">No categories yet. Create one to get started!</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {categories.map((category) => (
              <div key={category.id} className="bg-[#4E326D]/30 border border-[#7B5B9E] rounded-lg p-6 hover:border-[#8F1330] transition">
                {editingCategory?.id === category.id ? (
                  // Edit Mode
                  <div className="space-y-4">
                    <input
                      type="text"
                      value={editForm.name}
                      onChange={(e) => setEditForm({ name: e.target.value })}
                      className="w-full px-3 py-2 bg-[#160720]/60 border border-[#7B5B9E] rounded text-[#F5EFF7] placeholder-[#CBBCD6]/40 focus:outline-none focus:border-[#8F1330] focus:ring-1 focus:ring-[#8F1330]/30"
                    />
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
                        onClick={() => setEditingCategory(null)}
                        className="px-4 py-2 bg-[#4E326D] hover:bg-[#4E326D]/80 text-[#F5EFF7] rounded font-medium transition"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  // View Mode
                  <>
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-[#F5EFF7]">{category.name}</h3>
                        <p className="text-[#CBBCD6] text-sm">ID: {category.id}</p>
                      </div>
                    </div>

                    <div className="text-xs text-[#7B5B9E] mb-4">
                      Created: {new Date(category.created_at).toLocaleDateString()}
                    </div>

                    {/* Actions */}
                    {deleteConfirm === category.id ? (
                      <div className="bg-[#8F1330]/10 border border-[#8F1330]/30 rounded p-4">
                        <p className="text-[#CBBCD6] mb-4">
                          Are you sure you want to delete this category? This action cannot be undone.
                        </p>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleDelete(category.id)}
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
                          onClick={() => handleEdit(category)}
                          className="px-4 py-2 bg-[#8F1330]/20 hover:bg-[#8F1330]/40 border border-[#8F1330] text-[#8F1330] rounded font-medium transition flex items-center gap-2"
                        >
                          <Edit2 className="h-4 w-4" />
                          Edit
                        </button>
                        <button
                          onClick={() => setDeleteConfirm(category.id)}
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
