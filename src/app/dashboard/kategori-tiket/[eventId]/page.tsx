"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { apiClient } from "@/lib/api";

interface Benefit {
  id: string;
  name: string;
  description: string;
}

interface TicketCategory {
  id: string;
  name: string;
  price: number;
  quota: number;
  is_active: boolean;
  benefits?: Array<{ id: string; name: string; description: string }>;
  created_at: string;
}

interface Event {
  id: string;
  title: string;
  start_date: string;
  status: string;
}

export default function ManageKategoriTiketPage() {
  const { user, isLoading: authLoading } = useAuth();
  const params = useParams();
  const eventId = params.eventId as string;

  const [event, setEvent] = useState<Event | null>(null);
  const [categories, setCategories] = useState<TicketCategory[]>([]);
  const [benefits, setBenefits] = useState<Benefit[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState<TicketCategory | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    quota: "",
    benefit_ids: [] as string[],
  });

  // Fetch event and categories
  useEffect(() => {
    if (authLoading) return;

    const fetchData = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // Fetch event (includes ticket_categories)
        const eventResponse = await apiClient.getEvent(eventId);
        const eventData = eventResponse.data || eventResponse;
        setEvent(eventData);

        // Extract ticket categories from event response
        const categoriesData = eventData.ticket_categories || [];
        setCategories(categoriesData);

        // Fetch all benefits
        const benefitsResponse = await apiClient.getBenefits();
        const benefitsData = Array.isArray(benefitsResponse)
          ? benefitsResponse
          : benefitsResponse.data || [];
        setBenefits(benefitsData);
      } catch (err: any) {
        setError(err.message || "Failed to fetch data");
        console.error("Error fetching data:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [eventId, authLoading]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleBenefitToggle = (benefitId: string) => {
    setFormData((prev) => ({
      ...prev,
      benefit_ids: prev.benefit_ids.includes(benefitId)
        ? prev.benefit_ids.filter((id) => id !== benefitId)
        : [...prev.benefit_ids, benefitId],
    }));
  };

  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      if (editingCategory) {
        // Update existing category
        const payload = {
          name: formData.name,
          price: parseInt(formData.price),
          quota: parseInt(formData.quota),
          benefits: formData.benefit_ids, // Changed from benefit_ids to benefits
        };

        const updateResponse = await apiClient.updateTicketCategory(editingCategory.id, payload);
        const updatedCategory = updateResponse.data || updateResponse;

        // Optimistic update state
        setCategories((prev) =>
          prev.map((c) => (c.id === editingCategory.id ? { ...c, ...updatedCategory } : c))
        );
      } else {
        // Create new category
        const payload = {
          event_id: eventId,
          name: formData.name,
          price: parseInt(formData.price),
          quota: parseInt(formData.quota),
          benefits: formData.benefit_ids, // Changed from benefit_ids to benefits
        };

        const createResponse = await apiClient.createTicketCategory(payload);
        const newCategory = createResponse.data || createResponse;

        // Optimistic update state
        setCategories((prev) => [...prev, newCategory]);
      }

      // Reset form
      setFormData({ name: "", price: "", quota: "", benefit_ids: [] });
      setShowAddForm(false);
      setEditingCategory(null);
    } catch (err: any) {
      setError(err.message || "Failed to save category");
      console.error("Error saving category:", err);
    }
  };

  const handleDeleteCategory = async (categoryId: string) => {
    if (!confirm("Apakah Anda yakin ingin menghapus kategori ini?")) return;

    try {
      await apiClient.deleteTicketCategory(categoryId);

      // Remove from local state
      setCategories((prev) => prev.filter((c) => c.id !== categoryId));
    } catch (err: any) {
      setError(err.message || "Failed to delete category");
      console.error("Error deleting category:", err);
    }
  };

  if (authLoading) return <div className="p-8 text-center">Loading...</div>;
  if (!user) return <div className="p-8 text-center">Not authenticated</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link href="/dashboard/kategori-tiket" className="text-purple-400 hover:text-purple-300 mb-4 inline-block">
            ← Kembali ke Daftar Event
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Kelola Kategori Tiket</h1>
            {event && (
              <p className="text-slate-400">
                {event.title} • {new Date(event.start_date).toLocaleDateString("id-ID")}
              </p>
            )}
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 p-4 bg-red-900/20 border border-red-700 text-red-400 rounded">
            {error}
          </div>
        )}

        {/* Loading */}
        {isLoading && <div className="text-center py-12 text-slate-400">Loading categories...</div>}

        {/* Categories List */}
        {!isLoading && categories.length === 0 && (
          <div className="text-center py-12 bg-slate-800/50 rounded border border-slate-700 mb-6">
            <p className="text-slate-400 mb-4">Belum ada kategori tiket</p>
            <button
              onClick={() => setShowAddForm(true)}
              className="inline-block px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded transition"
            >
              + Tambah Kategori
            </button>
          </div>
        )}

        {!isLoading && categories.length > 0 && (
          <div className="space-y-4 mb-8">
            {categories.map((category) => (
              <div
                key={category.id}
                className="bg-slate-800 border border-slate-700 rounded-lg p-6"
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white mb-2">{category.name}</h3>
                    <div className="flex gap-6 text-sm text-slate-400 mb-3">
                      <span>Harga: Rp {category.price.toLocaleString("id-ID")}</span>
                      <span>Kuota: {category.quota} tiket</span>
                      <span className={category.is_active ? "text-green-400" : "text-red-400"}>
                        {category.is_active ? "Aktif" : "Tidak Aktif"}
                      </span>
                    </div>

                    {/* Benefits Display */}
                    {category.benefits && category.benefits.length > 0 && (
                      <div className="mt-3">
                        <p className="text-xs font-medium text-slate-300 mb-2">Benefit:</p>
                        <div className="flex flex-wrap gap-2">
                          {category.benefits.map((benefit) => (
                            <span
                              key={benefit.id}
                              className="inline-block px-2 py-1 bg-purple-900/30 border border-purple-700 text-purple-300 text-xs rounded"
                            >
                              {benefit.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setEditingCategory(category);
                        setFormData({
                          name: category.name,
                          price: category.price.toString(),
                          quota: category.quota.toString(),
                          benefit_ids: category.benefits?.map((b) => b.id) || [],
                        });
                        setShowAddForm(true);
                      }}
                      className="px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteCategory(category.id)}
                      className="px-3 py-2 bg-red-900/30 hover:bg-red-900/50 border border-red-700 text-red-400 text-sm font-medium rounded transition"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add/Edit Form */}
        {(showAddForm || editingCategory) && (
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 mb-8">
            <h3 className="text-xl font-semibold text-white mb-4">
              {editingCategory ? "Edit Kategori Tiket" : "Tambah Kategori Tiket"}
            </h3>
            <form onSubmit={handleSubmitForm} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Nama Kategori *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Contoh: VIP, Regular, Student"
                  required
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Harga (IDR) *</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="100000"
                    required
                    min="0"
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Kuota *</label>
                  <input
                    type="number"
                    name="quota"
                    value={formData.quota}
                    onChange={handleChange}
                    placeholder="100"
                    required
                    min="0"
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                  />
                </div>
              </div>

              {/* Benefits Selection */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-3">
                  Pilih Benefit (Fasilitas)
                </label>
                <div className="space-y-2 bg-slate-700/30 border border-slate-600 rounded p-4 max-h-48 overflow-y-auto">
                  {benefits.length === 0 ? (
                    <p className="text-slate-400 text-sm">Tidak ada benefit tersedia</p>
                  ) : (
                    benefits.map((benefit) => (
                      <div key={benefit.id} className="flex items-start gap-2">
                        <input
                          type="checkbox"
                          id={`benefit-${benefit.id}`}
                          checked={formData.benefit_ids.includes(benefit.id)}
                          onChange={() => handleBenefitToggle(benefit.id)}
                          className="mt-1 w-4 h-4 rounded border-slate-500 bg-slate-600 text-purple-600 focus:ring-2 focus:ring-purple-500"
                        />
                        <label
                          htmlFor={`benefit-${benefit.id}`}
                          className="flex-1 cursor-pointer"
                        >
                          <p className="text-sm font-medium text-slate-300">{benefit.name}</p>
                          <p className="text-xs text-slate-400">{benefit.description}</p>
                        </label>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="flex gap-2 pt-4">
                <button
                  type="submit"
                  className="flex-1 py-2 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded transition"
                >
                  {editingCategory ? "Simpan Perubahan" : "Tambah Kategori"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowAddForm(false);
                    setEditingCategory(null);
                    setFormData({ name: "", price: "", quota: "", benefit_ids: [] });
                  }}
                  className="flex-1 py-2 bg-slate-700 hover:bg-slate-600 text-white font-medium rounded transition"
                >
                  Batal
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Add Button */}
        {!showAddForm && !editingCategory && categories.length > 0 && (
          <button
            onClick={() => setShowAddForm(true)}
            className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded transition"
          >
            + Tambah Kategori
          </button>
        )}
      </div>
    </div>
  );
}
