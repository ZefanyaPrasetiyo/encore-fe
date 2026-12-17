"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { apiClient } from "@/lib/api";
import { Sparkles, Plus, Edit2, Trash2, Gift } from "lucide-react";

interface Benefit {
  id: string;
  name: string;
  description: string;
  created_at?: string;
}

export default function MasterBenefitsPage() {
  const { user, isLoading: authLoading } = useAuth();
  const [benefits, setBenefits] = useState<Benefit[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingBenefit, setEditingBenefit] = useState<Benefit | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  // Fetch benefits
  useEffect(() => {
    if (authLoading) return;

    const fetchBenefits = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const response = await apiClient.getBenefits();
        const data = Array.isArray(response) ? response : response.data || [];
        setBenefits(data);
      } catch (err: any) {
        setError(err.message || "Gagal mengambil data benefits");
        console.error("Error fetching benefits:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBenefits();
  }, [authLoading]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      if (editingBenefit) {
        // Update benefit
        const response = await apiClient.request(`/benefits/${editingBenefit.id}`, {
          method: "PATCH",
          body: JSON.stringify(formData),
        });
        const updated = response.data || response;

        setBenefits((prev) =>
          prev.map((b) => (b.id === editingBenefit.id ? { ...b, ...updated } : b))
        );
      } else {
        // Create benefit
        const response = await apiClient.request("/benefits", {
          method: "POST",
          body: JSON.stringify(formData),
        });
        const created = response.data || response;

        setBenefits((prev) => [...prev, created]);
      }

      // Reset form
      setFormData({ name: "", description: "" });
      setShowForm(false);
      setEditingBenefit(null);
    } catch (err: any) {
      setError(err.message || "Gagal menyimpan benefit");
      console.error("Error saving benefit:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Apakah Anda yakin ingin menghapus benefit ini?")) return;

    try {
      await apiClient.request(`/benefits/${id}`, {
        method: "DELETE",
      });

      setBenefits((prev) => prev.filter((b) => b.id !== id));
    } catch (err: any) {
      setError(err.message || "Gagal menghapus benefit");
      console.error("Error deleting benefit:", err);
    }
  };

  if (authLoading || isLoading)
    return <div className="p-8 text-center">Loading...</div>;
  if (!user) return <div className="p-8 text-center">Not authenticated</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
              <Gift className="w-8 h-8 text-purple-400" />
              Master Data Benefit
            </h1>
            <p className="text-slate-400">
              Kelola daftar benefit/fasilitas yang dapat di-assign ke kategori tiket
            </p>
          </div>
          {!showForm && (
            <button
              onClick={() => {
                setEditingBenefit(null);
                setFormData({ name: "", description: "" });
                setShowForm(true);
              }}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg flex items-center gap-2 transition"
            >
              <Plus className="w-4 h-4" />
              Tambah Benefit
            </button>
          )}
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 p-4 bg-red-900/20 border border-red-700 text-red-400 rounded-lg">
            {error}
          </div>
        )}

        {/* Add/Edit Form */}
        {showForm && (
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 mb-8 shadow-xl">
            <h3 className="text-xl font-semibold text-white mb-4">
              {editingBenefit ? "Edit Benefit" : "Tambah Benefit Baru"}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Nama Benefit *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Contoh: VIP Lounge Access, Free Merchandise"
                  required
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Deskripsi
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Penjelasan fasilitas atau keuntungan ini..."
                  rows={3}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 py-2 bg-purple-600 hover:bg-purple-700 disabled:bg-slate-600 text-white font-medium rounded transition"
                >
                  {isSubmitting
                    ? "Menyimpan..."
                    : editingBenefit
                    ? "Simpan Perubahan"
                    : "Tambah Benefit"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingBenefit(null);
                    setFormData({ name: "", description: "" });
                  }}
                  className="flex-1 py-2 bg-slate-700 hover:bg-slate-600 text-white font-medium rounded transition"
                >
                  Batal
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Benefits Grid */}
        {benefits.length === 0 ? (
          <div className="text-center py-16 bg-slate-800/50 rounded-lg border border-slate-700">
            <Sparkles className="w-12 h-12 text-slate-500 mx-auto mb-3" />
            <p className="text-slate-400 mb-4">Belum ada benefit yang terdaftar</p>
            {!showForm && (
              <button
                onClick={() => setShowForm(true)}
                className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded transition inline-flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Tambah Benefit Pertama
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit) => (
              <div
                key={benefit.id}
                className="bg-slate-800 border border-slate-700 rounded-lg p-6 flex flex-col justify-between hover:border-purple-500 transition group"
              >
                <div>
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-lg font-bold text-white group-hover:text-purple-400 transition">
                      {benefit.name}
                    </h3>
                  </div>
                  {benefit.description && (
                    <p className="text-slate-400 text-sm mb-4 line-clamp-3">
                      {benefit.description}
                    </p>
                  )}
                </div>

                <div className="flex gap-2 pt-4 border-t border-slate-700/50">
                  <button
                    onClick={() => {
                      setEditingBenefit(benefit);
                      setFormData({
                        name: benefit.name,
                        description: benefit.description || "",
                      });
                      setShowForm(true);
                    }}
                    className="flex-1 py-1.5 px-3 bg-blue-600/20 hover:bg-blue-600/40 border border-blue-500/30 text-blue-400 text-xs font-medium rounded flex items-center justify-center gap-1 transition"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(benefit.id)}
                    className="flex-1 py-1.5 px-3 bg-red-900/20 hover:bg-red-900/40 border border-red-700/30 text-red-400 text-xs font-medium rounded flex items-center justify-center gap-1 transition"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
