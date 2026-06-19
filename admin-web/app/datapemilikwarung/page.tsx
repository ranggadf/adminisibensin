"use client";

import { useState, useEffect } from "react";
import api from "@/api/page";
import Header from "@/components/header";
import Sidebar from "@/components/sidebar";

import {
  UserGroupIcon,
  PencilSquareIcon,
  TrashIcon,
  PlusIcon,
  EnvelopeIcon,
  PhoneIcon,
} from "@heroicons/react/24/outline";

interface Pemilik {
  id: number;
  nama: string;
  email: string;
  no_hp: string;
}

export default function DataPemilikPage() {
  const [data, setData] = useState<Pemilik[]>([]);
  const [loading, setLoading] = useState(true);
const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [editId, setEditId] = useState<number | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const [form, setForm] = useState({
    nama: "",
    email: "",
    password: "",
    no_hp: "",
  });

  const [notif, setNotif] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  // PAGINATION
  const [currentPage, setCurrentPage] = useState(1);

  const dataPerPage = 5;

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (notif) {
      const timer = setTimeout(() => setNotif(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [notif]);

  // DISABLE SCROLL SAAT MODAL
  useEffect(() => {
    if (showModal || showDeleteModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showModal, showDeleteModal]);

  const fetchData = async () => {
    try {
      const res = await api.get("/admin/pemilik");

      setData(res.data);
    } catch (err) {
      console.log(err);

      setNotif({
        message: "Gagal mengambil data",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const openTambah = () => {
    setEditId(null);

    setForm({
      nama: "",
      email: "",
      password: "",
      no_hp: "",
    });

    setShowModal(true);
  };

  const openEdit = (item: Pemilik) => {
    setEditId(item.id);

    setForm({
      nama: item.nama,
      email: item.email,
      password: "",
      no_hp: item.no_hp,
    });

    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditId(null);
  };

  const handleSubmit = async () => {
    try {
      if (editId) {
        await api.put(`/admin/pemilik/${editId}`, form);

        setNotif({
          message: "Data berhasil diupdate",
          type: "success",
        });
      } else {
        await api.post("/admin/pemilik", form);

        setNotif({
          message: "Data berhasil ditambahkan",
          type: "success",
        });
      }

      fetchData();
      closeModal();
    } catch (err) {
      console.log(err);

      setNotif({
        message: "Gagal menyimpan data",
        type: "error",
      });
    }
  };

  const confirmDelete = (id: number) => {
    setDeleteId(id);
    setShowDeleteModal(true);
  };

  const handleDelete = async () => {
    if (!deleteId) return;

    try {
      await api.delete(`/admin/pemilik/${deleteId}`);

      setNotif({
        message: "Data berhasil dihapus",
        type: "success",
      });

      fetchData();
    } catch (err) {
      console.log(err);

      setNotif({
        message: "Gagal menghapus data",
        type: "error",
      });
    } finally {
      setShowDeleteModal(false);
      setDeleteId(null);
    }
  };

  // PAGINATION
  const totalPages = Math.ceil(data.length / dataPerPage);

  const startIndex = (currentPage - 1) * dataPerPage;

  const currentData = data.slice(
    startIndex,
    startIndex + dataPerPage
  );

  return (
    <div className="min-h-screen bg-gray-100">
      {/* HEADER */}
    <Header
  onMenuClick={() => setSidebarOpen(true)}
/>

      {/* SIDEBAR + CONTENT */}
      <div className="flex">
       <Sidebar
  isOpen={sidebarOpen}
  onClose={() => setSidebarOpen(false)}
/>

        {/* CONTENT */}
<main className="flex-1 lg:ml-72 pt-28 lg:pt-24 px-4 sm:px-6 lg:px-8 pb-8">
          {/* TITLE */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                Data Pemilik Warung
              </h1>

              <p className="text-gray-500 mt-1">
                Manajemen data pemilik warung aplikasi
              </p>
            </div>

            <button
              onClick={openTambah}
            className="
w-auto
self-start
flex
items-center
justify-center
gap-2
bg-green-600
hover:bg-green-700
text-white
px-4
sm:px-5
py-2.5
sm:py-3
rounded-xl
shadow-md
transition
text-sm
sm:text-base
"
            >
              <PlusIcon className="w-5 h-5" />

              Tambah Pemilik
            </button>
          </div>

          {/* CARD */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">

            {/* HEADER TABLE */}
            <div className="px-4 sm:px-6 py-4 sm:py-5 border-b bg-gray-50">
              <div>
                <h2 className="text-lg font-semibold text-gray-800">
                  Daftar Pemilik Warung
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Total {data.length} pemilik terdaftar
                </p>
              </div>
            </div>

            {/* TABLE */}
            {loading ? (
              <div className="p-10 text-center text-gray-500">
                Loading...
              </div>
            ) : (
              <>
              <div className="block lg:hidden px-4 py-3 bg-green-50 border-b text-sm text-green-600 text-center">
  ← Geser tabel ke samping untuk melihat data lengkap →
</div>
                <div className="overflow-x-auto">
                <table className="min-w-[700px] lg:min-w-full w-full">
                    <thead className="bg-gray-100 text-gray-700">
                      <tr>
                        <th className="px-6 py-4 text-left text-sm font-semibold">
                          No
                        </th>

                        <th className="px-6 py-4 text-left text-sm font-semibold">
                          Pemilik
                        </th>

                        <th className="px-6 py-4 text-left text-sm font-semibold">
                          Email
                        </th>

                        <th className="px-6 py-4 text-left text-sm font-semibold">
                          No HP
                        </th>

                        <th className="px-6 py-4 text-center text-sm font-semibold">
                          Aksi
                        </th>
                      </tr>
                    </thead>

                    <tbody>
                      {currentData.map((item, index) => (
                        <tr
                          key={item.id}
                          className="border-t hover:bg-gray-50 transition"
                        >
                          <td className="px-6 py-5 text-gray-700">
                            {startIndex + index + 1}
                          </td>

                          {/* NAMA */}
                          <td className="px-6 py-5">
                            <div className="flex items-center gap-3">
                              <div className="w-11 h-11 rounded-full bg-green-100 flex items-center justify-center">
                                <UserGroupIcon className="w-6 h-6 text-green-600" />
                              </div>

                              <div>
                                <p className="font-semibold text-gray-800">
                                  {item.nama}
                                </p>

                                <p className="text-sm text-gray-500">
                                  Pemilik Warung
                                </p>
                              </div>
                            </div>
                          </td>

                          {/* EMAIL */}
                         <td className="px-6 py-5 max-w-[220px]">
  <div className="flex items-center gap-2 text-gray-700">
    <EnvelopeIcon className="w-5 h-5 text-gray-400 flex-shrink-0" />

    <span className="truncate">
      {item.email}
    </span>
  </div>
</td>

                          {/* NO HP */}
                        <td className="px-6 py-5 whitespace-nowrap">
                            <div className="flex items-center gap-2 text-gray-700">
                              <PhoneIcon className="w-5 h-5 text-gray-400" />

                              {item.no_hp}
                            </div>
                          </td>

                          {/* AKSI */}
                          <td className="px-6 py-5">
                           <div className="flex flex-col sm:flex-row items-center justify-center gap-2">

                              <button
                                onClick={() => openEdit(item)}
                                className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg transition"
                              >
                                <PencilSquareIcon className="w-4 h-4" />

                                Edit
                              </button>

                              <button
                                onClick={() => confirmDelete(item.id)}
                                className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
                              >
                                <TrashIcon className="w-4 h-4" />

                                Hapus
                              </button>

                            </div>
                          </td>
                        </tr>
                      ))}

                      {data.length === 0 && (
                        <tr>
                          <td
                            colSpan={5}
                            className="text-center py-10 text-gray-500"
                          >
                            Belum ada data pemilik
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {/* PAGINATION */}
                {totalPages > 1 && (
  <div className="border-t bg-gray-50 p-4">

    <div className="flex justify-center">

      <div className="flex flex-wrap justify-center gap-2">

        <button
          onClick={() =>
            currentPage > 1 &&
            setCurrentPage(currentPage - 1)
          }
          disabled={currentPage === 1}
          className={`px-3 h-10 rounded-xl ${
            currentPage === 1
              ? "bg-gray-200 text-gray-400"
              : "bg-white border"
          }`}
        >
          ‹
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
                  ? "bg-green-600 text-white"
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
          className={`px-3 h-10 rounded-xl ${
            currentPage === totalPages
              ? "bg-gray-200 text-gray-400"
              : "bg-white border"
          }`}
        >
          ›
        </button>

      </div>

    </div>

  </div>
)}
              </>
            )}
          </div>
        </main>
      </div>

      {/* MODAL TAMBAH / EDIT */}
      {showModal && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center">

          {/* OVERLAY */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={closeModal}
          />

          {/* MODAL */}
          <div
  className="
relative
bg-white
w-[95%]
sm:w-full
max-w-md
mx-auto
p-5
sm:p-7
rounded-3xl
shadow-2xl
animate-fadeIn
max-h-[90vh]
overflow-y-auto
"
>

            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
              {editId ? "Edit Pemilik" : "Tambah Pemilik"}
            </h2>

            <div className="space-y-4">

              <input
                type="text"
                placeholder="Nama"
                value={form.nama}
                onChange={(e) =>
                  setForm({ ...form, nama: e.target.value })
                }
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
              />

              <input
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
              />

              {!editId && (
                <input
                  type="password"
                  placeholder="Password"
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
                />
              )}

              <input
                type="text"
                placeholder="No HP"
                value={form.no_hp}
                onChange={(e) =>
                  setForm({ ...form, no_hp: e.target.value })
                }
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
              />

            </div>
<div className="flex flex-col-reverse sm:flex-row justify-end gap-3 mt-7">

              <button
                onClick={closeModal}
                className="px-5 py-3 rounded-xl bg-gray-400 hover:bg-gray-500 text-white transition"
              >
                Batal
              </button>

              <button
                onClick={handleSubmit}
                className="px-5 py-3 rounded-xl bg-green-600 hover:bg-green-700 text-white transition"
              >
                Simpan
              </button>

            </div>
          </div>
        </div>
      )}

      {/* MODAL DELETE */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center">

          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowDeleteModal(false)}
          />

          <div className="relative bg-white w-full max-w-sm mx-4 p-7 rounded-3xl shadow-2xl text-center">

            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-100 flex items-center justify-center">
              <TrashIcon className="w-8 h-8 text-red-600" />
            </div>

            <h2 className="text-xl font-bold text-gray-800 mb-2">
              Hapus Data?
            </h2>

            <p className="text-gray-500 mb-6">
              Data pemilik akan dihapus permanen
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-3">

              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-5 py-3 bg-gray-400 hover:bg-gray-500 text-white rounded-xl transition"
              >
                Batal
              </button>

              <button
                onClick={handleDelete}
                className="px-5 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl transition"
              >
                Hapus
              </button>

            </div>
          </div>
        </div>
      )}

      {/* NOTIF */}
      {notif && (
       <div className="fixed top-20 right-3 left-3 sm:left-auto sm:right-5 z-[9999]">
          <div
            className={`px-6 py-4 rounded-xl text-white shadow-2xl ${
              notif.type === "success"
                ? "bg-green-600"
                : "bg-red-600"
            }`}
          >
            {notif.message}
          </div>
        </div>
      )}
    </div>
  );
}