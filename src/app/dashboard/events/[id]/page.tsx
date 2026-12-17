"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { apiClient } from "@/lib/api";

interface Event {
  id: string;
  name: string;
  description?: string;
  date: string;
  time: string;
  venue?: string;
  venue_category_id?: string;
  banner_url?: string;
  status: string;
}

export default function EditEventPage() {
  const { user, isLoading: authLoading } = useAuth();
  const router = useRouter();
  const params = useParams();
  const eventId = params.id as string;

  const [event, setEvent] = useState<Event | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isCancelling, setIsCancelling] = useState(false);
  const [cancelReason, setCancelReason] = useState("");
  const [showCancelDialog, setShowCancelDialog] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    start_date: "",
    start_time: "",
    end_date: "",
    end_time: "",
    venue_id: "",
    venue_name: "",
    artist_id: "",
    artist_name: "",
    banner_url: "",
  });

  // Fetch event details
  useEffect(() => {
    if (authLoading) return;

    const fetchEvent = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const response = await apiClient.getEvent(eventId);
        if (response.data) {
          const eventData = response.data;
          setEvent(eventData);

          // Parse ISO datetime strings from backend
          const startDatetime = new Date(eventData.start_date);
          const endDatetime = new Date(eventData.end_date);
          
          const startDate = eventData.start_date.split("T")[0];
          const startTime = eventData.start_date.split("T")[1].substring(0, 5);
          const endDate = eventData.end_date.split("T")[0];
          const endTime = eventData.end_date.split("T")[1].substring(0, 5);

          setFormData({
            title: eventData.title || "",
            description: eventData.description || "",
            start_date: startDate,
            start_time: startTime,
            end_date: endDate,
            end_time: endTime,
            venue_id: eventData.venue?.id || "",
            venue_name: eventData.venue?.name || "",
            banner_url: eventData.banner_url || "",
            artist_id: eventData.artist_id || "",
            artist_name: eventData.artist?.name || eventData.artist_name || "",
          });
        }
      } catch (err: any) {
        setError(err.message || "Failed to fetch event");
        console.error("Error fetching event:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchEvent();
  }, [eventId, authLoading]);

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
    setIsSaving(true);

    try {
      const start_date = `${formData.start_date}T${formData.start_time}:00Z`;
      const end_date = `${formData.end_date}T${formData.end_time}:00Z`;

      const payload = {
        title: formData.title,
        description: formData.description,
        start_date,
        end_date,
        artist_id: formData.artist_id,
        venue_id: formData.venue_id,
        banner_url: formData.banner_url,
      };

      const response = await apiClient.updateEvent(eventId, payload);
      if (response.data) {
        router.push("/dashboard/events");
      }
    } catch (err: any) {
      setError(err.message || "Failed to update event");
      console.error("Error updating event:", err);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancelEvent = async () => {
    setError(null);
    setIsCancelling(true);

    try {
      const response = await apiClient.cancelEvent(eventId, cancelReason);
      if (response.data) {
        setShowCancelDialog(false);
        // Redirect to events list with refresh param to force data reload
        router.push("/dashboard/events?refresh=" + Date.now());
      }
    } catch (err: any) {
      setError(err.message || "Failed to cancel event");
      console.error("Error cancelling event:", err);
    } finally {
      setIsCancelling(false);
    }
  };

  if (authLoading || isLoading)
    return <div className="p-8 text-center">Loading...</div>;
  if (!user) return <div className="p-8 text-center">Not authenticated</div>;
  if (!event) return <div className="p-8 text-center">Event not found</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link href="/dashboard/events" className="text-purple-400 hover:text-purple-300 mb-4 inline-block">
            ← Back to Events
          </Link>
          <h1 className="text-3xl font-bold text-white mb-2">Edit Event</h1>
          <p className="text-slate-400">Update event details</p>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 p-4 bg-red-900/20 border border-red-700 text-red-400 rounded">
            {error}
          </div>
        )}

        {/* Status Badge */}
        <div className="mb-6">
          <span className={`px-3 py-1 rounded text-sm font-medium ${
            event.status === "published"
              ? "bg-green-900/30 text-green-400"
              : event.status === "draft"
              ? "bg-yellow-900/30 text-yellow-400"
              : event.status === "cancelled"
              ? "bg-red-900/30 text-red-400"
              : "bg-slate-700 text-slate-300"
          }`}>
            Status: {event.status}
          </span>
        </div>

        {/* Form */}
        <div className="bg-slate-800 rounded-lg shadow-xl p-8 border border-slate-700 mb-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Event Name */}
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
                disabled={event.status === "cancelled"}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed"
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
                disabled={event.status === "cancelled"}
                rows={4}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed"
              />
            </div>

            {/* Start Date & Time */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Start Date *
                </label>
                <input
                  type="date"
                  name="start_date"
                  value={formData.start_date}
                  onChange={handleChange}
                  required
                  disabled={event.status === "cancelled"}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Start Time *
                </label>
                <input
                  type="time"
                  name="start_time"
                  value={formData.start_time}
                  onChange={handleChange}
                  required
                  disabled={event.status === "cancelled"}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>
            </div>

            {/* End Date & Time */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  End Date *
                </label>
                <input
                  type="date"
                  name="end_date"
                  value={formData.end_date}
                  onChange={handleChange}
                  required
                  disabled={event.status === "cancelled"}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  End Time *
                </label>
                <input
                  type="time"
                  name="end_time"
                  value={formData.end_time}
                  onChange={handleChange}
                  required
                  disabled={event.status === "cancelled"}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>
            </div>

            {/* Venue */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Venue *
              </label>
              <input
                type="text"
                name="venue_name"
                value={formData.venue_name}
                disabled
                placeholder="Venue Name"
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed"
              />
            </div>

            {/* Artist (Locked) */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Artist
              </label>
              <input
                type="text"
                name="artist_name"
                value={formData.artist_name}
                disabled
                placeholder="Artist Name"
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed"
              />
            </div>

            {/* Banner URL */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Banner URL
              </label>
              <input
                type="url"
                name="banner_url"
                value={formData.banner_url}
                onChange={handleChange}
                disabled={event.status === "cancelled"}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed"
              />
            </div>

            {/* Actions */}
            {event.status !== "cancelled" && (
              <div className="flex gap-4 pt-6">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="flex-1 py-2 bg-purple-600 hover:bg-purple-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-medium rounded transition"
                >
                  {isSaving ? "Saving..." : "Save Changes"}
                </button>
                <Link
                  href="/dashboard/events"
                  className="flex-1 py-2 px-4 bg-slate-700 hover:bg-slate-600 text-white font-medium rounded transition text-center"
                >
                  Discard
                </Link>
              </div>
            )}
          </form>
        </div>

        {/* Cancel Event Section */}
        {event.status !== "cancelled" && (
          <div className="bg-red-900/20 border border-red-700 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-red-400 mb-2">Danger Zone</h3>
            <p className="text-red-300 text-sm mb-4">
              Cancelling this event will automatically refund all orders. This action cannot be undone.
            </p>
            <button
              onClick={() => setShowCancelDialog(true)}
              className="px-4 py-2 bg-red-900/30 hover:bg-red-900/50 border border-red-700 text-red-400 font-medium rounded transition"
            >
              Cancel Event
            </button>
          </div>
        )}

        {/* Cancel Event Dialog */}
        {showCancelDialog && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-slate-800 rounded-lg p-6 max-w-md w-full border border-slate-700">
              <h2 className="text-lg font-bold text-white mb-4">Cancel Event</h2>
              <p className="text-slate-300 mb-4">
                Are you sure you want to cancel this event? All orders will be automatically refunded.
              </p>

              <div className="mb-4">
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Cancellation Reason *
                </label>
                <textarea
                  value={cancelReason}
                  onChange={(e) => setCancelReason(e.target.value)}
                  placeholder="Why are you cancelling this event?"
                  rows={3}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-500 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
                />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleCancelEvent}
                  disabled={isCancelling}
                  className="flex-1 py-2 bg-red-600 hover:bg-red-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-medium rounded transition"
                >
                  {isCancelling ? "Cancelling..." : "Yes, Cancel Event"}
                </button>
                <button
                  onClick={() => setShowCancelDialog(false)}
                  disabled={isCancelling}
                  className="flex-1 py-2 bg-slate-700 hover:bg-slate-600 text-white font-medium rounded transition"
                >
                  No, Keep Event
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
