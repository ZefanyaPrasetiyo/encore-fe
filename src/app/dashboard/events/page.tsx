"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { apiClient } from "@/lib/api";

interface Event {
  id: string;
  title: string;
  description?: string;
  start_date: string;
  end_date: string;
  venue?: {
    id: string;
    name: string;
    address?: string;
    city?: string;
    capacity?: number;
  };
  artist_id: string;
  status?: string;
  banner_url?: string;
  created_at: string;
}

interface Artist {
  id: string;
  name: string;
  admin_id: string;
}

export default function EventsPage() {
  const { user, isLoading: authLoading } = useAuth();
  const [events, setEvents] = useState<Event[]>([]);
  const [artists, setArtists] = useState<Map<string, Artist>>(new Map());
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cancelingId, setCancelingId] = useState<string | null>(null);
  const [cancelReason, setCancelReason] = useState("");
  const [showCancelModal, setShowCancelModal] = useState<string | null>(null);

  useEffect(() => {
    if (authLoading) return;

    const fetchData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        // Fetch events
        const eventsResponse = await apiClient.getEvents();
        const eventsList = Array.isArray(eventsResponse) ? eventsResponse : eventsResponse.data || [];
        setEvents(eventsList);
        
        // Fetch artists (safe fallback if fails)
        try {
          const artistsResponse = await apiClient.getArtists();
          const artistsList = Array.isArray(artistsResponse) ? artistsResponse : artistsResponse.data || [];
          const artistMap = new Map(artistsList.map((a: Artist) => [a.id, a]));
          setArtists(artistMap);
        } catch (artistError) {
          console.warn("Failed to fetch artists for filtering:", artistError);
          setArtists(new Map());
        }
      } catch (err: any) {
        setError(err.message || "Failed to fetch events");
        console.error("Error fetching events:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [authLoading]);

  const handleCancelClick = (eventId: string) => {
    setShowCancelModal(eventId);
    setCancelReason("");
  };

  // Filter events: superadmin sees all, others see only events they manage
  const filteredEvents = events.filter((event) => {
    if (user?.role === "superadmin") return true;
    
    const artist = artists.get(event.artist_id);
    return artist?.admin_id === user?.id;
  });

  const handleConfirmCancel = async (eventId: string) => {
    if (!cancelReason.trim()) {
      setError("Please provide a reason for cancellation");
      return;
    }

    try {
      setCancelingId(eventId);
      setError(null);
      const response = await apiClient.cancelEvent(eventId, cancelReason);
      
      // Update event status locally since backend may not persist immediately
      setEvents((prev) =>
        prev.map((e) =>
          e.id === eventId ? { ...e, status: "cancelled" } : e
        )
      );
      
      setShowCancelModal(null);
      setCancelReason("");
    } catch (err: any) {
      setError(err.message || "Failed to cancel event");
      console.error("Error cancelling event:", err);
    } finally {
      setCancelingId(null);
    }
  };

  if (authLoading) return <div className="p-8 text-center">Loading auth...</div>;
  if (!user) return <div className="p-8 text-center">Not authenticated</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Events</h1>
            <p className="text-slate-400">Manage your events</p>
          </div>
          <Link
            href="/dashboard/events/create"
            className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded transition"
          >
            + New Event
          </Link>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-900/20 border border-red-700 text-red-400 rounded">
            {error}
          </div>
        )}

        {isLoading && (
          <div className="text-center py-12">
            <p className="text-slate-400">Loading events...</p>
          </div>
        )}

        {!isLoading && filteredEvents.length === 0 && (
          <div className="text-center py-12 bg-slate-800/50 rounded border border-slate-700">
            <p className="text-slate-400 mb-4">No events yet</p>
            <Link
              href="/dashboard/events/create"
              className="inline-block px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded transition"
            >
              Create Your First Event
            </Link>
          </div>
        )}

        {!isLoading && filteredEvents.length > 0 && (
          <div className="grid gap-4">
            {filteredEvents.map((event) => (
              <div
                key={event.id}
                className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden hover:border-slate-600 transition"
              >
                {event.banner_url && (
                  <div className="w-full h-40 bg-slate-700 overflow-hidden">
                    <img
                      src={event.banner_url}
                      alt={event.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-1">
                        {event.title}
                      </h3>
                      {event.description && (
                        <p className="text-slate-400 text-sm mb-2">
                          {event.description.substring(0, 100)}...
                        </p>
                      )}
                    </div>
                    <span className={`px-3 py-1 rounded text-xs font-medium ${
                      event.status === "published"
                        ? "bg-green-900/30 text-green-400"
                        : event.status === "draft"
                        ? "bg-yellow-900/30 text-yellow-400"
                        : event.status === "cancelled"
                        ? "bg-red-900/30 text-red-400"
                        : "bg-slate-700 text-slate-300"
                    }`}>
                      {event.status || "draft"}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-4 text-sm text-slate-400">
                    <div>
                      <p className="text-slate-500 text-xs">Start Date & Time</p>
                      <p className="text-white">{new Date(event.start_date).toLocaleString()}</p>
                    </div>
                    {event.venue && (
                      <div>
                        <p className="text-slate-500 text-xs">Venue</p>
                        <p className="text-white">{event.venue.name}</p>
                      </div>
                    )}
                    <div>
                      <p className="text-slate-500 text-xs">Created</p>
                      <p className="text-white">{new Date(event.created_at).toLocaleDateString()}</p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Link
                      href={`/dashboard/events/${event.id}`}
                      className="flex-1 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded text-center text-sm transition"
                    >
                      Edit
                    </Link>
                    {event.status !== "cancelled" && (
                      <button
                        onClick={() => handleCancelClick(event.id)}
                        disabled={cancelingId === event.id}
                        className="flex-1 px-3 py-2 bg-red-900/30 hover:bg-red-900/50 border border-red-700 text-red-400 font-medium rounded text-sm transition disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {cancelingId === event.id ? "Cancelling..." : "Cancel Event"}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Cancel Event Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 max-w-md w-full mx-4">
            <h2 className="text-xl font-semibold text-white mb-4">Cancel Event</h2>
            <p className="text-slate-400 mb-4">
              Are you sure you want to cancel this event? Please provide a reason.
            </p>
            <textarea
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
              placeholder="Reason for cancellation..."
              className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 mb-4"
              rows={4}
            />
            <div className="flex gap-2">
              <button
                onClick={() => setShowCancelModal(null)}
                disabled={cancelingId !== null}
                className="flex-1 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white font-medium rounded transition disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={() => handleConfirmCancel(showCancelModal)}
                disabled={cancelingId !== null || !cancelReason.trim()}
                className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {cancelingId === showCancelModal ? "Confirming..." : "Confirm"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
