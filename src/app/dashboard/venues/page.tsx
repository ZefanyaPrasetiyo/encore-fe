"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { apiClient, AuthUser } from "@/lib/api";
import { Trash2, Edit2, Loader2, Plus, MapPin, Building2, Users } from "lucide-react";

interface Venue {
  id: string;
  name: string;
  address: string;
  city: string;
  capacity: number;
  artist_id: string;
  venue_category_id: string;
  venue_category: {
    id: string;
    name: string;
  };
  created_at: string;
  updated_at: string;
}

interface Artist {
  id: string;
  name: string;
}

export default function ManageVenuesPage() {
  const router = useRouter();
  const [venues, setVenues] = useState<Venue[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<AuthUser | undefined>(undefined);
  const [artist, setArtist] = useState<Artist | undefined>(undefined);
  const [error, setError] = useState<string>("");
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const checkAuthAndFetch = async () => {
      try {
        // Check user auth
        const userRes = await apiClient.getCurrentUser();
        const userData = userRes.data;
        setUser(userData);

        // Only Admin and SuperAdmin can access
        if (!["admin", "superadmin"].includes(userData?.role || "")) {
          return;
        }

        // If admin (not superadmin), get their artist info to filter venues
        if (userData?.role === "admin") {
          try {
            const artistRes = await apiClient.getMyArtist();
            const artistData = artistRes.data || artistRes;
            if (artistData?.id) {
              setArtist(artistData);
              // Fetch only this artist's venues
              const res = await apiClient.getVenuesByArtist(artistData.id);
              const venueList = Array.isArray(res) ? res : (res.data || []);
              setVenues(venueList);
              console.log("[Venues Page] Fetched venues for artist:", artistData.id, venueList);
            }
          } catch (err: any) {
            console.error("Error fetching artist or artist venues:", err);
            // Fallback to all venues if artist endpoint fails
            const res = await apiClient.getVenues();
            const venueList = Array.isArray(res) ? res : (res.data || []);
            setVenues(venueList);
          }
        } else {
          // Superadmin: fetch all venues
          const res = await apiClient.getVenues();
          const venueList = Array.isArray(res) ? res : (res.data || []);
          setVenues(venueList);
          console.log("[Venues Page] Fetched all venues (superadmin)");
        }
      } catch (err: any) {
        console.error("Error fetching data:", err);
        setError(err.message || "Failed to load data");
      } finally {
        setLoading(false);
      }
    };

    checkAuthAndFetch();
  }, []);

  const handleDelete = async (id: string) => {
    try {
      setIsDeleting(true);
      await apiClient.deleteVenue(id);

      // Remove from list
      setVenues(venues.filter((v) => v.id !== id));
      setDeleteConfirm(null);
      setError("");
    } catch (err: any) {
      console.error("Error deleting venue:", err);
      setError(err.message || "Failed to delete venue");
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

  if (!["admin", "superadmin"].includes(user?.role || "")) {
    return (
      <div className="min-h-screen bg-[#160720] flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl font-bold text-[#8F1330]">Access Denied</p>
          <p className="text-sm mt-2 text-[#CBBCD6]">Only Admin and SuperAdmin can access this page</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#160720] p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-[#F5EFF7] mb-2">Venue Management</h1>
          <p className="text-[#CBBCD6]">
            {user?.role === "admin" && artist ? `Manage venues for ${artist.name}` : "Manage all venues"}
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-[#8F1330]/10 border border-[#8F1330]/30 rounded-lg p-4 mb-6">
            <p className="text-[#CBBCD6]">{error}</p>
          </div>
        )}

        {/* Create Button */}
        <div className="mb-8">
          <Link
            href="/dashboard/venues/create"
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#8F1330] hover:bg-[#A01A3F] text-[#F5EFF7] rounded font-medium transition shadow-lg"
          >
            <Plus className="h-4 w-4" />
            Create Venue
          </Link>
        </div>

        {/* Venues List */}
        {venues.length === 0 ? (
          <div className="bg-[#4E326D]/30 border border-[#7B5B9E] rounded-lg p-12 text-center">
            <Building2 className="h-12 w-12 mx-auto text-[#7B5B9E] mb-4" />
            <p className="text-[#F5EFF7] text-lg mb-2 font-medium">No venues yet</p>
            <p className="text-[#CBBCD6] mb-6">Create your first venue to get started</p>
            <Link
              href="/dashboard/venues/create"
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#8F1330] hover:bg-[#A01A3F] text-[#F5EFF7] rounded font-medium transition shadow-lg"
            >
              <Plus className="h-4 w-4" />
              Create Venue
            </Link>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {venues.map((venue) => (
              <div
                key={venue.id}
                className="bg-[#4E326D]/30 border border-[#7B5B9E] rounded-lg p-6 hover:border-[#8F1330] transition"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-[#F5EFF7] mb-1">{venue.name}</h3>
                    <p className="text-[#CBBCD6] text-sm">{venue.venue_category.name}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => router.push(`/dashboard/venues/${venue.id}`)}
                      className="px-3 py-1.5 bg-[#8F1330]/20 hover:bg-[#8F1330]/40 border border-[#8F1330] text-[#8F1330] rounded text-sm font-medium transition"
                    >
                      <Edit2 className="h-3 w-3 mr-1" />
                      Edit
                    </button>
                  </div>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2 text-[#CBBCD6]">
                    <MapPin className="h-4 w-4 text-[#7B5B9E]" />
                    <span>{venue.address}, {venue.city}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#CBBCD6]">
                    <Users className="h-4 w-4 text-[#7B5B9E]" />
                    <span>Capacity: {venue.capacity.toLocaleString()} people</span>
                  </div>
                </div>

                <div className="text-xs text-[#7B5B9E] mb-4">
                  Created: {new Date(venue.created_at).toLocaleDateString()}
                </div>

                {/* Delete Button - shown only if user is superadmin or owner */}
                {(user?.role === "superadmin" || (user?.id && venue.artist_id === user.id)) && (
                  <div>
                    {deleteConfirm === venue.id ? (
                      <div className="bg-[#8F1330]/10 border border-[#8F1330]/30 rounded p-3">
                        <p className="text-[#CBBCD6] text-sm mb-3">
                          Delete <strong>{venue.name}</strong>?
                        </p>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleDelete(venue.id)}
                            disabled={isDeleting}
                            className="flex-1 px-3 py-2 bg-[#8F1330] hover:bg-[#A01A3F] disabled:bg-[#7B5B9E] text-[#F5EFF7] rounded text-sm font-medium transition flex items-center justify-center gap-1"
                          >
                            {isDeleting && <Loader2 className="h-3 w-3 animate-spin" />}
                            Delete
                          </button>
                          <button
                            onClick={() => setDeleteConfirm(null)}
                            className="flex-1 px-3 py-2 bg-[#4E326D] hover:bg-[#4E326D]/80 text-[#F5EFF7] rounded text-sm font-medium transition"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() => setDeleteConfirm(venue.id)}
                        className="w-full px-3 py-2 bg-[#8F1330]/10 hover:bg-[#8F1330]/20 border border-[#8F1330]/30 text-[#8F1330] rounded text-sm font-medium transition"
                      >
                        <Trash2 className="h-3 w-3 mr-1 inline" />
                        Delete
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
