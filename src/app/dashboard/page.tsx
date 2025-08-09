import DashboardNavbar from "@/components/dashboard-navbar";
import {
  Camera,
  Calendar,
  BarChart3,
  Settings,
  Users,
  FileText,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  Plus,
} from "lucide-react";
import { redirect } from "next/navigation";
import { createClient } from "../../../supabase/server";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default async function Dashboard() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return redirect("/sign-in");
  }

  // Get user's studio
  const { data: studio } = await supabase
    .from("studios")
    .select("*")
    .eq("owner_id", user.id)
    .single();

  if (!studio) {
    return redirect("/sign-in");
  }

  // Fetch dashboard statistics
  const { data: bookings } = await supabase
    .from("bookings")
    .select("*")
    .eq("studio_id", studio.id);

  const { data: projects } = await supabase
    .from("projects")
    .select("*")
    .eq("studio_id", studio.id);

  const { data: sessions } = await supabase
    .from("sessions")
    .select("*")
    .eq("studio_id", studio.id);

  const { data: recentActivities } = await supabase
    .from("activities")
    .select("*")
    .eq("studio_id", studio.id)
    .order("created_at", { ascending: false })
    .limit(3);

  // Calculate statistics
  const totalBookings = bookings?.length || 0;
  const activeProjects =
    projects?.filter((p) => p.status === "active").length || 0;
  const completedSessions =
    sessions?.filter((s) => s.status === "completed").length || 0;
  const monthlyRevenue =
    bookings?.reduce((sum, booking) => sum + (booking.price || 0), 0) || 0;

  const stats = {
    totalBookings,
    activeProjects,
    completedSessions,
    monthlyRevenue: `Rp ${monthlyRevenue.toLocaleString("id-ID")}`,
  };

  // Get recent bookings
  const recentBookings =
    bookings?.slice(0, 3).map((booking) => ({
      id: booking.id,
      client: booking.client_name,
      type: booking.booking_type,
      date: booking.booking_date,
      status: booking.status,
    })) || [];

  return (
    <>
      <DashboardNavbar />
      <main className="w-full bg-gray-50 min-h-screen">
        <div className="container mx-auto px-4 py-8">
          {/* Header Section */}
          <header className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Dashboard Studio
            </h1>
            <p className="text-gray-600">
              Selamat datang kembali! Kelola studio fotografi Anda dengan mudah.
            </p>
          </header>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="bg-white">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  Total Booking
                </CardTitle>
                <Calendar className="h-4 w-4 text-blue-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900">
                  {stats.totalBookings}
                </div>
                <p className="text-xs text-green-600 mt-1">
                  +12% dari bulan lalu
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  Proyek Aktif
                </CardTitle>
                <Camera className="h-4 w-4 text-purple-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900">
                  {stats.activeProjects}
                </div>
                <p className="text-xs text-blue-600 mt-1">Sedang berlangsung</p>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  Sesi Selesai
                </CardTitle>
                <CheckCircle className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900">
                  {stats.completedSessions}
                </div>
                <p className="text-xs text-gray-500 mt-1">Bulan ini</p>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  Pendapatan
                </CardTitle>
                <TrendingUp className="h-4 w-4 text-emerald-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900">
                  {stats.monthlyRevenue}
                </div>
                <p className="text-xs text-emerald-600 mt-1">+8% dari target</p>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Tabs */}
          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="bg-white border">
              <TabsTrigger value="overview">Ringkasan</TabsTrigger>
              <TabsTrigger value="bookings">Booking Terbaru</TabsTrigger>
              <TabsTrigger value="modules">Modul Platform</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Quick Actions */}
                <Card className="bg-white">
                  <CardHeader>
                    <CardTitle className="text-lg">Aksi Cepat</CardTitle>
                    <CardDescription>
                      Akses fitur utama dengan sekali klik
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button className="w-full justify-start" variant="outline">
                      <Plus className="mr-2 h-4 w-4" />
                      Buat Booking Baru
                    </Button>
                    <Button className="w-full justify-start" variant="outline">
                      <Camera className="mr-2 h-4 w-4" />
                      Buat Landing Page
                    </Button>
                    <Button className="w-full justify-start" variant="outline">
                      <BarChart3 className="mr-2 h-4 w-4" />
                      Lihat Analytics
                    </Button>
                    <Button className="w-full justify-start" variant="outline">
                      <Settings className="mr-2 h-4 w-4" />
                      Pengaturan Studio
                    </Button>
                  </CardContent>
                </Card>

                {/* Recent Activity */}
                <Card className="bg-white">
                  <CardHeader>
                    <CardTitle className="text-lg">Aktivitas Terbaru</CardTitle>
                    <CardDescription>
                      Update terkini dari studio Anda
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {recentActivities && recentActivities.length > 0 ? (
                      recentActivities.map((activity, index) => {
                        const colors = [
                          "bg-green-500",
                          "bg-blue-500",
                          "bg-purple-500",
                        ];
                        const timeAgo = new Date(
                          activity.created_at,
                        ).toLocaleDateString("id-ID");
                        return (
                          <div
                            key={activity.id}
                            className="flex items-center space-x-3"
                          >
                            <div
                              className={`w-2 h-2 ${colors[index % colors.length]} rounded-full`}
                            ></div>
                            <div className="flex-1">
                              <p className="text-sm font-medium">
                                {activity.description}
                              </p>
                              <p className="text-xs text-gray-500">{timeAgo}</p>
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      <div className="text-center text-gray-500 py-4">
                        <p className="text-sm">Belum ada aktivitas terbaru</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="bookings" className="space-y-6">
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle className="text-lg">Booking Terbaru</CardTitle>
                  <CardDescription>
                    Daftar booking yang perlu perhatian Anda
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentBookings.map((booking) => (
                      <div
                        key={booking.id}
                        className="flex items-center justify-between p-4 border rounded-lg"
                      >
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                            <Camera className="h-5 w-5 text-gray-600" />
                          </div>
                          <div>
                            <p className="font-medium">{booking.client}</p>
                            <p className="text-sm text-gray-500">
                              {booking.type}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium">{booking.date}</p>
                          <div className="flex items-center mt-1">
                            {booking.status === "confirmed" && (
                              <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                            )}
                            {booking.status === "pending" && (
                              <Clock className="h-4 w-4 text-yellow-500 mr-1" />
                            )}
                            {booking.status === "completed" && (
                              <CheckCircle className="h-4 w-4 text-blue-500 mr-1" />
                            )}
                            <span
                              className={`text-xs capitalize ${
                                booking.status === "confirmed"
                                  ? "text-green-600"
                                  : booking.status === "pending"
                                    ? "text-yellow-600"
                                    : "text-blue-600"
                              }`}
                            >
                              {booking.status === "confirmed"
                                ? "Dikonfirmasi"
                                : booking.status === "pending"
                                  ? "Menunggu"
                                  : "Selesai"}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="modules" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Landing Page Builder */}
                <Card className="bg-white hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader>
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                      <FileText className="h-6 w-6 text-blue-600" />
                    </div>
                    <CardTitle className="text-lg">
                      Landing Page Builder
                    </CardTitle>
                    <CardDescription>
                      Buat halaman landing yang menarik dengan drag-and-drop
                      editor
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button className="w-full">Buka Builder</Button>
                  </CardContent>
                </Card>

                {/* Booking Management */}
                <Card className="bg-white hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader>
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                      <Calendar className="h-6 w-6 text-purple-600" />
                    </div>
                    <CardTitle className="text-lg">Manajemen Booking</CardTitle>
                    <CardDescription>
                      Kelola jadwal, status booking, dan integrasi dengan Kanban
                      board
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button className="w-full">Kelola Booking</Button>
                  </CardContent>
                </Card>

                {/* Marketing & Analytics */}
                <Card className="bg-white hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader>
                    <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                      <BarChart3 className="h-6 w-6 text-emerald-600" />
                    </div>
                    <CardTitle className="text-lg">
                      Marketing & Analytics
                    </CardTitle>
                    <CardDescription>
                      Dashboard analytics dengan integrasi Meta Pixel, CAPI, dan
                      GA4
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button className="w-full">Lihat Analytics</Button>
                  </CardContent>
                </Card>

                {/* User Management */}
                <Card className="bg-white hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader>
                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                      <Users className="h-6 w-6 text-orange-600" />
                    </div>
                    <CardTitle className="text-lg">Manajemen User</CardTitle>
                    <CardDescription>
                      Kelola tim, role, dan akses pengguna dengan sistem
                      multi-tenant
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button className="w-full">Kelola User</Button>
                  </CardContent>
                </Card>

                {/* Studio Settings */}
                <Card className="bg-white hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader>
                    <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                      <Settings className="h-6 w-6 text-gray-600" />
                    </div>
                    <CardTitle className="text-lg">Pengaturan Studio</CardTitle>
                    <CardDescription>
                      Kustomisasi branding, layanan, dan konfigurasi platform
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button className="w-full">Buka Pengaturan</Button>
                  </CardContent>
                </Card>

                {/* Help & Support */}
                <Card className="bg-white hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader>
                    <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                      <AlertCircle className="h-6 w-6 text-red-600" />
                    </div>
                    <CardTitle className="text-lg">Bantuan & Support</CardTitle>
                    <CardDescription>
                      Dokumentasi, tutorial, dan dukungan teknis untuk platform
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button className="w-full" variant="outline">
                      Butuh Bantuan?
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </>
  );
}
