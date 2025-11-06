"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, FileText, Users, BarChart3, Clock, Heart, Settings, LogOut, ChevronDown, Menu, X } from "lucide-react"

interface SidebarProps {
  role: string
  userName: string
}

const menuItems = {
  siswa: [
    { label: "Dashboard", href: "/dashboard/siswa", icon: Home },
    { label: "Nilai", href: "/dashboard/siswa/nilai", icon: BarChart3 },
    { label: "Absensi", href: "/dashboard/siswa/absensi", icon: Clock },
    { label: "Rapor", href: "/dashboard/siswa/rapor", icon: FileText },
    { label: "Konseling", href: "/dashboard/siswa/konseling", icon: Heart },
  ],
  guru: [
    { label: "Dashboard", href: "/dashboard/guru", icon: Home },
    { label: "Data Siswa", href: "/dashboard/guru/siswa", icon: Users },
    { label: "Input Nilai", href: "/dashboard/guru/nilai", icon: BarChart3 },
    { label: "Rapor", href: "/dashboard/guru/rapor", icon: FileText },
  ],
  wali: [
    { label: "Dashboard", href: "/dashboard/wali", icon: Home },
    { label: "Review Nilai", href: "/dashboard/wali/review", icon: BarChart3 },
    { label: "Persetujuan", href: "/dashboard/wali/persetujuan", icon: FileText },
  ],
  admin: [
    { label: "Dashboard", href: "/dashboard/admin", icon: Home },
    { label: "Data Siswa", href: "/dashboard/admin/siswa", icon: Users },
    { label: "Data Guru", href: "/dashboard/admin/guru", icon: Users },
    { label: "Monitoring", href: "/dashboard/admin/monitoring", icon: BarChart3 },
    { label: "Pengaturan", href: "/dashboard/admin/settings", icon: Settings },
  ],
}

export function Sidebar({ role, userName }: SidebarProps) {
  const pathname = usePathname()
  const [open, setOpen] = useState(true)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
      if (window.innerWidth < 768) {
        setOpen(false)
      }
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const items = menuItems[role as keyof typeof menuItems] || []

  const handleLogout = () => {
    localStorage.removeItem("user")
    localStorage.removeItem("userRole")
    window.location.href = "/"
  }

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed top-4 left-4 z-40 md:hidden p-2 hover:bg-muted rounded-lg"
      >
        {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen bg-sidebar border-r border-sidebar-border z-30 transition-all duration-300 flex flex-col ${
          open ? "w-64" : "w-20"
        } ${isMobile && !open && "-translate-x-full"}`}
      >
        {/* Logo Area */}
        <div className="h-16 border-b border-sidebar-border flex items-center justify-center gap-3 px-4">
          <div className="w-8 h-8 rounded-lg bg-sidebar-primary flex items-center justify-center flex-shrink-0">
            <FileText className="w-5 h-5 text-sidebar-primary-foreground" />
          </div>
          {open && <span className="font-bold text-sidebar-foreground truncate">Rapor Digital</span>}
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          {items.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => isMobile && setOpen(false)}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent/20"
                }`}
                title={!open ? item.label : undefined}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {open && <span className="text-sm font-medium">{item.label}</span>}
              </Link>
            )
          })}
        </nav>

        {/* User Menu */}
        <div className="border-t border-sidebar-border p-4 space-y-2">
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-sidebar-accent/20 text-sidebar-foreground text-sm"
            >
              {open && <span className="truncate font-medium">{userName}</span>}
              {open && <ChevronDown className="w-4 h-4 flex-shrink-0" />}
            </button>

            {showUserMenu && open && (
              <div className="absolute bottom-full left-0 right-0 mb-2 bg-card border border-border rounded-lg shadow-lg overflow-hidden z-50">
                <Link href="/dashboard/profile" className="block px-4 py-2 text-sm hover:bg-muted text-foreground">
                  Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-muted text-foreground flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            )}
          </div>

          {!open && (
            <button
              onClick={handleLogout}
              className="w-full flex justify-center p-2 hover:bg-sidebar-accent/20 rounded-lg text-sidebar-foreground"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          )}
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isMobile && open && <div className="fixed inset-0 bg-black/50 z-20" onClick={() => setOpen(false)} />}
    </>
  )
}
