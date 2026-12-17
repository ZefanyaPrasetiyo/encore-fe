"use client";

import React from "react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { AuthUser } from "@/lib/api";
import { Separator } from "@/components/ui/separator";

interface DashboardTopbarProps {
  user: AuthUser;
}

export function DashboardTopbar({ user }: DashboardTopbarProps) {
  return (
    <header className="sticky top-0 z-30 w-full border-b border-[#7B5B9E]/30 bg-[#160720]/80 backdrop-blur-sm">
      <div className="flex h-14 items-center gap-4 px-6">
        <SidebarTrigger className="text-[#CBBCD6] hover:text-[#F5EFF7]" />
        <Separator orientation="vertical" className="h-6 bg-[#7B5B9E]/30" />
        <div className="flex-1 flex items-center justify-between">
          <div>
            <p className="text-sm text-[#CBBCD6]">
              Welcome back, <span className="text-[#F5EFF7] font-medium">{user.full_name}</span>
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-block px-2 py-1 rounded text-xs font-medium bg-[#8F1330]/20 text-[#8F1330]">
              {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
