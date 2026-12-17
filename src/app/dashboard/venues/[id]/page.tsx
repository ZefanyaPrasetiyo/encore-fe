"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { apiClient, AuthUser } from "@/lib/api";
import { Loader2, ArrowLeft, Building2, MapPin, Users, Tag, Trash2 } from "lucide-react";

interface VenueCategory {
  id: string;
  name: string;
}

interface Venue {
  id: string;
  name: string;
  address: string;
  city: string;
  capacity: number;
  venue_category_id: string;
  venue_category: {
    id: string;
    name: string;
  };
  created_at: string;
  updated_at: string;
}

export default function EditVenuePage() {
  const router = useRouter();
  const params = useParams();
  const venueId = params.id as string;

  const [venue, setVenue] = useState<Venue | null>(null);
  const [categories, setCategories] = useState<{id: string, name: string}[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingCategories, setIsLoadingCategories] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    address: "",
    city: "",
    capacity: "",
    venue_category_id: "",
    artist_id: "",
  });

  // Fetch venue and categories
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        setIsLoadingCategories(true);
        setError(null);

        // Fetch venue
        const venueRes = await apiClient.getVenue(venueId);

        // Handle both wrapped { data: {...} } and plain {...} responses
        const venueData = venueRes.data || venueRes;

        if (venueData && venueData.id) {
          setVenue(venueData);

          setFormData({
            name: venueData.name || "",
            address: venueData.address || "",
            city: venueData.city || "",
            capacity: venueData.capacity?.toString() || "",
            venue_category_id: venueData.venue_category_id || "",
            artist_id: venueData.artist_id || "",
          });
        } else {
          setError("Venue not found");
        }

        // Fetch categories
        const catRes = await apiClient.getVenueCategories();
        if (Array.isArray(catRes.data)) {
          setCategories(catRes.data);
        } else if (catRes.data?.data && Array.isArray(catRes.data.data)) {
          setCategories(catRes.data.data);
        }
      } catch (err: any) {
        setError(err.message || "Failed to fetch data");
        console.error("Error fetching data:", err);
      } finally {
        setIsLoading(false);
        setIsLoadingCategories(false);
      }
    };

    fetchData();
  }, [venueId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSaving(true);

    try {
      const payload = {
        name: formData.name,
        address: formData.address,
        city: formData.city,
        capacity: parseInt(formData.capacity),
        venue_category_id: formData.venue_category_id,
        artist_id: formData.artist_id,
      };

      const response = await apiClient.updateVenue(venueId, payload);
      if (response.data) {
        router.push("/dashboard/venues");
      }
    } catch (err: any) {
      setError(err.message || "Failed to update venue");
      console.error("Error updating venue:", err);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    try {
      setIsDeleting(true);
      await apiClient.deleteVenue(venueId);
      router.push("/dashboard/venues");
    } catch (err: any) {
      setError(err.message || "Failed to delete venue");
      console.error("Error deleting venue:", err);
    } finally {
      setIsDeleting(false);
    }
  };

  if (isLoading) return <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-8"><Loader2 className="h-8 w-8 animate-spin text-white" /></div>;
  if (!venue) return <div className="p-8 text-center text-red-400">Venue not found</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link href="/dashboard/venues" className="text-purple-400 hover:text-purple-300 mb-4 inline-block flex items-center gap-1">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Venues
          </Link>
          <h1 className="text-3xl font-bold text-white mb-2">Edit Venue</h1>
          <p className="text-slate-400">Update venue details</p>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 p-4 bg-red-900/20 border border-red-700 text-red-400 rounded">
            {error}
          </div>
        )}

        {/* Form */}
        <div className="bg-slate-800 rounded-lg shadow-xl p-8 border border-slate-700 mb-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Venue Name */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-2">
                <Building2 className="h-4 w-4 text-purple-400" />
                Venue Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="e.g., Grand Concert Hall"
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              />
            </div>

            {/* Address */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-2">
                <MapPin className="h-4 w-4 text-purple-400" />
                Address *
              </label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                placeholder="Full address including street, number, etc."
                rows={3}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              />
            </div>

            {/* City */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-2">
                <svg className="h-4 w-4 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                City *
              </label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                required
                placeholder="e.g., Jakarta"
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              />
            </div>

            {/* Capacity */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-2">
                <svg className="h-4 w-4 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                Capacity *
              </label>
              <input
                type="number"
                name="capacity"
                value={formData.capacity}
                onChange={handleChange}
                required
                min="1"
                placeholder="e.g., 5000"
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              />
            </div>

            {/* Venue Category */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-2">
                <Tag className="h-4 w-4 text-purple-400" />
                Venue Category *
              </label>
              {isLoadingCategories ? (
                <div className="p-2 text-slate-400">Loading categories...</div>
              ) : (
                <select
                  name="venue_category_id"
                  value={formData.venue_category_id}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                >
                  <option value="">-- Select Category --</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              )}
            </div>

            {/* Actions */}
            <div className="flex gap-4 pt-6">
              <button
                type="submit"
                disabled={isSaving || isLoadingCategories}
                className="flex-1 py-2 bg-purple-600 hover:bg-purple-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-medium rounded transition flex items-center justify-center gap-2"
              >
                {isSaving ? (
                  <>
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Saving...
                  </>
                ) : (
                  <>
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Save Changes
                  </>
                )}
              </button>
              <Link
                href="/dashboard/venues"
                className="flex-1 py-2 px-4 bg-slate-700 hover:bg-slate-600 text-white font-medium rounded transition text-center flex items-center justify-center gap-2"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Cancel
              </Link>
            </div>
          </form>
        </div>

        {/* Delete Venue Section */}
        <div className="bg-red-900/20 border border-red-700 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-red-400 mb-2">Danger Zone</h3>
          <p className="text-red-300 text-sm mb-4">
            Deleting this venue will permanently remove it. This action cannot be undone.
          </p>
          <button
            onClick={() => setShowDeleteConfirm(true)}
            disabled={isDeleting}
            className="px-4 py-2 bg-red-900/30 hover:bg-red-900/50 border border-red-700 text-red-400 font-medium rounded transition disabled:opacity-50"
          >
            {isDeleting ? "Deleting..." : "Delete Venue"}
          </button>
        </div>

        {/* Delete Confirmation Dialog */}
        {showDeleteConfirm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-slate-800 rounded-lg p-6 max-w-md w-full border border-slate-700">
              <h2 className="text-lg font-bold text-white mb-4">Delete Venue</h2>
              <p className="text-slate-300 mb-4">
                Are you sure you want to delete <strong>{venue.name}</strong>? This action cannot be undone.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="flex-1 py-2 bg-red-600 hover:bg-red-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-medium rounded transition"
                >
                  {isDeleting ? "Deleting..." : "Yes, Delete Venue"}
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  disabled={isDeleting}
                  className="flex-1 py-2 bg-slate-700 hover:bg-slate-600 text-white font-medium rounded transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}