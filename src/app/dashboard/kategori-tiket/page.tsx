"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { apiClient } from "@/lib/api";
import { Calendar, MapPin, ArrowRight } from "lucide-react";

interface Event {
  id: string;
  title: string;
  start_date: string;
  status: string;
  venue?: {
    id: string;
    name: string;
  };
  artist?: {
    id: string;
    name: string;
  };
}

export default function KategoriTiketPage() {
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
        const eventsData = Array.isArray(response) ? response : response.data || [];

        // Filter events untuk artist yang di-manage user (kalau user adalah admin/staff)
        // Untuk sekarang tampilkan semua, backend akan validate
        setEvents(eventsData);
      } catch (err: any) {
        setError(err.message || "Failed to fetch events");
        console.error("Error fetching events:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchEvents();
  }, [authLoading]);

  if (authLoading || isLoading)
    return <div className="p-8 text-center">Loading...</div>;
  if (!user) return <div className="p-8 text-center">Not authenticated</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Kelola Kategori Tiket</h1>
          <p className="text-slate-400">
            Pilih event untuk mengelola kategori tiket dan benefit-nya
          </p>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 p-4 bg-red-900/20 border border-red-700 text-red-400 rounded">
            {error}
          </div>
        )}

        {/* Events Grid */}
        {events.length === 0 ? (
          <div className="text-center py-12 bg-slate-800 rounded border border-slate-700">
            <p className="text-slate-400">Belum ada event</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function EventCard({ event }: { event: Event }) {
  const eventDate = new Date(event.start_date);
  const dateStr = eventDate.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <Link href={`/dashboard/kategori-tiket/${event.id}`}>
      <div className="group h-full flex flex-col rounded-lg border border-slate-700 bg-slate-800 overflow-hidden hover:border-purple-500 hover:shadow-lg hover:shadow-purple-900/20 transition-all">
        {/* Header */}
        <div className="p-6 flex-1 flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-400 transition">
              {event.title}
            </h3>
            <div className="space-y-2 text-slate-400 text-sm mb-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-purple-400" />
                <span>{dateStr}</span>
              </div>
              {event.venue && (
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-purple-400" />
                  <span className="line-clamp-1">{event.venue.name}</span>
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-700">
            <span className={`px-3 py-1 rounded text-xs font-medium ${
              event.status === "published"
                ? "bg-green-900/30 text-green-400"
                : event.status === "cancelled"
                ? "bg-red-900/30 text-red-400"
                : "bg-slate-700 text-slate-300"
            }`}>
              {event.status}
            </span>
            <ArrowRight className="w-4 h-4 text-purple-400 group-hover:translate-x-1 transition" />
          </div>
        </div>
      </div>
    </Link>
  );
}
