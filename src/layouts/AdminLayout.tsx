import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  ClipboardList,
  Package,
  DollarSign,
  Hammer,
  MapPin,
  Plug,
  Settings,
  Search,
  Bell,
  Menu,
  X,
  ArrowLeft,
} from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Overview', path: '/admin', icon: LayoutDashboard },
  { label: 'Leads', path: '/admin/leads', icon: Users },
  { label: 'Orders', path: '/admin/orders', icon: ClipboardList },
  { label: 'Products', path: '/admin/products', icon: Package },
  { label: 'Pricing', path: '/admin/pricing', icon: DollarSign },
  { label: 'Labor Rates', path: '/admin/labor', icon: Hammer },
  { label: 'Markets', path: '/admin/markets', icon: MapPin },
  { label: 'Integrations', path: '/admin/integrations', icon: Plug },
  { label: 'Settings', path: '/admin/settings', icon: Settings },
];

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const SidebarContent = () => (
    <div className="flex h-full flex-col bg-[#26352F] text-[#F7F6F2]">
      <div className="flex h-16 items-center justify-between border-b border-[#F7F6F2]/10 px-5">
        <Link to="/" className="flex items-center gap-2">
          <span className="font-heading text-base font-bold tracking-[0.2em]">ROOFING</span>
          <span className="rounded bg-[#A77C55] px-1.5 py-0.5 text-[10px] font-semibold uppercase text-[#F7F6F2]">
            Admin
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden"
          aria-label="Close Sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? 'bg-[#F7F6F2]/15 text-[#F7F6F2]'
                  : 'text-[#F7F6F2]/70 hover:bg-[#F7F6F2]/8 hover:text-[#F7F6F2]'
              }`}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-[#F7F6F2]/10 p-4">
        <Link
          to="/"
          className="flex items-center gap-2 rounded-md border border-[#F7F6F2]/20 px-3 py-2 text-xs font-medium text-[#F7F6F2]/85 transition-colors hover:bg-[#F7F6F2]/10"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Homeowner Site
        </Link>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F7F6F2] text-[#282B29]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block">
        <div className="fixed inset-y-0 left-0 w-64">
          <SidebarContent />
        </div>
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#282B29]/40"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="relative w-64">
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main Area */}
      <div className="flex flex-1 flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#E6E3DC] bg-[#FFFFFF] px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-md p-1.5 text-[#282B29] lg:hidden"
              aria-label="Open Sidebar"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="relative hidden sm:block">
              <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#777A74]" />
              <input
                type="text"
                placeholder="Search orders, leads, products..."
                className="w-72 rounded-md border border-[#E6E3DC] bg-[#F7F6F2] py-1.5 pr-3 pl-9 text-sm text-[#282B29] placeholder-[#777A74] focus:border-[#26352F] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden rounded-full border border-[#E6E3DC] bg-[#F0EFE9] px-3 py-1 text-xs font-medium text-[#777A74] sm:inline-block">
              Demo Account · Austin HQ
            </span>
            <button
              type="button"
              className="relative rounded-md p-1.5 text-[#777A74] hover:bg-[#F0EFE9] hover:text-[#282B29]"
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-[#A77C55]" />
            </button>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#26352F] text-xs font-semibold text-[#F7F6F2]">
              AD
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
