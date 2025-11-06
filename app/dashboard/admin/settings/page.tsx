"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Save, RotateCcw, Download, Upload } from "lucide-react"

export default function AdminSettingsPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [settings, setSettings] = useState({
    schoolName: "SMK IT",
    schoolCode: "123456",
    academicYear: "2024/2025",
    semester: "Ganjil",
    contactEmail: "info@smkit.edu",
    phoneNumber: "021-123456",
  })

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

  const handleInputChange = (field: string, value: string) => {
    setSettings({ ...settings, [field]: value })
  }

  const handleSave = () => {
    alert("Pengaturan berhasil disimpan!")
  }

  const handleReset = () => {
    setSettings({
      schoolName: "SMK IT",
      schoolCode: "123456",
      academicYear: "2024/2025",
      semester: "Ganjil",
      contactEmail: "info@smkit.edu",
      phoneNumber: "021-123456",
    })
  }

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar role="admin" userName={user?.name || "Admin"} />

      <main className="flex-1 ml-20 md:ml-64 overflow-auto">
        <DashboardHeader title="Pengaturan Sistem" subtitle="Konfigurasi sistem rapor digital" />

        <div className="p-6 space-y-6 max-w-2xl">
          {/* School Settings */}
          <Card className="p-6 border border-border">
            <h3 className="font-semibold text-foreground mb-4">Informasi Sekolah</h3>
            <div className="space-y-4">
              <div>
                <Label htmlFor="schoolName">Nama Sekolah</Label>
                <Input
                  id="schoolName"
                  value={settings.schoolName}
                  onChange={(e) => handleInputChange("schoolName", e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="schoolCode">Kode Sekolah</Label>
                <Input
                  id="schoolCode"
                  value={settings.schoolCode}
                  onChange={(e) => handleInputChange("schoolCode", e.target.value)}
                  className="mt-1"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="academicYear">Tahun Ajaran</Label>
                  <Input
                    id="academicYear"
                    value={settings.academicYear}
                    onChange={(e) => handleInputChange("academicYear", e.target.value)}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="semester">Semester</Label>
                  <select
                    id="semester"
                    value={settings.semester}
                    onChange={(e) => handleInputChange("semester", e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground mt-1"
                  >
                    <option>Ganjil</option>
                    <option>Genap</option>
                  </select>
                </div>
              </div>
            </div>
          </Card>

          {/* Contact Settings */}
          <Card className="p-6 border border-border">
            <h3 className="font-semibold text-foreground mb-4">Kontak & Email</h3>
            <div className="space-y-4">
              <div>
                <Label htmlFor="contactEmail">Email</Label>
                <Input
                  id="contactEmail"
                  type="email"
                  value={settings.contactEmail}
                  onChange={(e) => handleInputChange("contactEmail", e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="phoneNumber">Nomor Telepon</Label>
                <Input
                  id="phoneNumber"
                  value={settings.phoneNumber}
                  onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
                  className="mt-1"
                />
              </div>
            </div>
          </Card>

          {/* System Backup */}
          <Card className="p-6 border border-border">
            <h3 className="font-semibold text-foreground mb-4">Backup & Export</h3>
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">Kelola backup data sistem dan export rapor</p>
              <div className="grid md:grid-cols-2 gap-3">
                <Button variant="outline" className="gap-2 bg-transparent">
                  <Download className="w-4 h-4" />
                  Backup Sekarang
                </Button>
                <Button variant="outline" className="gap-2 bg-transparent">
                  <Upload className="w-4 h-4" />
                  Restore Backup
                </Button>
              </div>
            </div>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button onClick={handleSave} className="gap-2">
              <Save className="w-4 h-4" />
              Simpan Pengaturan
            </Button>
            <Button variant="outline" onClick={handleReset} className="gap-2 bg-transparent">
              <RotateCcw className="w-4 h-4" />
              Reset
            </Button>
          </div>

          {/* Info */}
          <Card className="p-4 border border-accent/30 bg-accent/5">
            <p className="text-sm text-muted-foreground">
              Perubahan pengaturan akan mempengaruhi seluruh sistem. Pastikan untuk membuat backup sebelum melakukan
              perubahan penting.
            </p>
          </Card>
        </div>
      </main>
    </div>
  )
}
