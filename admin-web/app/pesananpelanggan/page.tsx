"use client";

import React, { useEffect, useState } from "react";
import api from "@/api/page";

import Header from "@/components/header";
import Sidebar from "@/components/sidebar";

import {
  UsersIcon,
  ClipboardDocumentListIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  CalendarDaysIcon,
} from "@heroicons/react/24/outline";

interface Pelanggan {
  id: number;
  nama: string;
  email: string;
  no_hp: string;
}

interface OrderItem {
  id: number;
  jenis_bbm: string;
  qty: number;
  harga: number;
}

interface Warung {
  id: number;
  nama_warung: string;
}

interface Pesanan {
  id: number;
  status: string;
  total_harga: number;
  created_at: string;
  warung: Warung;
  items: OrderItem[];
}

const formatStatus = (status: string) => {
  switch (status?.toLowerCase()) {
    case "expired":
      return "Kadaluarsa";
    case "selesai":
      return "Selesai";
    case "ditolak":
      return "Ditolak";
    case "pending":
      return "Pending";
    default:
      return status;
  }
};

const statusClass = (status: string) => {
  switch (status?.toLowerCase()) {
    case "selesai":
      return "bg-green-100 text-green-700";
    case "ditolak":
      return "bg-red-100 text-red-700";
    case "expired":
      return "bg-yellow-100 text-yellow-700";
    case "pending":
      return "bg-blue-100 text-blue-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
};



export default function DataPesananPelangganPage() {
  const [data, setData] = useState<Pelanggan[]>([]);
  const [loading, setLoading] = useState(true);
const [sidebarOpen, setSidebarOpen] = useState(false);
  const [openDetail, setOpenDetail] = useState<number | null>(null);

  const [pesananData, setPesananData] = useState<{
    [key: number]: Pesanan[];
  }>({});

  useEffect(() => {
    fetchPelanggan();
  }, []);

  const fetchPelanggan = async () => {
    try {
      const res = await api.get("/admin/pelanggan");
      setData(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  

  const handleDetailPesanan = async (id: number) => {
    if (openDetail === id) {
      setOpenDetail(null);
      return;
    }

    try {
      const token = localStorage.getItem("admin_token");

      const res = await api.get(`/admin/pelanggan/${id}/pesanan`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setPesananData((prev) => ({
        ...prev,
        [id]: res.data,
      }));

      setOpenDetail(id);
    } catch (err) {
      console.log(err);
    }
  };

  // 🔥 FORMAT STATUS INDONESIA
  const formatStatus = (status: string) => {
    switch (status?.toLowerCase()) {
      case "expired":
        return "Kadaluarsa";
      case "selesai":
        return "Selesai";
      case "ditolak":
        return "Ditolak";
      case "pending":
        return "Pending";
      default:
        return status;
    }
  };

  const [currentPage, setCurrentPage] = useState(1);

const dataPerPage = 5;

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
         <div className="mb-6">
           <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
              Data Pesanan Pelanggan
            </h1>
            <p className="text-gray-500 mt-1">
              Riwayat pesanan seluruh pelanggan
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-4 sm:px-6 py-4 sm:py-5 border-b bg-gray-50">
              <h2 className="text-lg font-semibold text-gray-800">
                Daftar Pelanggan
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Total {data.length} pelanggan
              </p>
            </div>

            {loading ? (
              <div className="p-10 text-center text-gray-500">
                Loading...
              </div>
            ) : (
             <>
           
              <div className="block lg:hidden px-4 py-3 bg-blue-50 border-b text-sm text-blue-600">
  ← Geser tabel ke samping untuk melihat data lengkap →
</div>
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
                   {currentData.map((item) => {
                    
                      const pesanan = pesananData[item.id] || [];

                      const selesai = pesanan.filter(
                        (p) => p.status === "selesai"
                      ).length;

                      const ditolak = pesanan.filter(
                        (p) => p.status === "ditolak"
                      ).length;

                      const expired = pesanan.filter(
                        (p) => p.status === "expired"
                      ).length;

                      return (
                        <React.Fragment key={item.id}>
                          <tr className="border-t hover:bg-gray-50 transition">
                            <td className="px-4 sm:px-6 py-4 sm:py-5">
                              <div className="flex items-center gap-3">
                                <div className="w-11 h-11 rounded-full bg-blue-100 flex items-center justify-center">
                                  <UsersIcon className="w-6 h-6 text-blue-600" />
                                </div>

                                <div>
                                  <p className="font-semibold">
                                    {item.nama}
                                  </p>
                                  <p className="text-sm text-gray-500">
                                    Pelanggan
                                  </p>
                                </div>
                              </div>
                            </td>
<td className="px-4 sm:px-6 py-5 max-w-[180px]">
  <div className="truncate">
    {item.email}
  </div>
</td>
                           <td className="px-4 sm:px-6 py-5 whitespace-nowrap">
  {item.no_hp}
</td>

                            <td className="px-4 sm:px-6 py-4 sm:py-5text-center">
                              <button
                                onClick={() =>
                                  handleDetailPesanan(item.id)
                                }
                                className="
bg-blue-600
hover:bg-blue-700
text-white
px-3 sm:px-5
py-2.5
rounded-xl
flex
items-center
justify-center
gap-2
mx-auto
text-sm
"
                              >
                               <ClipboardDocumentListIcon className="w-5 h-5" />

<span className="hidden md:inline">
  Detail Pesanan
</span>

<span className="md:hidden">
  Detail
</span>

{openDetail === item.id ? (
  <ChevronUpIcon className="w-4 h-4" />
) : (
  <ChevronDownIcon className="w-4 h-4" />
)}
                              </button>
                            </td>
                          </tr>

                          {openDetail === item.id && (
                            <tr>
                              <td
  colSpan={4}
  className="bg-gray-50 px-3 sm:px-6 py-4 sm:py-6"
>
                                {/* CARD STATUS */}
                               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                                  <div className="bg-green-100 p-4 sm:p-5 rounded-2xl">
                                    <p className="text-sm text-green-700">
                                      Pesanan Selesai
                                    </p>
                                   <h3 className="text-2xl sm:text-3xl font-bold">
                                      {selesai}
                                    </h3>
                                  </div>

                                  <div className="bg-red-100 p-5 rounded-2xl">
                                    <p className="text-sm text-red-700">
                                      Pesanan Ditolak
                                    </p>
                                    <h3 className="text-3xl font-bold text-red-800 mt-2">
                                      {ditolak}
                                    </h3>
                                  </div>

                                  <div className="bg-yellow-100 p-5 rounded-2xl">
                                    <p className="text-sm text-yellow-700">
                                      Pesanan Kadaluarsa
                                    </p>
                                    <h3 className="text-3xl font-bold text-yellow-800 mt-2">
                                      {expired}
                                    </h3>
                                  </div>
                                </div>

                                {/* TABLE */}
                              <div className="bg-white border rounded-2xl overflow-hidden overflow-x-auto">
                                 <table className="min-w-[700px] w-full">
                                    <thead className="bg-gray-50">
                                      <tr>
                                        <th className="px-5 py-4 text-left">
                                          Tanggal
                                        </th>
                                        <th className="px-5 py-4 text-left">
                                          Warung
                                        </th>
                                        <th className="px-5 py-4 text-left">
                                          BBM
                                        </th>
                                        <th className="px-5 py-4 text-left">
                                          Status
                                        </th>
                                        <th className="px-5 py-4 text-left">
                                          Total
                                        </th>
                                      </tr>
                                    </thead>

                                    <tbody>
                                      {pesanan.length > 0 ? (
                                        pesanan.map((order) => (
                                          <tr
                                            key={order.id}
                                            className="border-t"
                                          >
                                            <td className="px-5 py-4">
                                              {new Date(
                                                order.created_at
                                              ).toLocaleDateString("id-ID")}
                                            </td>

                                            <td className="px-5 py-4">
                                              {order.warung?.nama_warung}
                                            </td>

                                            <td className="px-5 py-4">
                                              {order.items.map((i) => (
                                                <div key={i.id}>
                                                  {i.jenis_bbm} • {i.qty}L
                                                </div>
                                              ))}
                                            </td>

                                           <td className="px-5 py-4">
  <span
    className={`px-3 py-1 rounded-full text-xs font-semibold ${statusClass(
      order.status
    )}`}
  >
    {formatStatus(order.status)}
  </span>
</td>
                                            <td className="px-5 py-4 font-semibold">
                                              Rp{" "}
                                              {order.total_harga.toLocaleString(
                                                "id-ID"
                                              )}
                                            </td>
                                          </tr>
                                        ))
                                      ) : (
                                        <tr>
                                          <td
                                            colSpan={5}
                                            className="text-center py-10 text-gray-500"
                                          >
                                            Belum ada pesanan
                                          </td>
                                        </tr>
                                      )}
                                    </tbody>
                                  </table>
                                </div>
                              </td>
                            </tr>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </tbody>
                </table>
                {totalPages > 1 && (
  <div className="border-t bg-gray-50 px-4 py-5">

    <div className="flex items-center justify-center">

      <div className="flex items-center gap-2 overflow-x-auto max-w-full">

        <button
          onClick={() =>
            currentPage > 1 &&
            setCurrentPage(currentPage - 1)
          }
          disabled={currentPage === 1}
          className={`min-w-[80px] h-10 rounded-xl ${
            currentPage === 1
              ? "bg-gray-200 text-gray-400"
              : "bg-white border hover:bg-gray-100"
          }`}
        >
          Prev
        </button>

        {Array.from(
          { length: totalPages },
          (_, index) => (
            <button
              key={index}
              onClick={() =>
                setCurrentPage(index + 1)
              }
              className={`w-10 h-10 rounded-xl ${
                currentPage === index + 1
                  ? "bg-blue-600 text-white"
                  : "bg-white border"
              }`}
            >
              {index + 1}
            </button>
          )
        )}

        <button
          onClick={() =>
            currentPage < totalPages &&
            setCurrentPage(currentPage + 1)
          }
          disabled={currentPage === totalPages}
          className={`min-w-[80px] h-10 rounded-xl ${
            currentPage === totalPages
              ? "bg-gray-200 text-gray-400"
              : "bg-white border hover:bg-gray-100"
          }`}
        >
          Next
        </button>

      </div>

    </div>

  </div>
)}
              </div>
                </>   
          
            )}
          </div>
        </main>
      </div>
    </div>
  );
}