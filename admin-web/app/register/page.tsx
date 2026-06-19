"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/api/page"; // pastikan ini file axios config-mu

export default function RegisterPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    nama: "",
    email: "",
    no_hp: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async () => {
  setLoading(true);
  setError("");
  setSuccess("");

  try {
    console.log("Mengirim data register:", form);

    const res = await api.post("/admin/register", form);

    console.log("Register berhasil:", res.data);

    setSuccess(res.data.message);

    // Redirect hanya jika sukses
    setTimeout(() => {
      router.push("/login");
    }, 1500);
  } catch (err: any) {
    console.error("Register Error:", err.response?.data || err);

    // Tangani validation errors Laravel dengan type-safe
    let msg = "Terjadi kesalahan saat registrasi";
    if (err.response?.data?.errors) {
      msg = Object.values(err.response.data.errors)
        .map((arr: any) => Array.isArray(arr) ? arr.join(", ") : String(arr))
        .join(" | ");
    } else if (err.response?.data?.message) {
      msg = err.response.data.message;
    }

    setError(msg);
  }

  setLoading(false);
};
  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-10 rounded-lg shadow-md w-96">
        <h1 className="text-2xl font-bold mb-6 text-center">Register Admin</h1>

        <input
          type="text"
          name="nama"
          placeholder="Nama"
          className="w-full border p-2 mb-4 rounded"
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="w-full border p-2 mb-4 rounded"
          onChange={handleChange}
        />

        <input
          type="text"
          name="no_hp"
          placeholder="No HP"
          className="w-full border p-2 mb-4 rounded"
          onChange={handleChange}
        />

        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Password"
            className="w-full border p-2 mb-4 rounded"
            onChange={handleChange}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-2 top-2 text-gray-500"
          >
            {showPassword ? "🙈" : "👁️"}
          </button>
        </div>

        <button
          onClick={handleRegister}
          disabled={loading}
          className="w-full bg-green-600 text-white py-2 rounded"
        >
          {loading ? "Loading..." : "Register"}
        </button>

        {error && (
          <p className="text-red-500 text-sm mt-3 text-center">{error}</p>
        )}

        {success && (
          <p className="text-green-500 text-sm mt-3 text-center">{success}</p>
        )}
      </div>
    </div>
  );
}