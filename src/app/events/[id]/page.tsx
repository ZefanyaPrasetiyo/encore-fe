"use client";

import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import { apiClient } from "@/lib/api";
import { Event, CartItem } from "@/types/ticket";
import { TicketSelection } from "@/components/ticket/TicketSelection";
import { Calendar, MapPin, User, AlertCircle } from "lucide-react";
import Link from "next/link";

export default function EventDetailPage() {
  const params = useParams();
  const eventId = params.id as string;

  const [event, setEvent] = useState<Event | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadEvent = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // Fetch event dari API
        const eventResponse = await apiClient.getEvent(eventId);
        const eventData = eventResponse.data || eventResponse;

        // Fetch ticket categories
        const categoriesResponse = await apiClient.getTicketCategories(eventId);
        const categoriesData = Array.isArray(categoriesResponse)
          ? categoriesResponse
          : categoriesResponse.data || [];

        // Combine event data dengan categories
        setEvent({
          ...eventData,
          ticket_categories: categoriesData,
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load event");
        console.error("Error loading event:", err);
      } finally {
        setIsLoading(false);
      }
    };

    loadEvent();
  }, [eventId]);

  const handleCheckout = async (items: CartItem[]) => {
    try {
      // Create order dengan selected items
      const payload = {
        event_id: eventId,
        items: items.map((item) => ({
          category_id: item.categoryId,
          quantity: item.quantity,
        })),
      };

      const response = await apiClient.createOrder(payload);
      const orderId = response.data?.id;

      if (orderId) {
        // Redirect ke payment/checkout page dengan order ID
        window.location.href = `/checkout/${orderId}`;
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to create order";
      alert(`Checkout error: ${errorMessage}`);
      console.error("Checkout error:", err);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#160720] text-[#F5EFF7] flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block mb-4">
            <div className="w-12 h-12 border-4 border-[#8F1330] border-t-transparent rounded-full animate-spin"></div>
          </div>
          <p>Loading event details...</p>
        </div>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="min-h-screen bg-[#160720] text-[#F5EFF7]">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <Link href="/" className="text-[#8F1330] hover:text-red-400 mb-6 inline-block">
            ← Back to Home
          </Link>
          <div className="bg-red-900/20 border border-red-700 rounded-lg p-6 flex items-center gap-3">
            <AlertCircle className="w-6 h-6 text-red-400 flex-shrink-0" />
            <p className="text-red-300">{error || "Event not found"}</p>
          </div>
        </div>
      </div>
    );
  }

  const eventDate = new Date(event.start_date);
  const eventTime = eventDate.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });
  const eventDateStr = eventDate.toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-[#160720] text-[#F5EFF7]">
      {/* Header Navigation */}
      <div className="border-b border-[#7B5B9E] bg-[#4E326D]/20 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Link href="/events" className="text-[#8F1330] hover:text-red-400 text-sm font-medium">
            ← Kembali ke Daftar Event
          </Link>
        </div>
      </div>

      {/* Hero Banner */}
      <div className="relative w-full">
        {event.banner_url && (
          <img
            src={event.banner_url}
            alt={event.title}
            className="w-full h-72 md:h-96 object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#160720]"></div>
      </div>

      {/* Event Info */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Title Section */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-[#F5EFF7] mb-6 leading-tight">
            {event.title}
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Date & Time */}
            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-[#8F1330] mt-1 flex-shrink-0" />
              <div>
                <p className="text-[#CBBCD6] text-sm uppercase tracking-wider font-medium">
                  Tanggal & Waktu
                </p>
                <p className="text-[#F5EFF7] font-semibold">{eventDateStr}</p>
                <p className="text-[#CBBCD6] text-sm">{eventTime}</p>
              </div>
            </div>

            {/* Venue */}
            {event.venue && (
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#8F1330] mt-1 flex-shrink-0" />
                <div>
                  <p className="text-[#CBBCD6] text-sm uppercase tracking-wider font-medium">
                    Lokasi
                  </p>
                  <p className="text-[#F5EFF7] font-semibold">{event.venue.name}</p>
                </div>
              </div>
            )}

            {/* Artist */}
            {event.artist && (
              <div className="flex items-start gap-3">
                <User className="w-5 h-5 text-[#8F1330] mt-1 flex-shrink-0" />
                <div>
                  <p className="text-[#CBBCD6] text-sm uppercase tracking-wider font-medium">
                    Artis
                  </p>
                  <p className="text-[#F5EFF7] font-semibold">{event.artist.name}</p>
                </div>
              </div>
            )}
          </div>

          {/* Description */}
          {event.description && (
            <div className="bg-[#4E326D]/30 border border-[#7B5B9E] rounded-lg p-6">
              <p className="text-[#CBBCD6] leading-relaxed">{event.description}</p>
            </div>
          )}
        </div>

        {/* Divider */}
        <div className="border-t border-[#7B5B9E] my-12"></div>

        {/* Ticket Selection Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-[#F5EFF7] mb-2">Pilih Tiket Anda</h2>
          <p className="text-[#CBBCD6] mb-8">
            Pilih kategori tiket dan fasilitas yang sesuai dengan pengalaman Anda
          </p>

          {event.ticket_categories && event.ticket_categories.length > 0 ? (
            <TicketSelection
              eventId={event.id}
              categories={event.ticket_categories}
              onCheckout={handleCheckout}
            />
          ) : (
            <div className="text-center py-16 bg-[#4E326D]/30 border border-[#7B5B9E] rounded-lg">
              <p className="text-[#CBBCD6]">Tiket untuk event ini belum tersedia</p>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-[#7B5B9E] mt-20 bg-[#4E326D]/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 py-12 text-center">
          <p className="text-[#CBBCD6]">
            Belum punya akun?{" "}
            <Link href="/auth/register" className="text-[#8F1330] hover:text-red-400 font-medium">
              Daftar sekarang
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
