"use client";

import { useMemo, useState } from "react";
import {
  Disc3,
  Flame,
  Headphones,
  Mic2,
  Music2,
  Radio,
  Search,
  Sparkles,
  Ticket,
} from "lucide-react";
import { ConcertCard } from "@/components/landing/concert-card";
import LineSidebar from "@/components/landing/lineSIdebar";

interface ConcertEventItem {
  id: string;
  imageUrl: string;
  imageAlt: string;
  logo: React.ReactNode;
  title: string;
  location: string;
  overview: string;
  price: number;
  pricePeriod: string;
  monthKey: string;
  monthLabel: string;
}

const ARCHIVE_MONTHS = [
  { key: "all", label: "All Months" },
  { key: "2026-12", label: "December 2026" },
  { key: "2026-11", label: "November 2026" },
  { key: "2026-10", label: "October 2026" },
  { key: "2026-09", label: "September 2026" },
];

const LATEST_CONCERT_EVENTS: ConcertEventItem[] = [
  {
    id: "neon-pulse-live",
    imageUrl:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80",
    imageAlt: "Neon Pulse Live concert visual",
    logo: <Sparkles className="h-4 w-4 text-white" />,
    title: "Neon Pulse Live",
    location: "Jakarta · Hall A Arena",
    overview:
      "Synth-pop & electronic night with live visuals and late-night guest sets.",
    price: 75,
    pricePeriod: "/ pass",
    monthKey: "2026-12",
    monthLabel: "December 2026",
  },
  {
    id: "midnight-echo-tour",
    imageUrl:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
    imageAlt: "Midnight Echo Tour concert visual",
    logo: <Music2 className="h-4 w-4 text-white" />,
    title: "Midnight Echo Tour",
    location: "Bandung · Open Air Stage",
    overview:
      "Indie rock & dream-pop headline showcase with full live band sets.",
    price: 58,
    pricePeriod: "/ pass",
    monthKey: "2026-12",
    monthLabel: "December 2026",
  },
  {
    id: "velvet-wave-fest",
    imageUrl:
      "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800&q=80",
    imageAlt: "Velvet Wave Fest concert visual",
    logo: <Flame className="h-4 w-4 text-white" />,
    title: "Velvet Wave Fest",
    location: "Yogyakarta · Amphitheater",
    overview:
      "Golden-hour alternative grooves, live percussion, and crowd singalongs.",
    price: 64,
    pricePeriod: "/ pass",
    monthKey: "2026-12",
    monthLabel: "December 2026",
  },
  {
    id: "encore-all-access",
    imageUrl:
      "https://images.unsplash.com/photo-1557683316-973673baf926?w=800&q=80",
    imageAlt: "Encore Night Pass concert visual",
    logo: <Disc3 className="h-4 w-4 text-white" />,
    title: "Encore Night Pass",
    location: "Surabaya · Grand Dome",
    overview:
      "Multi-stage night showcase with priority entry and festival wristband.",
    price: 110,
    pricePeriod: "/ weekend",
    monthKey: "2026-11",
    monthLabel: "November 2026",
  },
  {
    id: "afterglow-sessions",
    imageUrl:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80",
    imageAlt: "Afterglow Sessions concert visual",
    logo: <Headphones className="h-4 w-4 text-white" />,
    title: "Afterglow Sessions",
    location: "Bali · Beachfront Pavilion",
    overview:
      "Deep house & chillwave sunset sets with curated visual projections.",
    price: 82,
    pricePeriod: "/ pass",
    monthKey: "2026-11",
    monthLabel: "November 2026",
  },
  {
    id: "starlight-anthem",
    imageUrl:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
    imageAlt: "Starlight Anthem concert visual",
    logo: <Mic2 className="h-4 w-4 text-white" />,
    title: "Starlight Anthem",
    location: "Medan · Convention Hall",
    overview:
      "Pop-rock headliners, live brass section, and high-energy encore.",
    price: 69,
    pricePeriod: "/ pass",
    monthKey: "2026-10",
    monthLabel: "October 2026",
  },
  {
    id: "prism-sound-club",
    imageUrl:
      "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800&q=80",
    imageAlt: "Prism Sound Club concert visual",
    logo: <Radio className="h-4 w-4 text-white" />,
    title: "Prism Sound Club",
    location: "Semarang · Warehouse Stage",
    overview:
      "Intimate live electronic acts, analog synths, and late-night DJs.",
    price: 54,
    pricePeriod: "/ pass",
    monthKey: "2026-10",
    monthLabel: "October 2026",
  },
  {
    id: "grand-finale-vip",
    imageUrl:
      "https://images.unsplash.com/photo-1557683316-973673baf926?w=800&q=80",
    imageAlt: "Grand Finale VIP concert visual",
    logo: <Ticket className="h-4 w-4 text-white" />,
    title: "Grand Finale VIP",
    location: "Jakarta · Main Stadium",
    overview:
      "Front-row access, fast-track lane, and exclusive tour merch bundle.",
    price: 145,
    pricePeriod: "/ pass",
    monthKey: "2026-09",
    monthLabel: "September 2026",
  },
];

const NO_SCROLLBAR =
  "[&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]";

export default function ConcertLineupSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("all");

  const handleBooking = (eventTitle: string) => {
    console.log(`Booking ticket for: ${eventTitle}`);
  };

  const monthLabels = useMemo(
    () => ARCHIVE_MONTHS.map((m) => m.label),
    []
  );

  const activeMonthIndex = useMemo(() => {
    const idx = ARCHIVE_MONTHS.findIndex((m) => m.key === selectedMonth);
    return idx >= 0 ? idx : 0;
  }, [selectedMonth]);

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return LATEST_CONCERT_EVENTS.filter((event) => {
      const matchesMonth =
        selectedMonth === "all" || event.monthKey === selectedMonth;
      const matchesQuery =
        !q ||
        event.title.toLowerCase().includes(q) ||
        event.location.toLowerCase().includes(q) ||
        event.overview.toLowerCase().includes(q);
      return matchesMonth && matchesQuery;
    });
  }, [searchQuery, selectedMonth]);

  return (
    <section
      id="concerts"
      className="w-full overflow-x-clip bg-[#000000] py-20 text-[#F5EFF7]"
    >
      <div className="mx-8 px-4 sm:px-6 md:px-8 space-y-20">


        {/* 2. RECENT EVENTS */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-3 space-y-3">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#8F1330]">
              Sorotan
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-[#F5EFF7] leading-tight">
              Event Terbaru
            </h2>
            <p className="text-xs sm:text-sm text-[#CBBCD6] leading-relaxed">
              Konser baru diumumkan, sesi live, dan showcase arena.
            </p>
          </div>

          <div className={`lg:col-span-9 min-w-0 overflow-x-auto pb-2 ${NO_SCROLLBAR}`}>
            <div className="flex w-max flex-row gap-5">
              {LATEST_CONCERT_EVENTS.map((event) => (
                <div key={`recent-${event.id}`} className="w-62.25 shrink-0">
                  <ConcertCard
                    imageUrl={event.imageUrl}
                    imageAlt={event.imageAlt}
                    logo={event.logo}
                    title={event.title}
                    location={event.location}
                    overview={event.overview}
                    price={event.price}
                    pricePeriod={event.pricePeriod}
                    onBookNow={() => handleBooking(event.title)}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3. ALL EVENT (Sidebar Search & LineSidebar Bulan di Kiri + Grid 3 Kolom di Kanan) */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-3 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#8F1330]">
                Katalog
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-[#F5EFF7] leading-tight">
                Semua Event
              </h2>
              <p className="text-xs sm:text-sm text-[#CBBCD6] leading-relaxed">
                Jelajahi lineup konser terbaru berdasarkan kata kunci atau jadwal bulan.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#CBBCD6]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari event atau kota..."
                className="w-full rounded-xl border border-[#7B5B9E] bg-[#4E326D] py-2.5 pl-9 pr-3 text-xs sm:text-sm text-[#F5EFF7] placeholder:text-[#CBBCD6] focus:border-[#8F1330] focus:outline-none"
              />
            </div>

            {/* LineSidebar untuk Filter Bulan */}
            <div className="space-y-1 border-t border-[#7B5B9E] pt-5">
              <p className="text-xs font-mono uppercase tracking-widest text-[#CBBCD6]">
                Arsip Bulan
              </p>
              <LineSidebar
                key={selectedMonth}
                items={monthLabels}
                defaultActive={activeMonthIndex}
                accentColor="#8F1330"
                textColor="#CBBCD6"
                markerColor="#7B5B9E"
                markerLength={28}
                markerGap={12}
                maxShift={14}
                itemGap={14}
                fontSize={0.9}
                onItemClick={(index) => {
                  const chosen = ARCHIVE_MONTHS[index];
                  if (chosen) setSelectedMonth(chosen.key);
                }}
              />
            </div>
          </div>

          {/* Grid Kanan: List Event Terbaru */}
          <div className="lg:col-span-9 min-w-0">
            {filteredEvents.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5 place-items-center sm:place-items-stretch">
                {filteredEvents.map((event) => (
                  <ConcertCard
                    key={`all-${event.id}`}
                    imageUrl={event.imageUrl}
                    imageAlt={event.imageAlt}
                    logo={event.logo}
                    title={event.title}
                    location={event.location}
                    overview={event.overview}
                    price={event.price}
                    pricePeriod={event.pricePeriod}
                    onBookNow={() => handleBooking(event.title)}
                    className="w-[245px]"
                  />
                ))}
              </div>
            ) : (
              <div className="flex h-64 flex-col items-center justify-center rounded-2xl border border-[#7B5B9E] bg-[#4E326D] p-6 text-center">
                <p className="text-sm font-medium text-[#F5EFF7]">
                  Tidak ada event yang cocok dengan filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedMonth("all");
                  }}
                  className="mt-3 rounded-lg bg-[#8F1330] px-3.5 py-1.5 text-xs font-semibold text-[#F5EFF7] hover:bg-[#8F1330]/80"
                >
                  Reset Filter
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}