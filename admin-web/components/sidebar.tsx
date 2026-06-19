"use client";

import { useState, useEffect } from "react";
import {
  HomeIcon,
  UsersIcon,
  UserGroupIcon,
  MapPinIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  UserCircleIcon,
  ArrowLeftOnRectangleIcon,
  ClipboardDocumentListIcon,
  BuildingStorefrontIcon,
  GlobeAsiaAustraliaIcon,
  ShieldCheckIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}


export default function Sidebar({
  isOpen,
  onClose,
}: SidebarProps) {
  const [openPelanggan, setOpenPelanggan] = useState(true);
  const [openPemilik, setOpenPemilik] = useState(true);
const [showLogoutModal, setShowLogoutModal] =
  useState(false);
  const [adminName, setAdminName] = useState("");

  useEffect(() => {
    const adminData = localStorage.getItem("admin_data");

    try {
      if (adminData && adminData !== "undefined") {
        const parsed = JSON.parse(adminData);

        setAdminName(parsed.nama);
      }
    } catch (error) {
      console.log("Gagal parse admin data");
    }
  }, []);

  // LOGOUT
  const handleLogout = () => {
  document.cookie =
    "admin_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";

  localStorage.removeItem("admin_data");
  localStorage.removeItem("admin_token");

  window.location.href = "/";
};

  return (
    <>
  {isOpen && (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/40 z-30 lg:hidden"
    />
  )}
    <aside
  className={`
    fixed
    top-16
    left-0
    h-[calc(100vh-64px)]
    w-72
    bg-white
    border-r
    shadow-sm
    flex
    flex-col
    z-40
    transition-transform
    duration-300
    ${
      isOpen
        ? "translate-x-0"
        : "-translate-x-full"
    }
    lg:translate-x-0
  `}
>

  <div className="lg:hidden flex justify-end p-3 border-b">
  <button
    onClick={onClose}
    className="p-2 rounded-lg hover:bg-gray-100"
  >
    <XMarkIcon className="w-6 h-6" />
  </button>
</div>

      {/* MENU */}
      <nav className="flex-1 p-4 space-y-4 text-black overflow-y-auto scrollbar-thin">

        {/* DASHBOARD */}
        <div>
          <a
            href="/dashboard"
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition-all duration-200"
          >
            <div className="p-2 bg-gray-100 rounded-lg">
              <HomeIcon className="w-5 h-5 text-gray-700" />
            </div>

            <span className="font-medium">
              Dashboard
            </span>
          </a>
        </div>

        {/* GARIS */}
        <div className="border-t" />

        {/* DATA PELANGGAN */}
        <div>

          {/* HEADER MENU */}
          <div className="flex items-center gap-2">

            <a
              href="/datapelanggan"
              className="flex-1 flex items-center justify-between p-3 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition-all duration-200"
            >
              <div className="flex items-center gap-3">

                <div className="p-2 bg-blue-100 rounded-lg">
                  <UsersIcon className="w-5 h-5 text-blue-600" />
                </div>

                <span className="font-medium text-black">
                  Data Pelanggan
                </span>
              </div>
            </a>

            <button
              onClick={() => setOpenPelanggan(!openPelanggan)}
              className="p-2 hover:bg-gray-100 rounded-lg transition"
            >
              {openPelanggan ? (
                <ChevronDownIcon className="w-4 h-4" />
              ) : (
                <ChevronRightIcon className="w-4 h-4" />
              )}
            </button>

          </div>

          {/* DROPDOWN */}
          {openPelanggan && (
            <div className="ml-14 mt-2 space-y-2">

              <a
                href="/pesananpelanggan"
                className="flex items-center gap-2 py-2 text-sm text-black hover:text-blue-600 transition"
              >
                <ClipboardDocumentListIcon className="w-4 h-4" />

                Data Pesanan
              </a>

            </div>
          )}

        </div>

        {/* GARIS */}
        <div className="border-t" />

        {/* DATA PEMILIK WARUNG */}
        <div>

          {/* HEADER MENU */}
          <div className="flex items-center gap-2">

            <a
              href="/datapemilikwarung"
              className="flex-1 flex items-center justify-between p-3 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition-all duration-200"
            >
              <div className="flex items-center gap-3">

                <div className="p-2 bg-green-100 rounded-lg">
                  <UserGroupIcon className="w-5 h-5 text-green-600" />
                </div>

                <span className="font-medium text-black">
                  Data Pemilik Warung
                </span>
              </div>
            </a>

            <button
              onClick={() => setOpenPemilik(!openPemilik)}
              className="p-2 hover:bg-gray-100 rounded-lg transition"
            >
              {openPemilik ? (
                <ChevronDownIcon className="w-4 h-4" />
              ) : (
                <ChevronRightIcon className="w-4 h-4" />
              )}
            </button>

          </div>

          {/* DROPDOWN */}
          {openPemilik && (
            <div className="ml-14 mt-2 space-y-2">

              <a
                href="/pesananpemilikwarung"
                className="flex items-center gap-2 py-2 text-sm text-black hover:text-blue-600 transition"
              >
                <ClipboardDocumentListIcon className="w-4 h-4" />

                Data Pesanan
              </a>

              <a
                href="/datawarung"
                className="flex items-center gap-2 py-2 text-sm text-black hover:text-blue-600 transition"
              >
                <BuildingStorefrontIcon className="w-4 h-4" />

                Data Warung
              </a>

            </div>
          )}

        </div>

        {/* GARIS */}
        <div className="border-t" />

        {/* PERSEBARAN WARUNG */}
        <div>

          <a
            href="/datapersebaran"
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition-all duration-200"
          >
            <div className="p-2 bg-orange-100 rounded-lg">
              <MapPinIcon className="w-5 h-5 text-orange-600" />
            </div>

            <span className="font-medium text-black">
              Persebaran Warung
            </span>
          </a>

          <div className="ml-14 mt-2">

            <a
              href="/datapersebaran"
              className="flex items-center gap-2 py-2 text-sm text-black hover:text-blue-600 transition"
            >
              <GlobeAsiaAustraliaIcon className="w-4 h-4" />

              Data Persebaran Warung
            </a>

          </div>

        </div>

      </nav>

      {/* FOOTER */}
<div className="border-t border-gray-200 p-5 bg-white">

  {/* PROFILE */}
  <div className="flex items-center gap-4 p-4 rounded-2xl border border-gray-200 bg-gradient-to-r from-white to-gray-50 shadow-sm">

    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center">
      <UserCircleIcon className="w-9 h-9 text-amber-700" />
    </div>

    <div className="flex-1">
      <h3 className="font-semibold text-gray-800">
        {adminName || "Administrator"}
      </h3>

      <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
        <ShieldCheckIcon className="w-4 h-4 text-emerald-600" />
        <span>Administrator Sistem</span>
      </div>
    </div>

  </div>

  {/* LOGOUT */}
 <button
  onClick={() => setShowLogoutModal(true)}
    className="
      mt-4
      w-full
      flex
      items-center
      justify-center
      gap-2
      px-4
      py-3
      rounded-xl
      border
      border-red-200
      text-red-600
      font-medium
      hover:bg-red-50
      hover:border-red-300
      transition-all
      duration-200
    "
  >
    <ArrowLeftOnRectangleIcon className="w-5 h-5" />
    Keluar
  </button>

</div>

   </aside>
   {/* MODAL LOGOUT */}
{showLogoutModal && (
  <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/50 backdrop-blur-sm">
    <div className="bg-white rounded-3xl p-6 w-[90%] max-w-md shadow-2xl">

      <div className="flex justify-center mb-4">
        <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center">
          <ArrowLeftOnRectangleIcon className="w-8 h-8 text-red-600" />
        </div>
      </div>

      <h2 className="text-xl font-bold text-center text-gray-800">
        Konfirmasi Keluar
      </h2>

      <p className="text-center text-gray-500 mt-2">
        Apakah Anda yakin ingin keluar dari dashboard?
      </p>

      <div className="flex gap-3 mt-6">
        <button
          onClick={() => setShowLogoutModal(false)}
          className="
            flex-1
            py-3
            rounded-xl
            border
            border-gray-300
            text-gray-700
            hover:bg-gray-50
            transition
          "
        >
          Batal
        </button>

        <button
          onClick={handleLogout}
          className="
            flex-1
            py-3
            rounded-xl
            bg-red-600
            text-white
            hover:bg-red-700
            transition
          "
        >
          Ya, Keluar
        </button>
      </div>
    </div>
  </div>
)}
</>
);
}