"use client";

import React, { useEffect, useState } from "react";
import api from "@/api/page";

import Header from "@/components/header";
import Sidebar from "@/components/sidebar";

import {
  UsersIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  BanknotesIcon,
  CalendarDaysIcon,
} from "@heroicons/react/24/outline";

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

interface User {
  id: number;
  nama: string;
  email: string;
  no_hp: string;
}

interface Order {
  id: number;
  status: string;
  total_harga: number;
  created_at: string;
  warung: Warung;
  user: User;
  items: OrderItem[];
}

export default function DataPesananPemilikWarung() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
const [sidebarOpen, setSidebarOpen] = useState(false);
  const [openDetail, setOpenDetail] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

const dataPerPage = 5;

const totalPages = Math.ceil(data.length / dataPerPage);

const startIndex = (currentPage - 1) * dataPerPage;

const currentData = data.slice(
  startIndex,
  startIndex + dataPerPage
);

  const [pesananData, setPesananData] = useState<{ [key: number]: Order[] }>({});
  const [pendapatan, setPendapatan] = useState<{ [key: number]: number }>({});
  const [totalPesanan, setTotalPesanan] = useState<{ [key: number]: number }>({});

  useEffect(() => {
    fetchOwner();
  }, []);

  const fetchOwner = async () => {
    try {
      const token = localStorage.getItem("admin_token");

      const res = await api.get("/admin/pemilik", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setData(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDetail = async (id: number) => {
    if (openDetail === id) {
      setOpenDetail(null);
      return;
    }

    try {
      const token = localStorage.getItem("admin_token");

      const res = await api.get(`/admin/pemilik/${id}/pesanan`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const orders: Order[] = res.data.orders || [];

      setPesananData((prev) => ({
        ...prev,
        [id]: orders,
      }));

      setPendapatan((prev) => ({
        ...prev,
        [id]: res.data.total_pendapatan || 0,
      }));

      setTotalPesanan((prev) => ({
        ...prev,
        [id]: res.data.total_pesanan || 0,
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
      case "pending":
        return "Pending";
      default:
        return status;
    }
  };

  // 🔥 WARNA STATUS
  const statusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case "selesai":
        return "bg-green-100 text-green-700";
      case "pending":
        return "bg-yellow-100 text-yellow-700";
      case "expired":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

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
    Data Pesanan Pemilik Warung
  </h1>

  <p className="text-gray-500 mt-1">
    Riwayat pesanan seluruh pemilik warung
  </p>
</div>
<div className="block lg:hidden px-4 py-3 bg-blue-50 border-b text-sm text-blue-600 text-center">
  ← Geser tabel ke samping untuk melihat data lengkap →
</div>

          <div className="bg-white rounded-2xl shadow overflow-hidden">
<div className="overflow-x-auto">
  <table className="min-w-[850px] w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-4 text-left">Nama</th>
                  <th className="p-4 text-left">Email</th>
                  <th className="p-4 text-left">No HP</th>
                  <th className="p-4 text-center">Aksi</th>
                </tr>
              </thead>

              
              <tbody>
  {loading ? (
    <tr>
      <td
        colSpan={4}
        className="p-10 text-center text-gray-500"
      >
        Loading data pemilik...
      </td>
    </tr>
  ) : (
                 currentData.map((owner) => {
                    const orders = pesananData[owner.id] || [];

                    return (
                      <React.Fragment key={owner.id}>
                        <tr className="border-t">
                       <td className="p-4">
  <div className="flex items-center gap-2">
    <UsersIcon className="w-5 h-5 text-blue-600 flex-shrink-0" />
    <span>{owner.nama}</span>
  </div>
</td>

                         <td className="px-4 sm:px-6 py-4 max-w-[220px]">
  <div className="truncate">
    {owner.email}
  </div>
</td>
                          <td className="p-4">{owner.no_hp}</td>

                          <td className="p-4 text-center">
                            <button
                              onClick={() => handleDetail(owner.id)}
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
                            <span className="hidden md:inline">
  Detail Pesanan
</span>

<span className="md:hidden">
  Detail
</span>
                            </button>
                          </td>
                        </tr>

                        {openDetail === owner.id && (
                          <tr>
                            <td colSpan={4} className="bg-gray-50 p-6">
                              {/* SUMMARY */}
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                                <div className="bg-green-100 p-4 rounded-xl">
                                  <div className="flex items-center gap-2">
                                    <BanknotesIcon className="w-5 h-5 text-green-700" />
                                    <p>Total Pendapatan</p>
                                  </div>

                                  <h2 className="text-xl font-bold text-green-800 mt-2">
                                    Rp{" "}
                                    {(pendapatan[owner.id] || 0).toLocaleString(
                                      "id-ID"
                                    )}
                                  </h2>
                                </div>

                                <div className="bg-blue-100 p-4 rounded-xl">
                                  <p>Total Pesanan Selesai</p>
                                  <h2 className="text-xl font-bold text-blue-800 mt-2">
                                    {totalPesanan[owner.id] || 0}
                                  </h2>
                                </div>
                              </div>

                              {/* TABLE PESANAN */}
                             <div className="bg-white border rounded-2xl overflow-hidden overflow-x-auto">
                                <div className="px-5 py-3 bg-gray-100 border-b">
                                  <h3 className="font-semibold">
                                    Riwayat Pesanan
                                  </h3>
                                </div>

                                <table className="min-w-[700px] w-full text-sm">
                                  <thead className="bg-gray-50">
                                    <tr>
                                      <th className="p-3 text-left">Tanggal</th>
                                      <th className="p-3 text-left">Customer</th>
                                      <th className="p-3 text-left">Status</th>
                                      <th className="p-3 text-left">Total</th>
                                    </tr>
                                  </thead>

                                  <tbody>
                                    {orders.length > 0 ? (
                                      orders.map((o) => (
                                        <tr key={o.id} className="border-t">
                                         <td className="p-3">
  <div className="flex items-center gap-2">
    <CalendarDaysIcon className="w-4 h-4 text-gray-400 flex-shrink-0" />
    {new Date(o.created_at).toLocaleDateString("id-ID")}
  </div>
</td>

                                        <td className="p-3">
  <div>
    <p className="font-medium">
      {o.user?.nama}
    </p>

    <p className="text-xs text-gray-500">
      {o.user?.email}
    </p>
  </div>
</td>

                                          <td className="p-3">
                                            <span
                                              className={`px-2 py-1 rounded-full text-xs ${statusColor(
                                                o.status
                                              )}`}
                                            >
                                              {formatStatus(o.status)}
                                            </span>
                                          </td>

                                          <td className="p-3 font-semibold">
                                            Rp{" "}
                                            {o.total_harga.toLocaleString(
                                              "id-ID"
                                            )}
                                          </td>
                                        </tr>
                                      ))
                                    ) : (
                                      <tr>
                                        <td
                                          colSpan={4}
                                          className="text-center p-6 text-gray-500"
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
                  })
                )}
              </tbody>
         </table>
</div>
{totalPages > 1 && (
  <div className="border-t bg-gray-50 px-2 sm:px-4 py-4">

    <div className="flex justify-center">

      <div className="flex flex-wrap justify-center items-center gap-1.5 max-w-full">

        {/* PREV */}
        <button
          onClick={() =>
            currentPage > 1 &&
            setCurrentPage(currentPage - 1)
          }
          disabled={currentPage === 1}
          className={`px-2 sm:px-4 h-8 sm:h-10 text-xs sm:text-sm rounded-lg font-medium transition ${
            currentPage === 1
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-white border hover:bg-gray-100 text-gray-700"
          }`}
        >
          Prev
        </button>

        {/* PAGE */}
        {Array.from(
          { length: totalPages },
          (_, index) => (
            <button
              key={index}
              onClick={() =>
                setCurrentPage(index + 1)
              }
              className={`w-8 h-8 sm:w-10 sm:h-10 text-xs sm:text-sm rounded-lg font-semibold transition ${
                currentPage === index + 1
                  ? "bg-blue-600 text-white shadow-md"
                  : "bg-white border text-gray-700 hover:bg-gray-100"
              }`}
            >
              {index + 1}
            </button>
          )
        )}

        {/* NEXT */}
        <button
          onClick={() =>
            currentPage < totalPages &&
            setCurrentPage(currentPage + 1)
          }
          disabled={currentPage === totalPages}
          className={`px-2 sm:px-4 h-8 sm:h-10 text-xs sm:text-sm rounded-lg font-medium transition ${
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