"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { apiClient } from "@/lib/api";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import {
  LayoutDashboardIcon,
  Music,
  Plus,
  FileText,
  MapPin,
  Ticket,
  Gift,
  QrCode,
  LogOut,
  User,
  Settings,
  ChevronDown,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

interface NavGroup {
  label: string;
  items: NavItem[];
}

export function DashboardSidebar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  // Get navigation items based on role
  const getNavigation = (): NavGroup[] => {
    const baseNav: NavGroup[] = [
      {
        label: "Main",
        items: [
          {
            label: "Dashboard",
            href: "/dashboard",
            icon: <LayoutDashboardIcon className="w-4 h-4" />,
          },
        ],
      },
    ];

    if (user?.role === "superadmin") {
      return [
        ...baseNav,
        {
          label: "Master Data",
          items: [
            {
              label: "Kategori Venue",
              href: "/dashboard/venue-categories",
              icon: <MapPin className="w-4 h-4" />,
            },
          ],
        },
        {
          label: "Artists Management",
          items: [
            {
              label: "Manage Artists",
              href: "/dashboard/artists",
              icon: <Music className="w-4 h-4" />,
            },
            {
              label: "Create Artist",
              href: "/dashboard/artists/create",
              icon: <Plus className="w-4 h-4" />,
            },
          ],
        },
      ];
    }

    if (user?.role === "admin") {
      return [
        ...baseNav,
        {
          label: "Events",
          items: [
            {
              label: "Manage Events",
              href: "/dashboard/events",
              icon: <FileText className="w-4 h-4" />,
            },
            {
              label: "Create Event",
              href: "/dashboard/events/create",
              icon: <Plus className="w-4 h-4" />,
            },
          ],
        },
        {
          label: "Master Data",
          items: [
            {
              label: "Venues",
              href: "/dashboard/venues",
              icon: <MapPin className="w-4 h-4" />,
            },
            {
              label: "Ticket Categories",
              href: "/dashboard/kategori-tiket",
              icon: <Ticket className="w-4 h-4" />,
            },
            {
              label: "Benefits",
              href: "/dashboard/benefits",
              icon: <Gift className="w-4 h-4" />,
            },
          ],
        },
        {
          label: "Tools",
          items: [
            {
              label: "QR Scanner",
              href: "/dashboard/scanner",
              icon: <QrCode className="w-4 h-4" />,
            },
          ],
        },
      ];
    }

    return baseNav;
  };

  const navigation = getNavigation();

  const handleLogout = async () => {
    try {
      await apiClient.logout();
      logout();
      router.push("/artist/login");
    } catch (err) {
      console.error("Logout failed:", err);
      logout();
      router.push("/artist/login");
    }
  };

  const isActive = (href: string): boolean => {
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <Sidebar className="border-r border-[#7B5B9E] bg-[#160720]">
      {/* Header */}
      <div className="px-4 py-6 border-b border-[#7B5B9E]">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#8F1330] flex items-center justify-center">
            <Music className="w-5 h-5 text-[#F5EFF7]" />
          </div>
          <span className="font-bold text-[#F5EFF7] text-lg">Encore</span>
        </Link>
      </div>

      <SidebarContent className="px-0 py-4">
        {navigation.map((group, idx) => (
          <div key={idx}>
            <SidebarGroup className="px-0 py-0">
              <SidebarGroupLabel className="px-4 py-2 text-xs font-semibold text-[#CBBCD6] uppercase tracking-wider">
                {group.label}
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {group.items.map((item) => {
                    const active = isActive(item.href);
                    return (
                      <SidebarMenuItem key={item.href}>
                        <SidebarMenuButton
                          asChild
                          className={cn(
                            "mx-2 rounded-md px-3 py-2 text-sm transition-all duration-200",
                            active
                              ? "bg-[#4E326D] text-[#8F1330] font-medium"
                              : "text-[#CBBCD6] hover:text-[#F5EFF7] hover:bg-[#4E326D]/50"
                          )}
                        >
                          <Link href={item.href} className="flex items-center gap-3">
                            <span className={cn(
                              "w-4 h-4 flex items-center justify-center",
                              active && "text-[#8F1330]"
                            )}>
                              {item.icon}
                            </span>
                            <span className="flex-1">{item.label}</span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
            {idx < navigation.length - 1 && (
              <SidebarSeparator className="my-2 mx-2 bg-[#7B5B9E]/30" />
            )}
          </div>
        ))}
      </SidebarContent>

      {/* Footer */}
      <SidebarFooter className="border-t border-[#7B5B9E] px-0 py-4">
        {user && (
          <SidebarMenu>
            <SidebarMenuItem>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <SidebarMenuButton className="mx-2 px-3 py-2 hover:bg-[#4E326D]/50 transition-all">
                    <Avatar className="h-8 w-8">
                      <AvatarImage alt={user.full_name} />
                      <AvatarFallback className="bg-[#8F1330] text-[#F5EFF7] font-semibold">
                        {user.full_name
                          ?.split(" ")
                          .map((n) => n[0])
                          .join("")
                          .toUpperCase() || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 text-left min-w-0">
                      <p className="text-sm font-medium text-[#F5EFF7] truncate">
                        {user.full_name}
                      </p>
                      <p className="text-xs text-[#CBBCD6] truncate">
                        {user.role}
                      </p>
                    </div>
                    <ChevronDown className="w-4 h-4 text-[#CBBCD6]" />
                  </SidebarMenuButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent side="right" align="end" className="w-56 bg-[#4E326D] border-[#7B5B9E]">
                  <DropdownMenuGroup>
                    <DropdownMenuLabel className="text-[#F5EFF7]">
                      {user.full_name}
                    </DropdownMenuLabel>
                    <div className="px-2 py-1.5 text-xs text-[#CBBCD6]">
                      {user.email}
                    </div>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator className="bg-[#7B5B9E]/30" />
                  <DropdownMenuGroup>
                    <DropdownMenuItem className="text-[#CBBCD6] hover:text-[#F5EFF7] cursor-pointer">
                      <User className="w-4 h-4 mr-2" />
                      <span>Profile</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-[#CBBCD6] hover:text-[#F5EFF7] cursor-pointer">
                      <Settings className="w-4 h-4 mr-2" />
                      <span>Settings</span>
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator className="bg-[#7B5B9E]/30" />
                  <DropdownMenuGroup>
                    <DropdownMenuItem
                      onClick={handleLogout}
                      className="text-[#8F1330] hover:text-[#F5EFF7] hover:bg-[#8F1330] cursor-pointer"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      <span>Logout</span>
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
          </SidebarMenu>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
