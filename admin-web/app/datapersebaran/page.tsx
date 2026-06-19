"use client";
import {
  MapPinIcon,
  PlusIcon,
  PencilSquareIcon,
  TrashIcon,
  BuildingStorefrontIcon,
} from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";
import api from "@/api/page";
import Header from "@/components/header";
import Sidebar from "@/components/sidebar";

interface Warung {
  id: number;
  nama_warung: string;
  alamat_warung: string;
  lat: string;
  long: string;
}

export default function DataPersebaranPage() {
  const [data, setData] = useState<Warung[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

// PAGINATION
const [currentPage, setCurrentPage] = useState(1);
const dataPerPage = 5;

const totalPages = Math.ceil(data.length / dataPerPage);

const startIndex = (currentPage - 1) * dataPerPage;

const currentData = data.slice(
  startIndex,
  startIndex + dataPerPage
);

  const [form, setForm] = useState({
    nama_warung: "",
    alamat_warung: "",
    lat: "",
    long: "",
  });

  // ✅ TOAST STATE
  const [toast, setToast] = useState<{
  message: string;
  type: "success" | "error";
} | null>(null);

  // ✅ FUNCTION TOAST
 const showToast = (message: string, type: "success" | "error") => {
  setToast({ message, type });

  setTimeout(() => {
    setToast(null);
  }, 3000);
};

  const fetchData = async () => {
    const res = await api.get("/admin/persebaran");
    setData(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      showToast("Browser tidak mendukung GPS", "error");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setForm((prev) => ({
          ...prev,
          lat: position.coords.latitude.toString(),
          long: position.coords.longitude.toString(),
        }));
      },
      () => {
        showToast("Gagal mengambil lokasi", "error");
      }
    );
  };

  const handleSubmit = async () => {
    try {
      if (!form.nama_warung || !form.lat || !form.long) {
        showToast("Nama, latitude, dan longitude wajib diisi!", "error");
        return;
      }

      if (editId) {
        await api.put(`/admin/persebaran/${editId}`, form);
        showToast("Warung berhasil diupdate", "success");
      } else {
        await api.post("/admin/persebaran", form);
        showToast("Warung berhasil ditambahkan", "success");
      }

      fetchData();
      setShowModal(false);
      setEditId(null);
      setForm({
        nama_warung: "",
        alamat_warung: "",
        lat: "",
        long: "",
      });
    } catch (error) {
      showToast("Gagal menyimpan data", "error");
    }
  };

  const handleEdit = (item: Warung) => {
    setEditId(item.id);
    setForm({
      nama_warung: item.nama_warung,
      alamat_warung: item.alamat_warung || "",
      lat: item.lat,
      long: item.long,
    });
    setShowModal(true);
  };

  const handleDelete = async (id: number) => {
    if (confirm("Yakin ingin menghapus?")) {
      try {
        await api.delete(`/admin/persebaran/${id}`);
        fetchData();
        showToast("Warung berhasil dihapus", "success");
      } catch (error) {
        showToast("Gagal menghapus warung", "error");
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
  onMenuClick={() => setSidebarOpen(true)}
/>

      <div>
  <Sidebar
  isOpen={sidebarOpen}
  onClose={() => setSidebarOpen(false)}
/>

  <main className="
flex-1
lg:ml-72
pt-28
lg:pt-24
px-4
sm:px-6
lg:px-8
pb-8
min-h-screen
bg-gray-50
">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
  <div>
    <h1 className="text-3xl font-bold text-gray-800">
      Persebaran Warung
    </h1>

    <p className="text-gray-500 mt-1">
      Kelola lokasi dan koordinat seluruh warung yang terdaftar
    </p>
  </div>

  <button
    onClick={() => {
      setEditId(null);
      setForm({
        nama_warung: "",
        alamat_warung: "",
        lat: "",
        long: "",
      });
      setShowModal(true);
    }}
   className="
w-full
sm:w-auto
inline-flex
justify-center
items-center
gap-2
bg-blue-600
hover:bg-blue-700
text-white
px-5
py-3
rounded-xl
shadow-lg
shadow-blue-200
transition-all
"
  >
    <PlusIcon className="w-5 h-5" />
    Tambah Warung
  </button>
</div>

<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

  <div className="bg-white rounded-2xl border shadow-sm p-6">
    <div className="flex justify-between items-center">
      <div>
        <p className="text-sm text-gray-500">
          Total Warung
        </p>

        <h2 className="text-3xl font-bold text-gray-800 mt-2">
          {data.length}
        </h2>
      </div>
    

      <div className="bg-blue-100 p-4 rounded-2xl">
        <BuildingStorefrontIcon className="w-8 h-8 text-blue-600" />
      </div>
    </div>
  </div>

  <div className="bg-white rounded-2xl border shadow-sm p-6">
    <div className="flex justify-between items-center">
      <div>
        <p className="text-sm text-gray-500">
          Titik Lokasi
        </p>

        <h2 className="text-3xl font-bold text-green-600 mt-2">
          {data.filter(item => item.lat && item.long).length}
        </h2>
      </div>

      <div className="bg-green-100 p-4 rounded-2xl">
        <MapPinIcon className="w-8 h-8 text-green-600" />
      </div>
    </div>
  </div>

  

</div>

<div className="bg-white rounded-3xl border shadow-sm overflow-hidden">

  <div className="overflow-x-auto">
      <div className="block lg:hidden px-4 py-3 bg-blue-50 border-b text-sm text-blue-600 text-center rounded-xl mb-4">
  ← Geser tabel ke samping untuk melihat data lengkap →
</div>

    <table className="min-w-[1000px] w-full text-left">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-4">No</th>
                  <th className="p-4">Nama Warung</th>
                  <th className="p-4">Alamat</th>
                  <th className="p-4">Latitude</th>
                  <th className="p-4">Longitude</th>
                  <th className="p-4 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody>
      {currentData.map((item, index) => (
             <tr
  key={item.id}
  className="border-b hover:bg-gray-50 transition-all"
>
  <td className="p-4">
    {startIndex + index + 1}
  </td>

  <td className="p-4">
    <div className="flex items-center gap-3">

      <div className="bg-blue-100 p-2 rounded-lg">
        <BuildingStorefrontIcon className="w-5 h-5 text-blue-600" />
      </div>

      <span className="font-medium text-gray-800">
        {item.nama_warung}
      </span>

    </div>
  </td>

  <td className="p-4 text-gray-600">
    {item.alamat_warung || "-"}
  </td>

  <td className="p-4 font-mono text-sm text-blue-600">
    {item.lat}
  </td>

  <td className="p-4 font-mono text-sm text-green-600">
    {item.long}
  </td>

  <td className="p-4">
    <div className="flex flex-col sm:flex-row justify-center gap-2">

      <button
        onClick={() => handleEdit(item)}
        className="flex items-center gap-1 bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-2 rounded-lg transition"
      >
        <PencilSquareIcon className="w-4 h-4" />
        Edit
      </button>

      <button
        onClick={() => handleDelete(item.id)}
        className="flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg transition"
      >
        <TrashIcon className="w-4 h-4" />
        Hapus
      </button>

    </div>
  </td>
</tr>
                ))}
              </tbody>
               </table>

  </div>

</div>
{totalPages > 1 && (
  <div className="mt-6">

    <div className="flex justify-center">

      <div className="flex flex-wrap justify-center gap-1 sm:gap-2">

        {/* PREV */}
        <button
          onClick={() =>
            currentPage > 1 &&
            setCurrentPage(currentPage - 1)
          }
          disabled={currentPage === 1}
          className={`px-2 sm:px-4 h-9 sm:h-10 rounded-xl text-xs sm:text-sm font-medium ${
            currentPage === 1
              ? "bg-gray-200 text-gray-400"
              : "bg-white border hover:bg-gray-100"
          }`}
        >
          Prev
        </button>

        {/* PAGE */}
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
                onClick={() =>
                  setCurrentPage(pageNumber)
                }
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
          className={`px-2 sm:px-4 h-9 sm:h-10 rounded-xl text-xs sm:text-sm font-medium ${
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

          {/* MODAL */}
          {showModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-md p-4">
    <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl">

      {/* CLOSE BUTTON */}
      <button
        onClick={() => setShowModal(false)}
        className="absolute top-5 right-5 z-10 flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-gray-600 transition hover:bg-gray-200"
      >
        ✕
      </button>

      {/* HEADER */}
      <div className="border-b bg-white px-8 py-6">
        <div className="flex items-center gap-4">

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100">
            <BuildingStorefrontIcon className="h-7 w-7 text-blue-600" />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {editId ? "Edit Warung" : "Tambah Warung"}
            </h2>

            <p className="text-sm text-gray-500">
              Kelola data lokasi dan koordinat warung
            </p>
          </div>

        </div>
      </div>

      {/* BODY */}
      <div className="p-8 space-y-6">

        {/* NAMA WARUNG */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Nama Warung
          </label>

          <input
            type="text"
            value={form.nama_warung}
            onChange={(e) =>
              setForm({
                ...form,
                nama_warung: e.target.value,
              })
            }
            placeholder="Masukkan nama warung"
            className="w-full rounded-2xl border border-gray-300 px-4 py-3 outline-none transition-all focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          />
        </div>

        {/* ALAMAT */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Alamat Warung
          </label>

          <textarea
            rows={4}
            value={form.alamat_warung}
            onChange={(e) =>
              setForm({
                ...form,
                alamat_warung: e.target.value,
              })
            }
            placeholder="Masukkan alamat lengkap warung"
            className="w-full rounded-2xl border border-gray-300 px-4 py-3 outline-none transition-all focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          />
        </div>

        {/* CARD AMBIL KOORDINAT */}
        <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5">

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

            <div className="flex items-start gap-4">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100">
                <MapPinIcon className="h-6 w-6 text-blue-600" />
              </div>

              <div>
                <h3 className="font-semibold text-gray-900">
                  Ambil Koordinat Lokasi
                </h3>

                <p className="text-sm text-gray-500">
                  Gunakan lokasi perangkat untuk mendapatkan latitude dan
                  longitude secara otomatis.
                </p>
              </div>

            </div>

            <button
              type="button"
              onClick={getCurrentLocation}
              className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              Ambil Lokasi
            </button>

          </div>

        </div>

        {/* LATITUDE LONGITUDE */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Latitude
            </label>

            <input
              type="text"
              value={form.lat}
              readOnly
              placeholder="Belum ada koordinat"
              className="w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 font-mono text-gray-700"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Longitude
            </label>

            <input
              type="text"
              value={form.long}
              readOnly
              placeholder="Belum ada koordinat"
              className="w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 font-mono text-gray-700"
            />
          </div>

        </div>

      </div>

      {/* FOOTER */}
      <div className="flex justify-end gap-3 border-t bg-gray-50 px-8 py-5">

        <button
          onClick={() => setShowModal(false)}
          className="rounded-xl border border-gray-300 bg-white px-6 py-3 font-medium text-gray-700 transition hover:bg-gray-100"
        >
          Batal
        </button>

        <button
          onClick={handleSubmit}
          className="rounded-xl bg-blue-600 px-6 py-3 font-medium text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700"
        >
          {editId ? "Update Data" : "Simpan Data"}
        </button>

      </div>

    </div>
  </div>
)}
          

          {toast && (
  <div className="fixed top-5 right-5 z-50">
    <div className="relative w-[320px] bg-white border rounded-lg shadow-lg overflow-hidden">

      {/* CONTENT */}
      <div className="flex items-start gap-3 p-4">

        {/* ICON */}
        <div
          className={`w-6 h-6 flex items-center justify-center rounded-full text-white
          ${toast.type === "success" ? "bg-green-500" : "bg-red-500"}`}
        >
          {toast.type === "success" ? "✔" : "✖"}
        </div>

        {/* TEXT */}
        <div className="flex-1">
          <p className="font-semibold">
            {toast.type === "success" ? "Success" : "Error"}
          </p>
          <p className="text-sm text-gray-600">{toast.message}</p>
        </div>

        {/* CLOSE BUTTON */}
        <button
          onClick={() => setToast(null)}
          className="text-gray-400 hover:text-gray-600"
        >
          ✕
        </button>
      </div>

      {/* PROGRESS BAR */}
      <div
        className={`h-1 animate-progress
        ${toast.type === "success" ? "bg-green-500" : "bg-red-500"}`}
      ></div>
    </div>
  </div>
)}
        </main>
    </div>
    </div>
  );
}