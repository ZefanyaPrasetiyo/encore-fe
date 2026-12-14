"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Music2, Users, MapPin, Calendar } from "lucide-react";

interface ArtistItem {
  id: string;
  name: string;
  genre: string;
  upcomingShow: string;
  location: string;
  date: string;
  imageUrl: string;
  description: string;
}

const ARTISTS: ArtistItem[] = [
  {
    id: "astro-beats",
    name: "Astro Beats",
    genre: "Electronic / Synthwave",
    upcomingShow: "Neon Pulse Live",
    location: "Jakarta · Hall A Arena",
    date: "14 Dec 2026",
    imageUrl: "https://cdn.21st.dev/assets/mirror/c3/c3fbd2afa140223999a441b32ed986f61d473930002708df805a81532a326aac.jpg",
    description: "Visionary electronic producer fusing retro synthwave with modern production techniques for immersive live experiences."
  },
  {
    id: "midnight-echo",
    name: "Midnight Echo",
    genre: "Indie Rock / Dream Pop",
    upcomingShow: "Midnight Echo Tour",
    location: "Bandung · Open Air Stage",
    date: "20 Dec 2026",
    imageUrl: "https://cdn.21st.dev/assets/mirror/9d/9d8b2f675a5814476ada3736ce439bcda23c5c389e0ebf9b25d8a0c09f3bbcfe.jpg",
    description: "Atmospheric indie rock quartet known for ethereal soundscapes and intimate live performances that transport audiences."
  },
  {
    id: "velvet-wave",
    name: "Velvet Wave",
    genre: "Alternative / Psychedelic",
    upcomingShow: "Velvet Wave Fest",
    location: "Yogyakarta · Amphitheater",
    date: "22 Dec 2026",
    imageUrl: "https://cdn.21st.dev/assets/mirror/8b/8bb738bf2f00d7f7ed3c3ec034adb9938ad38f4be4ac191d632a6a11ad525574.jpg",
    description: "Psychedelic groove collective blending funk, soul, and world music influences into a hypnotic live experience."
  },
  {
    id: "encore-collective",
    name: "Encore Collective",
    genre: "Multi-Genre / Crossover",
    upcomingShow: "Encore Night Pass",
    location: "Surabaya · Grand Dome",
    date: "28 Dec 2026",
    imageUrl: "https://cdn.21st.dev/assets/mirror/ac/ac5ac700b188d7ef16ee9dab868098b59f15c440db3f71d4e8c03262a3287577.jpg",
    description: "Curated showcase of emerging talent across genres, celebrating diversity and innovation in contemporary music."
  },
];

export function FeaturedArtists() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="artists"
      className="w-full overflow-x-clip bg-[#000000] py-24 text-[#F5EFF7]"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="mb-16 text-center">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[#8F1330]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#8F1330]" />
            Featured Artists
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight text-[#F5EFF7]">
            Temukan Bakat Favoritmu
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-[#CBBCD6]">
            Kenali artis dan lineup yang siap membawa pengalaman live tak terlupakan di Encore.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Featured Artist Showcase */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl border border-[#7B5B9E] bg-[#160720]">
              <motion.img
                key={ARTISTS[activeIndex].id}
                src={ARTISTS[activeIndex].imageUrl}
                alt={ARTISTS[activeIndex].name}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="h-64 w-full object-cover"
              />
              <div className="p-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#8F1330]">
                    <Music2 className="h-6 w-6 text-[#F5EFF7]" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-[#F5EFF7]">
                      {ARTISTS[activeIndex].name}
                    </h3>
                    <p className="text-sm text-[#CBBCD6]">
                      {ARTISTS[activeIndex].genre}
                    </p>
                  </div>
                </div>

                <p className="mt-6 text-[#CBBCD6] leading-relaxed">
                  {ARTISTS[activeIndex].description}
                </p>

                <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[#7B5B9E] pt-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#4E326D]">
                      <Users className="h-5 w-5 text-[#CBBCD6]" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#CBBCD6]">
                        Upcoming Show
                      </p>
                      <p className="text-sm font-semibold text-[#F5EFF7]">
                        {ARTISTS[activeIndex].upcomingShow}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#4E326D]">
                      <MapPin className="h-5 w-5 text-[#CBBCD6]" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#CBBCD6]">
                        Location
                      </p>
                      <p className="text-sm font-semibold text-[#F5EFF7]">
                        {ARTISTS[activeIndex].location}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Calendar className="h-5 w-5 text-[#8F1330]" />
                    <span className="font-medium text-[#F5EFF7]">
                      {ARTISTS[activeIndex].date}
                    </span>
                  </div>
                  <button className="rounded-full bg-[#8F1330] px-6 py-2.5 text-sm font-semibold text-[#F5EFF7] transition-colors hover:bg-[#700F27]">
                    Info Tiket
                  </button>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
              {ARTISTS.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2 w-2 rounded-full transition-all ${
                    index === activeIndex
                      ? "w-6 bg-[#8F1330]"
                      : "bg-[#7B5B9E] hover:bg-[#CBBCD6]"
                  }`}
                  aria-label={`Show artist ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Artist Grid */}
          <div className="grid grid-cols-2 gap-4">
            {ARTISTS.map((artist, index) => (
              <button
                key={artist.id}
                onClick={() => setActiveIndex(index)}
                className={`group relative overflow-hidden rounded-xl border transition-all ${
                  index === activeIndex
                    ? "border-[#8F1330] bg-[#4E326D]/30"
                    : "border-[#7B5B9E] bg-[#160720] hover:border-[#8F1330]/50"
                }`}
              >
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={artist.imageUrl}
                    alt={artist.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3">
                    <span className="block text-sm font-semibold text-[#F5EFF7]">
                      {artist.name}
                    </span>
                    <span className="block text-xs text-[#CBBCD6]">
                      {artist.genre}
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium text-[#CBBCD6]">
                        Next Show
                      </p>
                      <p className="text-sm font-semibold text-[#F5EFF7] line-clamp-1">
                        {artist.upcomingShow}
                      </p>
                    </div>
                    <span className="text-xs font-mono text-[#8F1330]">
                      {artist.date.split(" ")[0]}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-16 text-center">
          <p className="text-sm text-[#CBBCD6]">
            Lihat lineup lengkap dan semua artis yang tampil di{" "}
            <a
              href="#concerts"
              className="font-semibold text-[#8F1330] hover:text-[#F5EFF7] transition-colors"
            >
              Konser Tersedia
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}