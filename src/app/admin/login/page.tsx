
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ShieldCheck,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
  Building2,
  Loader2,
} from "lucide-react";

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ||
  "https://velnora-impex-backend.onrender.com/api"
).replace(/\/+$/, "");

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/admin/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Invalid email or password");
      }

      if (!data.token) {
        throw new Error("Authentication token was not received");
      }

      // Store authentication details
      localStorage.setItem("adminToken", data.token);
      localStorage.setItem("adminData", JSON.stringify(data.admin));

      // Redirect after successful login
      router.push("/admin/dashboard");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#091D36] via-[#102B50] to-[#164477] px-4 py-10">
      <div className="w-full max-w-md">

        {/* Back to Website */}
        <Link
          href="/"
          className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-blue-100 transition hover:text-white"
        >
          <ArrowLeft size={17} />
          Back to Website
        </Link>

        {/* Login Card */}
        <div className="overflow-hidden rounded-2xl bg-white shadow-2xl">

          {/* Header */}
          <div className="bg-[#102B50] px-8 py-9 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-cyan-300">
              <Building2 size={34} />
            </div>

            <h1 className="mt-5 text-2xl font-extrabold tracking-wide text-white">
              VELNORA <span className="text-cyan-300">IMPEX</span>
            </h1>

            <p className="mt-2 text-sm text-blue-100">
              Admin Control Panel
            </p>
          </div>

          {/* Login Form */}
          <div className="px-7 py-9 sm:px-9">
            <div className="mb-7 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-[#0862C5]">
                <ShieldCheck size={25} />
              </div>

              <h2 className="mt-4 text-2xl font-bold text-slate-800">
                Admin Login
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Sign in to manage your website
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Email Address
                </label>

                <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50 transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">
                  <Mail size={19} className="ml-4 shrink-0 text-slate-400" />

                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter admin email"
                    autoComplete="username"
                    required
                    disabled={loading}
                    className="w-full bg-transparent px-3 py-3.5 text-sm text-slate-800 outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Password
                </label>

                <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50 transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">
                  <Lock size={19} className="ml-4 shrink-0 text-slate-400" />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    disabled={loading}
                    className="w-full min-w-0 bg-transparent px-3 py-3.5 text-sm text-slate-800 outline-none placeholder:text-slate-400"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="mr-4 text-slate-400 transition hover:text-slate-700"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
                >
                  {error}
                </div>
              )}

              {/* Login Button */}
              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0862C5] py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#064F9F] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <Loader2 size={19} className="animate-spin" />
                    Signing In...
                  </>
                ) : (
                  <>
                    <ShieldCheck size={19} />
                    Sign In to Dashboard
                  </>
                )}
              </button>
            </form>

            <p className="mt-7 text-center text-xs leading-5 text-slate-400">
              Authorized personnel only. Your account is protected by
              secure authentication.
            </p>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-blue-100/60">
          © 2026 Velnora Impex. All rights reserved.
        </p>
      </div>
    </main>
  );
}
