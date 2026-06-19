"use client";

import { useEffect, useState } from "react";
import api from "@/api/page";

import Header from "@/components/header";
import Sidebar from "@/components/sidebar";


import {
  UsersIcon,
  BuildingStorefrontIcon,
  MapPinIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
const [sidebarOpen, setSidebarOpen] = useState(false);
  const [totalPelanggan, setTotalPelanggan] = useState(0);
  const [totalPemilik, setTotalPemilik] = useState(0);
  const [totalPersebaran, setTotalPersebaran] = useState(0);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      setLoading(true);

      const [pelangganRes, pemilikRes, persebaranRes] =
        await Promise.all([
          api.get("/admin/pelanggan"),
          api.get("/admin/pemilik"),
          api.get("/admin/persebaran"),
        ]);

      setTotalPelanggan(
        Array.isArray(pelangganRes.data)
          ? pelangganRes.data.length
          : pelangganRes.data.data?.length || 0
      );

      setTotalPemilik(
        Array.isArray(pemilikRes.data)
          ? pemilikRes.data.length
          : pemilikRes.data.data?.length || 0
      );

      setTotalPersebaran(
        Array.isArray(persebaranRes.data)
          ? persebaranRes.data.length
          : persebaranRes.data.data?.length || 0
      );
    } catch (error) {
      console.error("Dashboard Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const totalPengguna = totalPelanggan + totalPemilik;

  return (
    <div className="min-h-screen bg-gray-100">
      <Header
  onMenuClick={() => setSidebarOpen(true)}
/>

<Sidebar
  isOpen={sidebarOpen}
  onClose={() => setSidebarOpen(false)}
/>

      <div className="pt-16 lg:ml-72 flex flex-col min-h-screen">
        <main className="flex-1 p-4 sm:p-4 lg:p-6 lg:p-8">

          {/* HEADER */}
          <div className="mb-8">
           <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
              Dashboard
            </h1>

            <p className="text-gray-500 mt-2">
              Selamat datang di halaman admin Isi Bensin Madiun
            </p>
          </div>

          {/* CARD STATISTIK */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">

            {/* PELANGGAN */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-4 lg:p-6 hover:shadow-lg transition-all">
              <div className="flex justify-between items-center">

                <div>
                  <p className="text-sm text-gray-500 font-medium">
                    Data Pelanggan
                  </p>

                  <h2 className="text-3xl lg:text-4xl font-bold text-blue-600 mt-3">
                    {loading ? "..." : totalPelanggan}
                  </h2>
                </div>

                <div className="w-12 h-12 lg:w-16 lg:h-16 rounded-2xl bg-blue-100 flex items-center justify-center">
                  <UsersIcon className="w-6 h-6 lg:w-8 lg:h-8 text-blue-600" />
                </div>
              </div>
            </div>

            {/* PEMILIK */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 hover:shadow-lg transition-all">
              <div className="flex justify-between items-center">

                <div>
                  <p className="text-sm text-gray-500 font-medium">
                    Data Pemilik
                  </p>

                  <h2 className="text-4xl font-bold text-green-600 mt-3">
                    {loading ? "..." : totalPemilik}
                  </h2>
                </div>

                <div className="w-12 h-12 lg:w-16 lg:h-16 rounded-2xl bg-green-100 flex items-center justify-center">
                  <BuildingStorefrontIcon className="w-6 h-6 lg:w-8 lg:h-8 text-green-600" />
                </div>
              </div>
            </div>

            {/* PERSEBARAN */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-smp-4 lg:p-6 hover:shadow-lg transition-all">
              <div className="flex justify-between items-center">

                <div>
                  <p className="text-sm text-gray-500 font-medium">
                    Persebaran Warung
                  </p>

                  <h2 className="text-4xl font-bold text-purple-600 mt-3">
                    {loading ? "..." : totalPersebaran}
                  </h2>
                </div>

                <div className="w-12 h-12 lg:w-16 lg:h-16 rounded-2xl bg-purple-100 flex items-center justify-center">
                  <MapPinIcon className="w-6 h-6 lg:w-8 lg:h-8 text-purple-600" />
                </div>
              </div>
            </div>

            {/* TOTAL PENGGUNA */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-smp-4 lg:p-6 hover:shadow-lg transition-all">
              <div className="flex justify-between items-center">

                <div>
                  <p className="text-sm text-gray-500 font-medium">
                    Total Pengguna
                  </p>

                  <h2 className="text-4xl font-bold text-orange-600 mt-3">
                    {loading ? "..." : totalPengguna}
                  </h2>
                </div>

                <div className="w-12 h-12 lg:w-16 lg:h-16 rounded-2xl bg-orange-100 flex items-center justify-center">
                  <UserGroupIcon className="w-6 h-6 lg:w-8 lg:h-8 text-orange-600" />
                </div>
              </div>
            </div>

          </div>

          {/* RINGKASAN */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-4 sm:p-6 lg:p-8">

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800">
                Statistik Sistem
              </h2>

              <p className="text-gray-500 mt-1">
                Ringkasan data aplikasi saat ini
              </p>
            </div>

            <div className="space-y-8">

              {/* TOTAL USER */}
              <div>
                <div className="flex justify-between mb-2">
                  <p className="font-medium text-gray-700">
                    Total Pengguna
                  </p>

                  <p className="font-semibold text-blue-600">
                    {totalPengguna}
                  </p>
                </div>

                <div className="w-full h-5 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-5 bg-blue-500 rounded-full transition-all duration-700"
                    style={{
                      width: `${Math.min(
                        (totalPengguna / 100) * 100,
                        100
                      )}%`,
                    }}
                  />
                </div>
              </div>

              {/* PELANGGAN */}
              <div>
                <div className="flex justify-between mb-2">
                  <p className="font-medium text-gray-700">
                    Pelanggan
                  </p>

                  <p className="font-semibold text-green-600">
                    {totalPelanggan}
                  </p>
                </div>

                <div className="w-full h-5 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-5 bg-green-500 rounded-full transition-all duration-700"
                    style={{
                      width: `${Math.min(
                        (totalPelanggan / 100) * 100,
                        100
                      )}%`,
                    }}
                  />
                </div>
              </div>

              {/* PEMILIK */}
              <div>
                <div className="flex justify-between mb-2">
                  <p className="font-medium text-gray-700">
                    Pemilik Warung
                  </p>

                  <p className="font-semibold text-purple-600">
                    {totalPemilik}
                  </p>
                </div>

                <div className="w-full h-5 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-5 bg-purple-500 rounded-full transition-all duration-700"
                    style={{
                      width: `${Math.min(
                        (totalPemilik / 100) * 100,
                        100
                      )}%`,
                    }}
                  />
                </div>
              </div>

            </div>
          </div>
        </main>

        
      </div>
    </div>
  );
}