"use client";

import { useEffect, useState } from "react";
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
  status: string;
  created_at: string;
}

export default function EventsPage() {
  const { user, isLoading: authLoading } = useAuth();
  const [events, setEvents] = useState<Event[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (authLoading) return;

    const fetchEvents = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const response = await apiClient.getEvents();
        if (response.data) {
          setEvents(Array.isArray(response.data) ? response.data : response.data?.events || []);
        }
      } catch (err: any) {
        setError(err.message || "Failed to fetch events");
        console.error("Error fetching events:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchEvents();
  }, [authLoading]);

  if (authLoading) return <div className="p-8 text-center">Loading auth...</div>;
  if (!user) return <div className="p-8 text-center">Not authenticated</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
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

        {/* Error */}
        {error && (
          <div className="mb-6 p-4 bg-red-900/20 border border-red-700 text-red-400 rounded">
            {error}
          </div>
        )}

        {/* Loading */}
        {isLoading && (
          <div className="text-center py-12">
            <p className="text-slate-400">Loading events...</p>
          </div>
        )}

        {/* Events List */}
        {!isLoading && events.length === 0 && (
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

        {!isLoading && events.length > 0 && (
          <div className="grid gap-4">
            {events.map((event) => (
              <div
                key={event.id}
                className="bg-slate-800 border border-slate-700 rounded-lg p-6 hover:border-slate-600 transition"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-1">
                      {event.name}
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
                    <p className="text-slate-500 text-xs">Date & Time</p>
                    <p className="text-white">{event.date} {event.time}</p>
                  </div>
                  {event.venue && (
                    <div>
                      <p className="text-slate-500 text-xs">Venue</p>
                      <p className="text-white">{event.venue}</p>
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
                      className="flex-1 px-3 py-2 bg-red-900/30 hover:bg-red-900/50 border border-red-700 text-red-400 font-medium rounded text-sm transition"
                      disabled
                    >
                      Cancel Event
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
