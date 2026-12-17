"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { apiClient } from "@/lib/api";

export default function CreateEventPage() {
  const { user, isLoading: authLoading } = useAuth();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    startDate: "",
    startTime: "",
    endDate: "",
    endTime: "",
    artistId: "",
    venueId: "",
    bannerUrl: "",
  });

  const [venues, setVenues] = useState<{ id: string; name: string; city?: string }[]>([]);
  const [artists, setArtists] = useState<{ id: string; name: string }[]>([]);
  const [isLoadingVenues, setIsLoadingVenues] = useState(true);
  const [isLoadingArtists, setIsLoadingArtists] = useState(true);

  // Load venues
  useEffect(() => {
    const loadVenues = async () => {
      try {
        setIsLoadingVenues(true);
        const response = await apiClient.getVenues();
        // Backend returns array directly, not nested
        if (Array.isArray(response)) {
          setVenues(response);
        } else if (response.data && Array.isArray(response.data)) {
          setVenues(response.data);
        }
      } catch (err: any) {
        console.error("Error loading venues:", err);
        setError("Failed to load venues");
      } finally {
        setIsLoadingVenues(false);
      }
    };

    if (!authLoading && user) {
      loadVenues();
    }
  }, [authLoading, user]);

  // Load artists
  useEffect(() => {
    const loadArtists = async () => {
      try {
        setIsLoadingArtists(true);
        const response = await apiClient.getArtists();
        // Backend returns array directly, not nested
        if (Array.isArray(response)) {
          setArtists(response);
        } else if (response.data && Array.isArray(response.data)) {
          setArtists(response.data);
        }
      } catch (err: any) {
        console.error("Error loading artists:", err);
        setError("Failed to load artists");
      } finally {
        setIsLoadingArtists(false);
      }
    };

    if (!authLoading && user) {
      loadArtists();
    }
  }, [authLoading, user]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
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
    setIsLoading(true);

    try {
      // Combine date and time
      const startDateTime = `${formData.startDate}T${formData.startTime}:00Z`;
      const endDateTime = `${formData.endDate}T${formData.endTime}:00Z`;

      const payload = {
        artist_id: formData.artistId,
        venue_id: formData.venueId,
        title: formData.title,
        description: formData.description,
        start_date: startDateTime,
        end_date: endDateTime,
        banner_url: formData.bannerUrl || undefined,
      };

      console.log("Creating event with payload:", payload);

      const response = await apiClient.createEvent(payload);
      if (response.data) {
        router.push("/dashboard/events");
      }
    } catch (err: any) {
      setError(err.message || "Failed to create event");
      console.error("Error creating event:", err);
    } finally {
      setIsLoading(false);
    }
  };

  if (authLoading) return <div className="p-8 text-center">Loading auth...</div>;
  if (!user) return <div className="p-8 text-center">Not authenticated</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link href="/dashboard/events" className="text-purple-400 hover:text-purple-300 mb-4 inline-block">
            ← Back to Events
          </Link>
          <h1 className="text-3xl font-bold text-white mb-2">Create Event</h1>
          <p className="text-slate-400">Set up a new event for your audience</p>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 p-4 bg-red-900/20 border border-red-700 text-red-400 rounded">
            {error}
          </div>
        )}

        {/* Form */}
        <div className="bg-slate-800 rounded-lg shadow-xl p-8 border border-slate-700">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Event Title */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Event Title *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                placeholder="e.g., Concert 2024"
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Event details..."
                rows={4}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              />
            </div>

            {/* Date & Time */}
            <div>
              <h3 className="text-sm font-medium text-slate-300 mb-3">Event Start *</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">
                    Date
                  </label>
                  <input
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">
                    Time
                  </label>
                  <input
                    type="time"
                    name="startTime"
                    value={formData.startTime}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                  />
                </div>
              </div>
            </div>

            {/* Event End */}
            <div>
              <h3 className="text-sm font-medium text-slate-300 mb-3">Event End *</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">
                    Date
                  </label>
                  <input
                    type="date"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">
                    Time
                  </label>
                  <input
                    type="time"
                    name="endTime"
                    value={formData.endTime}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                  />
                </div>
              </div>
            </div>

            {/* Artist */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Artist *
              </label>
              {isLoadingArtists ? (
                <div className="p-2 text-slate-400">Loading artists...</div>
              ) : (
                <select
                  name="artistId"
                  value={formData.artistId}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                >
                  <option value="">-- Select Artist --</option>
                  {artists.map((artist) => (
                    <option key={artist.id} value={artist.id}>
                      {artist.name}
                    </option>
                  ))}
                </select>
              )}
            </div>

            {/* Venue */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Venue *
              </label>
              {isLoadingVenues ? (
                <div className="p-2 text-slate-400">Loading venues...</div>
              ) : (
                <select
                  name="venueId"
                  value={formData.venueId}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                >
                  <option value="">-- Select Venue --</option>
                  {venues.map((venue) => (
                    <option key={venue.id} value={venue.id}>
                      {venue.name} {venue.city ? `(${venue.city})` : ""}
                    </option>
                  ))}
                </select>
              )}
            </div>

            {/* Banner URL */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Banner URL (Optional)
              </label>
              <input
                type="url"
                name="bannerUrl"
                value={formData.bannerUrl}
                onChange={handleChange}
                placeholder="https://..."
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              />
            </div>

            {/* Actions */}
            <div className="flex gap-4 pt-6">
              <button
                type="submit"
                disabled={isLoading || isLoadingVenues || isLoadingArtists}
                className="flex-1 py-2 bg-purple-600 hover:bg-purple-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-medium rounded transition"
              >
                {isLoading ? "Creating..." : "Create Event"}
              </button>
              <Link
                href="/dashboard/events"
                className="flex-1 py-2 px-4 bg-slate-700 hover:bg-slate-600 text-white font-medium rounded transition text-center"
              >
                Cancel
              </Link>
            </div>
          </form>
        </div>

        {/* Note */}
        <div className="mt-6 p-4 bg-blue-900/20 border border-blue-700 rounded text-blue-300 text-sm">
          <p>
            <strong>Note:</strong> Select the artist and venue for this event. Both are required fields.
          </p>
        </div>
      </div>
    </div>
  );
}
