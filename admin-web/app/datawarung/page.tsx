"use client";

import React, { useEffect, useState } from "react";
import api from "@/api/page";

import Header from "@/components/header";
import Sidebar from "@/components/sidebar";

import {
  UsersIcon,
  BuildingStorefrontIcon,
  ChevronDownIcon,
  ChevronUpIcon,
} from "@heroicons/react/24/outline";

interface WarungDetail {
  id: number;
  nama_warung: string;
  alamat: string;
  stok_pertalite: number;
  stok_pertamax: number;
  harga_pertalite: number;
  harga_pertamax: number;
  latitude: string;
  longitude: string;
  foto: string | null;
}

interface DataWarung {
  id: number;
  nama: string;
  email: string;
  no_hp: string;
  warung: WarungDetail;
}

export default function DataWarungPage() {
  const [data, setData] = useState<DataWarung[]>([]);
  const [loading, setLoading] = useState(true);
  const [openDetail, setOpenDetail] = useState<number | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

// PAGINATION
const [currentPage, setCurrentPage] = useState(1);

const dataPerPage = 5;

  useEffect(() => {
    fetchDataWarung();
  }, []);

  const fetchDataWarung = async () => {
    try {
      const token = localStorage.getItem("admin_token");

      const res = await api.get("/admin/data-warung", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log(res.data);

      setData(res.data);
    } catch (err) {
      console.log("Gagal mengambil data warung", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDetailWarung = (id: number) => {
    if (openDetail === id) {
      setOpenDetail(null);
    } else {
      setOpenDetail(id);
    }
  };

  const totalPages = Math.ceil(data.length / dataPerPage);

const startIndex = (currentPage - 1) * dataPerPage;

const currentData = data.slice(
  startIndex,
  startIndex + dataPerPage
);

  return (
    <div className="min-h-screen bg-gray-100">
      <Header
  onMenuClick={() => setSidebarOpen(true)}
/>

      <div className="flex">
        <Sidebar
  isOpen={sidebarOpen}
  onClose={() => setSidebarOpen(false)}
/>

     <main className="flex-1 lg:ml-72 pt-28 lg:pt-24 px-4 sm:px-6 lg:px-8 pb-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800">
              Data Warung
            </h1>

            <p className="text-gray-500 mt-1">
              Daftar seluruh warung pemilik
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-6 py-5 border-b bg-gray-50">
              <h2 className="text-lg font-semibold text-gray-800">
                Daftar Warung
              </h2>
              

              <p className="text-sm text-gray-500 mt-1">
                Total {data.length} warung
              </p>
              
            </div>
            <div className="block lg:hidden px-4 py-3 bg-blue-50 border-b text-sm text-blue-600 text-center rounded-xl mb-4">
  ← Geser tabel ke samping untuk melihat data lengkap →
</div>

            {loading ? (
             <table className="min-w-[850px] w-full">
  <tbody>
    <tr>
      <td
        colSpan={4}
        className="p-10 text-center text-gray-500"
      >
        Loading data warung...
      </td>
    </tr>
  </tbody>
</table>

            ) : (
              <div className="overflow-x-auto">
            <table className="min-w-[850px] w-full">
                  <thead className="bg-gray-100 text-gray-700">
                    <tr>
                      <th className="px-6 py-4 text-left">Nama</th>
                      <th className="px-6 py-4 text-left">Email</th>
                      <th className="px-6 py-4 text-left">No HP</th>
                      <th className="px-6 py-4 text-center">Aksi</th>
                    </tr>
                  </thead>

                  <tbody>
                {currentData.map((item) => (
                      <React.Fragment key={item.id}>
                        <tr className="border-t hover:bg-gray-50 transition">
                          <td className="px-6 py-5">
                            <div className="flex items-center gap-3">
                              <div className="w-11 h-11 rounded-full bg-blue-100 flex items-center justify-center">
                                <UsersIcon className="w-6 h-6 text-blue-600" />
                              </div>

                              <div>
                                <p className="font-semibold">
                                  {item.nama}
                                </p>

                                <p className="text-sm text-gray-500">
                                  Pemilik Warung
                                </p>
                              </div>
                            </div>
                          </td>

                          <td className="px-6 py-5 max-w-[220px]">
  <div className="truncate">
    {item.email}
  </div>
</td>

                          <td className="px-6 py-5">
                            {item.no_hp}
                          </td>

                          <td className="px-6 py-5 text-center">
                            <button
                              onClick={() =>
                                handleDetailWarung(item.id)
                              }
                              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl flex items-center gap-2 mx-auto"
                            >
                             <span className="hidden md:inline">
  Detail Warung
</span>

<span className="md:hidden">
  Detail
</span>
                            </button>
                          </td>
                        </tr>

                        {openDetail === item.id && (
                          <tr>
                            <td
                              colSpan={4}
                              className="bg-gray-50 px-6 py-6"
                            >
                              <div className="bg-white rounded-2xl border p-6">

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">

                                  <div>
                                    <p className="text-sm text-gray-500">
                                      Nama Warung
                                    </p>

                                    <p className="font-semibold text-lg">
                                      {item.warung?.nama_warung ||
                                        "-"}
                                    </p>
                                  </div>

                                  <div>
                                    <p className="text-sm text-gray-500">
                                      Alamat
                                    </p>

                                    <p className="font-semibold">
                                      {item.warung?.alamat || "-"}
                                    </p>
                                  </div>

                                  <div className="bg-green-50 rounded-xl p-4">
                                    <p className="text-green-700 text-sm">
                                      Stok Pertalite
                                    </p>

                                    <p className="text-2xl font-bold text-green-800">
                                      {item.warung?.stok_pertalite ?? 0} L
                                    </p>
                                  </div>

                                  <div className="bg-blue-50 rounded-xl p-4">
                                    <p className="text-blue-700 text-sm">
                                      Stok Pertamax
                                    </p>

                                    <p className="text-2xl font-bold text-blue-800">
                                      {item.warung?.stok_pertamax ?? 0} L
                                    </p>
                                  </div>

                                  <div>
                                    <p className="text-sm text-gray-500">
                                      Harga Pertalite
                                    </p>

                                    <p className="font-semibold">
                                      Rp{" "}
                                      {Number(
                                        item.warung?.harga_pertalite ?? 0
                                      ).toLocaleString("id-ID")}
                                    </p>
                                  </div>

                                  <div>
                                    <p className="text-sm text-gray-500">
                                      Harga Pertamax
                                    </p>

                                    <p className="font-semibold">
                                      Rp{" "}
                                      {Number(
                                        item.warung?.harga_pertamax ?? 0
                                      ).toLocaleString("id-ID")}
                                    </p>
                                  </div>

                                  <div>
                                    <p className="text-sm text-gray-500">
                                      Latitude
                                    </p>

                                    <p className="font-semibold">
                                      {item.warung?.latitude || "-"}
                                    </p>
                                  </div>

                                  <div>
                                    <p className="text-sm text-gray-500">
                                      Longitude
                                    </p>

                                    <p className="font-semibold">
                                      {item.warung?.longitude || "-"}
                                    </p>
                                  </div>
                                </div>

                                {item.warung?.foto && (
                                  <div className="mt-6">
                                    <p className="text-sm text-gray-500 mb-3">
                                      Foto Warung
                                    </p>

                                   <img
  src={`http://10.80.2.126:8000${item.warung.foto}`}
  alt="Warung"
  className="
w-full
max-w-full
sm:max-w-lg
h-52
sm:h-64
object-cover
rounded-xl
border
"
/>
                                  </div>
                                )}
                              </div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    ))}

                  {currentData.length === 0 && (
  <tr>
    <td
      colSpan={4}
      className="text-center py-10 text-gray-500"
    >
      Belum ada data warung
    </td>
  </tr>
)}
                  </tbody>
                </table>
              </div>
              
              
            )}
            {totalPages > 1 && (
  <div className="border-t bg-gray-50 px-3 sm:px-4 py-5">

    <div className="flex justify-center">

      <div className="flex flex-wrap justify-center gap-1 sm:gap-2 max-w-full">

        {/* PREV */}
        <button
          onClick={() =>
            currentPage > 1 &&
            setCurrentPage(currentPage - 1)
          }
          disabled={currentPage === 1}
          className={`px-2 sm:px-4 h-9 sm:h-10 rounded-xl text-xs sm:text-sm font-medium transition ${
            currentPage === 1
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-white border hover:bg-gray-100 text-gray-700"
          }`}
        >
          Prev
        </button>

        {/* PAGE NUMBER */}
       {Array.from(
  { length: Math.min(totalPages, 5) },
  (_, index) => {
           const pageNumber =
  currentPage <= 3
    ? index + 1
    : currentPage - 2 + index;

if (pageNumber > totalPages) return null;

return (
  <button
    key={pageNumber}
    onClick={() => setCurrentPage(pageNumber)}
    className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl text-xs sm:text-sm font-semibold ${
      currentPage === pageNumber
        ? "bg-blue-600 text-white"
        : "bg-white border"
    }`}
  >
    {pageNumber}
  </button>
);
}
)}

        {/* NEXT */}
        <button
          onClick={() =>
            currentPage < totalPages &&
            setCurrentPage(currentPage + 1)
          }
          disabled={currentPage === totalPages}
          className={`px-2 sm:px-4 h-9 sm:h-10 rounded-xl text-xs sm:text-sm font-medium transition ${
            currentPage === totalPages
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-white border hover:bg-gray-100 text-gray-700"
          }`}
        >
          Next
        </button>

      </div>

    </div>

  </div>
)}
          </div>
        </main>
      </div>
    </div>
  );
}