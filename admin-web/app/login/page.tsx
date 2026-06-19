"use client";

import { useState } from "react";
import api from "@/api/page";
import { useRouter } from "next/navigation";
import {
  EnvelopeIcon,
  LockClosedIcon,
  EyeIcon,
  EyeSlashIcon,
} from "@heroicons/react/24/outline";

export default function LoginPage() {
  const router = useRouter();
const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: any) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await api.post("/admin/login", {
        email,
        password,
      });

      const token = res.data.token;

      if (!token) {
        throw new Error("Token tidak ditemukan");
      }

      document.cookie = `admin_token=${token}; path=/`;

      localStorage.setItem("admin_token", token);

      if (res.data.data) {
        localStorage.setItem(
          "admin_data",
          JSON.stringify(res.data.data)
        );
      }

      router.push("/dashboard");
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Login gagal"
      );
    } finally {
      setLoading(false);
    }
  };

return (
  <div className="min-h-screen flex bg-slate-100 overflow-hidden">

   {/* LEFT SIDE */}
<div
  className="
  hidden
  lg:flex
  flex-1
  items-center
  justify-center
  bg-slate-100
  px-12
"
>
  <div className="max-w-2xl text-center">

    <img
      src="/imglogin.png"
      alt="Isi Bensin"
      className="
      w-full
      max-w-xl
      mx-auto
      object-contain
      drop-shadow-2xl
      "
    />

    <h2 className="text-4xl font-bold text-slate-800 mt-8">
    Isi Bensin Kota Madiun
    </h2>

    
    <p className="text-slate-500 mt-4 max-w-lg mx-auto">
      Kelola persebaran warung bensin, data pelanggan,
      pemilik warung, serta transaksi secara terpusat
      melalui dashboard administrator.
    </p>

  </div>
</div>
    {/* RIGHT SIDE */}
    <div
      className="
      w-full
      lg:w-[450px]
      min-h-screen
      bg-[#0F172A]
      flex
      items-center
      justify-center
      px-8
      relative
    "
    >
      {/* Glow Background */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-blue-500/10 blur-3xl rounded-full" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-cyan-500/10 blur-3xl rounded-full" />

      <div className="w-full max-w-sm relative z-10">

        {/* LOGO */}
        <div className="flex justify-center mb-8">
          <div
            className="
            h-40
            w-40
            rounded-3xl
            
           
            flex
            items-center
            justify-center
            
          "
          >
            <img
              src="/logifix.png"
              alt="Logo"
              className="w-40 h-40 object-contain"
            />
          </div>
        </div>

        {/* TITLE */}
        <h1
          className="
          text-center
          text-white
          text-4xl
          font-bold
          tracking-wide
          mb-2
        "
        >
          Welcome Back
        </h1>

        <p className="text-center text-slate-400 mb-10">
          Login Dashboard Admin
        </p>

        {/* ERROR */}
        {error && (
          <div
            className="
            mb-5
            rounded-2xl
            bg-red-500/10
            border
            border-red-500/30
            text-red-300
            p-4
            text-sm
          "
          >
            {error}
          </div>
        )}

        {/* FORM */}
        <form
          onSubmit={handleLogin}
          className="space-y-5"
        >
          {/* EMAIL */}
          <div className="relative">
            <EnvelopeIcon
              className="
              absolute
              left-5
              top-1/2
              -translate-y-1/2
              w-5
              h-5
              text-slate-400
            "
            />

            <input
              type="email"
              placeholder="Masukkan Email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              required
              className="
              w-full
              h-14
              rounded-2xl
              bg-white
              pl-14
              pr-4
              text-gray-700
              outline-none
              shadow-lg
              focus:ring-4
              focus:ring-blue-500/30
            "
            />
          </div>

          {/* PASSWORD */}
<div className="relative">
  <LockClosedIcon
    className="
    absolute
    left-5
    top-1/2
    -translate-y-1/2
    w-5
    h-5
    text-slate-400
  "
  />

  <input
    type={showPassword ? "text" : "password"}
    placeholder="Masukkan Password"
    value={password}
    onChange={(e) =>
      setPassword(e.target.value)
    }
    required
    className="
    w-full
    h-14
    rounded-2xl
    bg-white
    pl-14
    pr-14
    text-gray-700
    outline-none
    shadow-lg
    focus:ring-4
    focus:ring-blue-500/30
  "
  />

  <button
    type="button"
    onClick={() =>
      setShowPassword(!showPassword)
    }
    className="
    absolute
    right-4
    top-1/2
    -translate-y-1/2
    text-slate-500
    hover:text-slate-700
  "
  >
    {showPassword ? (
      <EyeSlashIcon className="w-5 h-5" />
    ) : (
      <EyeIcon className="w-5 h-5" />
    )}
  </button>
</div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="
            w-full
            h-14
            rounded-2xl
            bg-emerald-500
            hover:bg-emerald-600
            text-white
            font-semibold
            text-lg
            transition-all
            shadow-lg
            disabled:opacity-60
          "
          >
            {loading ? "Loading..." : "Login"}
          </button>

          
        </form>

        {/* FOOTER */}
        <div className="mt-12 text-center">
          <h2 className="text-white font-semibold text-lg">
            Isi Bensin Kota Madiun
          </h2>

          <p className="text-slate-400 text-sm mt-1">
            Dashboard Administrator
          </p>
        </div>

      </div>
    </div>
  </div>
);
}