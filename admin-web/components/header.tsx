"use client";

import Image from "next/image";
import { Bars3Icon } from "@heroicons/react/24/outline";

interface HeaderProps {
  onMenuClick: () => void;
}

export default function Header({
  onMenuClick,
}: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 h-16 z-50 bg-slate-800 border-b border-slate-700 shadow-lg">

      <div className="h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">

        <div className="flex items-center gap-3">

          {/* HAMBURGER */}
          <button
            onClick={onMenuClick}
            className="lg:hidden text-white"
          >
            <Bars3Icon className="w-7 h-7" />
          </button>

          {/* LOGO */}
          <div className=" p-1 rounded-xl shadow-sm">
            <Image
              src="/logifix.png"
              alt="Logo"
              width={60}
              height={60}
              className="rounded-lg object-cover"
            />
          </div>

          <div>
            <h1 className="text-sm sm:text-lg font-bold text-white">
              Isi Bensin Madiun
            </h1>

            <p className="hidden sm:block text-xs text-slate-300">
              Admin Dashboard
            </p>
          </div>

        </div>

      </div>
    </header>
  );
}