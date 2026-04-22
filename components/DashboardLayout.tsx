"use client";

import { useState } from "react";
import { 
  Home, 
  Bell, 
  MessageCircle, 
  Settings, 
  LogOut, 
  Heart, 
  LayoutGrid, 
  Mail,
  Send,
  User as UserIcon,
  Briefcase,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const sidebarItems = [
    { icon: Home, label: "Home", href: "/dashboard/home" },
    { icon: UserIcon, label: "Profile", href: "/dashboard/profile" },
    { icon: Settings, label: "Settings", href: "/dashboard/settings" },
    { icon: Heart, label: "Favorites", href: "/dashboard/favorites" },
    { icon: LayoutGrid, label: "Feed", href: "/dashboard" },
    { icon: MessageCircle, label: "Messages", href: "/dashboard/messages" },
    { icon: Mail, label: "Inbox", href: "/dashboard/inbox" },
    { icon: Briefcase, label: "Jobs", href: "/dashboard/jobs" },
    { icon: Send, label: "Sent", href: "/dashboard/sent" },
  ];

  const navItems = [
    { label: "Home", href: "/dashboard/home" },
    { label: "Top Posts", href: "/dashboard/top-posts" },
    { label: "Following Posts", href: "/dashboard/following-posts" },
  ];

  return (
    <div className="min-h-screen bg-[#f0f2f5] flex flex-col text-[#4c5d73]">
      {/* Top Navigation */}
      <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6 sticky top-0 z-50">
        <div className="flex items-center gap-12">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="bg-[#4ed0be] p-1.5 rounded-lg shadow-sm">
              <Heart className="w-6 h-6 text-white fill-current" />
            </div>
            <span className="text-2xl font-bold text-[#4c5d73]">Voiceo</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-8 h-16">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-semibold transition-all h-full flex items-center px-1 border-b-2 ${
                  pathname === item.href 
                    ? "text-[#4ed0be] border-[#4ed0be]" 
                    : "text-[#8e9aaf] border-transparent hover:text-[#4ed0be]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <button className="p-2.5 bg-[#f0f2f5] hover:bg-gray-100 rounded-full transition-colors">
              <LayoutGrid className="w-5 h-5 text-[#4c5d73]" />
            </button>
            <button className="p-2.5 bg-[#f0f2f5] hover:bg-gray-100 rounded-full transition-colors">
              <Bell className="w-5 h-5 text-[#4c5d73]" />
            </button>
            <button className="p-2.5 bg-[#f0f2f5] hover:bg-gray-100 rounded-full transition-colors">
              <MessageCircle className="w-5 h-5 text-[#4c5d73]" />
            </button>
          </div>
          
          <div className="h-10 w-10 rounded-full overflow-hidden border-2 border-gray-100 cursor-pointer">
            <img src="https://i.pravatar.cc/150?u=me" alt="Profile" className="w-full h-full object-cover" />
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar */}
        <aside className="w-20 bg-white border-r border-gray-100 flex flex-col items-center py-4 gap-4 sticky top-16 h-[calc(100vh-64px)] overflow-y-auto no-scrollbar">
          {sidebarItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`p-3 rounded-xl transition-all ${
                pathname === item.href 
                  ? "bg-[#4c5d73] text-white shadow-lg shadow-[#4c5d73]/20" 
                  : item.label === "Feed" && pathname === "/dashboard"
                    ? "bg-[#e8fbf8] text-[#4ed0be]"
                    : "hover:bg-gray-50 text-[#8e9aaf]"
              }`}
              title={item.label}
            >
              <item.icon className="w-6 h-6" />
            </Link>
          ))}
          <button className="p-3 mt-auto hover:bg-red-50 text-[#8e9aaf] hover:text-red-500 rounded-xl transition-colors">
            <LogOut className="w-6 h-6" />
          </button>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <main className="flex-1 overflow-y-auto p-6 bg-[#f8faff]">
            <div className="max-w-4xl mx-auto pb-12">
              {children}
            </div>
            
            {/* Dashboard Footer */}
            <footer className="max-w-4xl mx-auto border-t border-gray-200 pt-8 pb-12">
              <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="bg-[#4ed0be] p-1 rounded-lg">
                    <Heart className="w-4 h-4 text-white fill-current" />
                  </div>
                  <span className="font-bold text-lg">Voiceo</span>
                </div>
                
                <div className="flex items-center gap-8 text-sm font-medium text-[#8e9aaf]">
                  <Link href="/about" className="hover:text-[#4ed0be] transition-colors">About Us</Link>
                  <Link href="/privacy" className="hover:text-[#4ed0be] transition-colors">Privacy Policy</Link>
                  <Link href="/terms" className="hover:text-[#4ed0be] transition-colors">Terms of Service</Link>
                  <Link href="/help" className="hover:text-[#4ed0be] transition-colors">Help Center</Link>
                </div>
                
                <p className="text-xs text-[#8e9aaf]">
                  © 2024 Voiceo Inc. All rights reserved.
                </p>
              </div>
            </footer>
          </main>
        </div>
      </div>
    </div>
  );
}
