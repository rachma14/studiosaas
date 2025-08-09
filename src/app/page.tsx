import Footer from "@/components/footer";
import Hero from "@/components/hero";
import Navbar from "@/components/navbar";
import {
  ArrowUpRight,
  Camera,
  Calendar,
  BarChart3,
  Palette,
  Users,
  Shield,
  Smartphone,
  Globe,
  Edit3,
  Upload,
  Settings,
} from "lucide-react";
import { createClient } from "../../supabase/server";

export default async function Home() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <Navbar />
      <Hero />

      {/* Main Features Section */}
      <section id="features" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">
              Fitur Lengkap untuk Studio Fotografi Modern
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Platform all-in-one yang dirancang khusus untuk kebutuhan studio
              fotografi di Indonesia. Kelola bisnis Anda dengan lebih efisien
              dan profesional.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: <Camera className="w-8 h-8" />,
                title: "Landing Page Builder",
                description:
                  "Buat website studio yang menarik dengan drag & drop builder. Template khusus untuk fotografi Indonesia.",
                color: "purple",
              },
              {
                icon: <Calendar className="w-8 h-8" />,
                title: "Booking Management",
                description:
                  "Kelola jadwal booking dengan mudah. Kalender terintegrasi dengan sistem Kanban untuk tracking project.",
                color: "blue",
              },
              {
                icon: <BarChart3 className="w-8 h-8" />,
                title: "Marketing Analytics",
                description:
                  "Dashboard analytics lengkap dengan integrasi Meta Pixel, CAPI, dan Google Analytics 4.",
                color: "green",
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: "Multi-tenant & Role Management",
                description:
                  "Sistem role-based access untuk Owner, Admin, Staff, dan Viewer. Kelola tim dengan mudah.",
                color: "orange",
              },
              {
                icon: <Smartphone className="w-8 h-8" />,
                title: "Mobile-First Design",
                description:
                  "Interface yang dioptimalkan untuk mobile. Kelola studio dari mana saja, kapan saja.",
                color: "pink",
              },
              {
                icon: <Settings className="w-8 h-8" />,
                title: "Customizable Dashboard",
                description:
                  "Dashboard yang bisa disesuaikan tanpa hardcode. Branding dan pengaturan sesuai kebutuhan studio.",
                color: "indigo",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="p-6 bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100"
              >
                <div
                  className={`text-${feature.color}-600 mb-4 p-3 bg-${feature.color}-50 rounded-lg w-fit`}
                >
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Landing Page Builder Detail */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Palette className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-2xl font-bold">
                  Landing Page Builder yang Powerful
                </h3>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Edit3 className="w-5 h-5 text-purple-600 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Drag & Drop Editor</h4>
                    <p className="text-gray-600">
                      Edit website dengan mudah tanpa coding. Inline text
                      editing untuk perubahan cepat.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Upload className="w-5 h-5 text-purple-600 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">
                      Image Upload & Management
                    </h4>
                    <p className="text-gray-600">
                      Upload dan kelola foto portfolio dengan mudah. Optimasi
                      otomatis untuk web.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Globe className="w-5 h-5 text-purple-600 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">
                      Template Khusus Indonesia
                    </h4>
                    <p className="text-gray-600">
                      Template yang disesuaikan dengan selera dan budaya pasar
                      Indonesia.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-8 text-center">
              <Camera className="w-16 h-16 text-purple-600 mx-auto mb-4" />
              <h4 className="text-xl font-bold mb-2">
                Website Studio yang Memukau
              </h4>
              <p className="text-gray-600">
                Buat kesan pertama yang luar biasa dengan website yang
                profesional dan menarik
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Dipercaya oleh Studio Fotografi di Seluruh Indonesia
            </h2>
            <p className="text-purple-100 max-w-2xl mx-auto">
              Platform yang telah membantu ratusan studio fotografi meningkatkan
              bisnis mereka
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">150+</div>
              <div className="text-purple-100">Studio Fotografi</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">5000+</div>
              <div className="text-purple-100">Booking Dikelola</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">99.9%</div>
              <div className="text-purple-100">Uptime Terjamin</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-purple-100">Customer Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Siap Mengembangkan Studio Fotografi Anda?
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Bergabunglah dengan ratusan studio fotografi yang telah mempercayai
            platform kami untuk mengelola bisnis mereka.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="/dashboard"
              className="inline-flex items-center px-8 py-4 text-white bg-purple-600 rounded-lg hover:bg-purple-700 transition-colors text-lg font-medium"
            >
              Mulai Trial Gratis
              <ArrowUpRight className="ml-2 w-5 h-5" />
            </a>
            <a
              href="#features"
              className="inline-flex items-center px-8 py-4 text-purple-600 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors text-lg font-medium"
            >
              Pelajari Lebih Lanjut
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
