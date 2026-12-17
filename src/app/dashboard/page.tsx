"use client";

import { useAuth } from "@/lib/auth-context";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Calendar, Users, Ticket, MapPin, Gift } from "lucide-react";

export default function DashboardPage() {
  const { user } = useAuth();

  if (user?.role === "superadmin") {
    return (
      <div className="p-8 space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-[#F5EFF7] mb-2">
            Superadmin Dashboard
          </h1>
          <p className="text-[#CBBCD6]">
            Kelola master data dan artist untuk platform Encore
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link href="/dashboard/artists/create">
            <Card className="border-[#7B5B9E] bg-[#4E326D]/30 hover:bg-[#4E326D]/50 cursor-pointer transition-all duration-200">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-[#8F1330]">
                    <Plus className="w-6 h-6 text-[#F5EFF7]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#F5EFF7]">Create Artist</h3>
                    <p className="text-sm text-[#CBBCD6]">Buat artist baru dengan admin</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/dashboard/artists">
            <Card className="border-[#7B5B9E] bg-[#4E326D]/30 hover:bg-[#4E326D]/50 cursor-pointer transition-all duration-200">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-[#8F1330]">
                    <Users className="w-6 h-6 text-[#F5EFF7]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#F5EFF7]">Manage Artists</h3>
                    <p className="text-sm text-[#CBBCD6]">Kelola semua artist</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/dashboard/venue-categories">
            <Card className="border-[#7B5B9E] bg-[#4E326D]/30 hover:bg-[#4E326D]/50 cursor-pointer transition-all duration-200">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-[#8F1330]">
                    <MapPin className="w-6 h-6 text-[#F5EFF7]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#F5EFF7]">Venue Categories</h3>
                    <p className="text-sm text-[#CBBCD6]">Kelola kategori venue</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Info Card */}
        <Card className="border-[#7B5B9E] bg-[#4E326D]/30">
          <CardHeader>
            <CardTitle className="text-[#F5EFF7]">Panduan Superadmin</CardTitle>
            <CardDescription className="text-[#CBBCD6]">
              Fungsi dan tanggung jawab Anda
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-[#CBBCD6]">
              <li className="flex gap-3">
                <span className="text-[#8F1330] font-bold">•</span>
                <span>Kelola kategori venue untuk seluruh platform</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#8F1330] font-bold">•</span>
                <span>Create artist dan auto-generate admin untuk setiap artist</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#8F1330] font-bold">•</span>
                <span>Manage admin yang terbuat otomatis dari artist creation</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (user?.role === "admin") {
    return (
      <div className="p-8 space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-[#F5EFF7] mb-2">
            Admin Dashboard
          </h1>
          <p className="text-[#CBBCD6]">
            Kelola event, venue, ticket, dan scan tiket untuk artist Anda
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link href="/dashboard/events/create">
            <Card className="border-[#7B5B9E] bg-[#4E326D]/30 hover:bg-[#4E326D]/50 cursor-pointer transition-all duration-200">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-[#8F1330]">
                    <Plus className="w-6 h-6 text-[#F5EFF7]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#F5EFF7]">Create Event</h3>
                    <p className="text-sm text-[#CBBCD6]">Buat event baru</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/dashboard/events">
            <Card className="border-[#7B5B9E] bg-[#4E326D]/30 hover:bg-[#4E326D]/50 cursor-pointer transition-all duration-200">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-[#8F1330]">
                    <Calendar className="w-6 h-6 text-[#F5EFF7]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#F5EFF7]">Manage Events</h3>
                    <p className="text-sm text-[#CBBCD6]">Kelola semua event</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/dashboard/scanner">
            <Card className="border-[#7B5B9E] bg-[#4E326D]/30 hover:bg-[#4E326D]/50 cursor-pointer transition-all duration-200">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-[#8F1330]">
                    <Plus className="w-6 h-6 text-[#F5EFF7]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#F5EFF7]">QR Scanner</h3>
                    <p className="text-sm text-[#CBBCD6]">Scan tiket pengunjung</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/dashboard/venues">
            <Card className="border-[#7B5B9E] bg-[#4E326D]/30 hover:bg-[#4E326D]/50 cursor-pointer transition-all duration-200">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-[#8F1330]">
                    <MapPin className="w-6 h-6 text-[#F5EFF7]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#F5EFF7]">Venues</h3>
                    <p className="text-sm text-[#CBBCD6]">Kelola venue</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/dashboard/kategori-tiket">
            <Card className="border-[#7B5B9E] bg-[#4E326D]/30 hover:bg-[#4E326D]/50 cursor-pointer transition-all duration-200">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-[#8F1330]">
                    <Ticket className="w-6 h-6 text-[#F5EFF7]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#F5EFF7]">Ticket Categories</h3>
                    <p className="text-sm text-[#CBBCD6]">Kelola kategori tiket</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/dashboard/benefits">
            <Card className="border-[#7B5B9E] bg-[#4E326D]/30 hover:bg-[#4E326D]/50 cursor-pointer transition-all duration-200">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-[#8F1330]">
                    <Gift className="w-6 h-6 text-[#F5EFF7]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#F5EFF7]">Benefits</h3>
                    <p className="text-sm text-[#CBBCD6]">Kelola benefit tiket</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Info Card */}
        <Card className="border-[#7B5B9E] bg-[#4E326D]/30">
          <CardHeader>
            <CardTitle className="text-[#F5EFF7]">Panduan Admin</CardTitle>
            <CardDescription className="text-[#CBBCD6]">
              Fungsi dan tanggung jawab Anda
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-[#CBBCD6]">
              <li className="flex gap-3">
                <span className="text-[#8F1330] font-bold">•</span>
                <span>Manage Event: Create, edit, dan delete event</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#8F1330] font-bold">•</span>
                <span>Master Data: Kelola venue dan kategori tiket</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#8F1330] font-bold">•</span>
                <span>Manage Benefits: Kelola benefit untuk tiket</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#8F1330] font-bold">•</span>
                <span>QR Scanner: Scan tiket pengunjung di event</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-8 text-center">
      <p className="text-[#CBBCD6]">Role tidak dikenali</p>
    </div>
  );
}