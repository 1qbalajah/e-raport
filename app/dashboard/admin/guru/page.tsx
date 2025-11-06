"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Search, Edit2, Trash2, Eye, Download } from "lucide-react"

const mockGurus = [
  { id: 1, nama: "Ibu Siti", nip: "1234567890", mapel: "Matematika", kelas: "X RPL 1, X RPL 2", status: "Aktif" },
  { id: 2, nama: "Pak Budi", nip: "1234567891", mapel: "Bahasa Indonesia", kelas: "X RPL 1", status: "Aktif" },
  { id: 3, nama: "Ibu Eka", nip: "1234567892", mapel: "IPA", kelas: "X TKJ", status: "Aktif" },
]

export default function AdminGuruPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    const userData = localStorage.getItem("user")
    const userRole = localStorage.getItem("userRole")

    if (!userData || userRole !== "admin") {
      router.push("/login")
      return
    }

    setUser(JSON.parse(userData))
    setLoading(false)
  }, [router])

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>
  }

  const filteredGurus = mockGurus.filter(
    (guru) =>
      guru.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      guru.nip.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="flex h-screen bg-background">
      <Sidebar role="admin" userName={user?.name || "Admin"} />

      <main className="flex-1 ml-20 md:ml-64 overflow-auto">
        <DashboardHeader title="Data Guru" subtitle="Manajemen data guru dan pengajar" />

        <div className="p-6 space-y-6">
          {/* Stats */}
          <div className="grid md:grid-cols-3 gap-4">
            <Card className="p-4 border border-border">
              <p className="text-sm text-muted-foreground mb-1">Total Guru</p>
              <p className="text-3xl font-bold text-primary">35</p>
            </Card>
            <Card className="p-4 border border-border">
              <p className="text-sm text-muted-foreground mb-1">Guru Aktif</p>
              <p className="text-3xl font-bold text-accent">34</p>
            </Card>
            <Card className="p-4 border border-border">
              <p className="text-sm text-muted-foreground mb-1">Guru Non Aktif</p>
              <p className="text-3xl font-bold text-orange-600">1</p>
            </Card>
          </div>

          {/* Filters & Actions */}
          <Card className="p-6 border border-border">
            <div className="space-y-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 flex items-center gap-2 bg-muted px-3 py-2 rounded-lg">
                  <Search className="w-4 h-4 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Cari nama atau NIP..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="bg-transparent border-0 outline-none w-full placeholder:text-muted-foreground"
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <Button className="gap-2">
                  <Plus className="w-4 h-4" />
                  Tambah Guru
                </Button>
                <Button variant="outline" className="gap-2 bg-transparent">
                  <Download className="w-4 h-4" />
                  Export
                </Button>
              </div>
            </div>
          </Card>

          {/* Gurus Table */}
          <Card className="p-6 border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-semibold text-foreground">No</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Nama</th>
                    <th className="text-center py-3 px-4 font-semibold text-foreground">NIP</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Mata Pelajaran</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Kelas</th>
                    <th className="text-center py-3 px-4 font-semibold text-foreground">Status</th>
                    <th className="text-center py-3 px-4 font-semibold text-foreground">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredGurus.map((guru, idx) => (
                    <tr key={guru.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="py-3 px-4 text-foreground">{idx + 1}</td>
                      <td className="py-3 px-4 text-foreground font-medium">{guru.nama}</td>
                      <td className="text-center py-3 px-4 text-muted-foreground">{guru.nip}</td>
                      <td className="py-3 px-4 text-foreground text-sm">{guru.mapel}</td>
                      <td className="py-3 px-4 text-foreground text-sm">{guru.kelas}</td>
                      <td className="text-center py-3 px-4">
                        <span className="px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-700">
                          {guru.status}
                        </span>
                      </td>
                      <td className="text-center py-3 px-4">
                        <div className="flex justify-center gap-2">
                          <button className="p-1 hover:bg-muted rounded transition-colors" title="Detail">
                            <Eye className="w-4 h-4 text-muted-foreground" />
                          </button>
                          <button className="p-1 hover:bg-muted rounded transition-colors" title="Edit">
                            <Edit2 className="w-4 h-4 text-muted-foreground" />
                          </button>
                          <button className="p-1 hover:bg-destructive/10 rounded transition-colors" title="Hapus">
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredGurus.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <p>Tidak ada data guru yang ditemukan</p>
              </div>
            )}
          </Card>
        </div>
      </main>
    </div>
  )
}
