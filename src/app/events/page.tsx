"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { apiClient } from "@/lib/api";
import { Event } from "@/types/ticket";
import { Calendar, MapPin, Users, AlertCircle } from "lucide-react";

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadEvents = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const response = await apiClient.getEvents();
        const eventsData = Array.isArray(response) ? response : response.data || [];
        setEvents(eventsData);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load events");
        console.error("Error loading events:", err);
      } finally {
        setIsLoading(false);
      }
    };

    loadEvents();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#160720] text-[#F5EFF7]">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="text-center">
            <div className="inline-block mb-4">
              <div className="w-12 h-12 border-4 border-[#8F1330] border-t-transparent rounded-full animate-spin"></div>
            </div>
            <p>Loading events...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#160720] text-[#F5EFF7]">
      {/* Header */}
      <div className="border-b border-[#7B5B9E] bg-[#4E326D]/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <Link href="/" className="text-[#8F1330] hover:text-red-400 text-sm font-medium mb-4 inline-block">
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-bold mb-2">Jelajahi Event</h1>
          <p className="text-[#CBBCD6]">Temukan event musik dan konser favorit Anda</p>
        </div>
      </div>

      {/* Events Grid */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        {error && (
          <div className="mb-8 p-4 bg-red-900/20 border border-red-700 rounded-lg flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
            <p className="text-red-300">{error}</p>
          </div>
        )}

        {events.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-[#CBBCD6] text-lg">Belum ada event yang tersedia</p>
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
  const eventDateStr = eventDate.toLocaleDateString("id-ID", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const totalTickets = event.ticket_categories?.reduce((sum, cat) => sum + cat.quota, 0) || 0;
  const soldTickets =
    event.ticket_categories?.reduce((sum, cat) => sum + cat.sold_quota, 0) || 0;

  return (
    <Link href={`/events/${event.id}`}>
      <div className="group h-full flex flex-col rounded-lg border border-[#7B5B9E] bg-[#4E326D] overflow-hidden hover:shadow-2xl hover:shadow-[#8F1330]/20 transition-all duration-300">
        {/* Banner Image */}
        <div className="relative h-48 w-full overflow-hidden bg-[#160720]">
          {event.banner_url ? (
            <img
              src={event.banner_url}
              alt={event.title}
              className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          ) : (
            <div className="h-full w-full flex items-center justify-center bg-gradient-to-br from-[#8F1330]/20 to-[#4E326D]">
              <div className="text-center">
                <div className="text-4xl mb-2">🎵</div>
                <p className="text-[#CBBCD6] text-sm">No Image</p>
              </div>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#160720] via-transparent to-transparent opacity-60"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#160720] via-transparent to-transparent opacity-60"></div>
        </div>

        {/* Content */}
        <div className="flex-1 p-4 flex flex-col justify-between">
          {/* Title & Location */}
          <div className="mb-4">
            <h3 className="text-lg font-bold text-[#F5EFF7] mb-1 line-clamp-2">
              {event.title}
            </h3>
            <div className="space-y-2 text-sm text-[#CBBCD6]">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#8F1330]" />
                <span>{eventDateStr}</span>
              </div>
              {event.venue && (
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#8F1330]" />
                  <span className="line-clamp-1">{event.venue.name}</span>
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="pt-4 border-t border-[#7B5B9E]">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 text-sm">
                <Users className="w-4 h-4 text-[#8F1330]" />
                <span className="text-[#CBBCD6]">
                  {totalTickets - soldTickets} tiket tersisa
                </span>
              </div>
            </div>
            <button className="w-full py-2 px-3 rounded bg-[#8F1330] hover:bg-red-700 text-[#F5EFF7] font-medium text-sm transition-colors">
              Lihat Detail →
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
