
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  Package,
  Plus,
  LogOut,
  Menu,
  X,
  ShoppingBag,
  Star,
  CheckCircle,
  ArrowUpRight,
  ExternalLink,
  Loader2,
  ShieldCheck,
} from "lucide-react";

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ||
  "https://velnora-impex-backend.onrender.com/api"
).replace(/\/+$/, "");

interface Admin {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface Product {
  _id: string;
  name: string;
  isActive: boolean;
  featured?: boolean;
}

export default function AdminDashboard() {
  const router = useRouter();

  const [admin, setAdmin] = useState<Admin | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const verifyAdmin = async () => {
      const token = localStorage.getItem("adminToken");

      if (!token) {
        router.replace("/admin/login");
        return;
      }

      try {
        const response = await fetch(`${API_URL}/admin/profile`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
          localStorage.removeItem("adminToken");
          localStorage.removeItem("adminData");
          router.replace("/admin/login");
          return;
        }

        setAdmin(data.admin);

        const productsResponse = await fetch(`${API_URL}/products`, {
          cache: "no-store",
        });

        if (productsResponse.ok) {
          const productsData = await productsResponse.json();

          setProducts(
            Array.isArray(productsData.products)
              ? productsData.products
              : []
          );
        }
      } catch (error) {
        console.error("Dashboard loading error:", error);
      } finally {
        setLoading(false);
      }
    };

    verifyAdmin();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminData");
    router.replace("/admin/login");
  };

  const activeProducts = products.filter((p) => p.isActive).length;
  const featuredProducts = products.filter((p) => p.featured).length;

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-100">
        <div className="text-center">
          <Loader2 size={35} className="mx-auto animate-spin text-blue-600" />
          <p className="mt-4 text-sm font-medium text-slate-600">
            Loading Admin Dashboard...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F4F7FB]">

      {/* Mobile Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between bg-[#102B50] px-5 py-4 text-white shadow-lg lg:hidden">
        <div className="font-extrabold tracking-wide">
          VELNORA <span className="text-cyan-400">IMPEX</span>
        </div>

        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label="Toggle sidebar"
        >
          {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      <div className="flex min-h-screen">

        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col bg-[#102B50] text-white transition-transform duration-300 lg:static lg:translate-x-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="border-b border-white/10 px-7 py-7">
            <h1 className="text-xl font-extrabold tracking-wide">
              VELNORA <span className="text-cyan-400">IMPEX</span>
            </h1>
            <p className="mt-1 text-xs text-blue-200">
              Admin Management Panel
            </p>
          </div>

          <nav className="flex-1 space-y-2 px-4 py-7">
            <Link
              href="/admin/dashboard"
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-3 rounded-xl bg-cyan-400 px-4 py-3 text-sm font-bold text-[#102B50]"
            >
              <LayoutDashboard size={19} />
              Dashboard
            </Link>

            <Link
              href="/admin/products"
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-blue-100 transition hover:bg-white/10"
            >
              <Package size={19} />
              Manage Products
            </Link>

            <Link
              href="/admin/products/add"
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-blue-100 transition hover:bg-white/10"
            >
              <Plus size={19} />
              Add New Product
            </Link>
          </nav>

          {/* Sidebar Bottom */}
          <div className="border-t border-white/10 p-5">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-400 text-[#102B50]">
                <ShieldCheck size={21} />
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-bold">
                  {admin?.name || "Administrator"}
                </p>
                <p className="truncate text-xs text-blue-200">
                  {admin?.email || "Admin Account"}
                </p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-200 transition hover:bg-red-500/20"
            >
              <LogOut size={19} />
              Logout
            </button>
          </div>
        </aside>

        {/* Mobile Sidebar Overlay */}
        {sidebarOpen && (
          <button
            type="button"
            aria-label="Close sidebar"
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          />
        )}

        {/* Main Content */}
        <section className="min-w-0 flex-1">

          {/* Topbar */}
          <header className="hidden items-center justify-between border-b border-slate-200 bg-white px-8 py-5 lg:flex">
            <div>
              <h2 className="text-xl font-bold text-slate-800">
                Admin Dashboard
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Manage your Velnora Impex website
              </p>
            </div>

            <Link
              href="/"
              target="_blank"
              className="flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              View Website
              <ExternalLink size={16} />
            </Link>
          </header>

          <div className="p-5 sm:p-7 lg:p-9">

            {/* Welcome */}
            <div className="mb-8">
              <h2 className="text-2xl font-extrabold text-slate-800 sm:text-3xl">
                Welcome, {admin?.name || "Admin"}!
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Here is an overview of your product catalogue.
              </p>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

              {/* Total Products */}
              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-slate-500">
                      Total Products
                    </p>
                    <h3 className="mt-3 text-3xl font-extrabold text-slate-800">
                      {products.length}
                    </h3>
                  </div>

                  <div className="rounded-xl bg-blue-50 p-4 text-blue-600">
                    <ShoppingBag size={25} />
                  </div>
                </div>

                <p className="mt-4 flex items-center gap-1 text-xs text-slate-400">
                  <ArrowUpRight size={14} />
                  Total catalogue products
                </p>
              </div>

              {/* Active Products */}
              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-slate-500">
                      Active Products
                    </p>
                    <h3 className="mt-3 text-3xl font-extrabold text-slate-800">
                      {activeProducts}
                    </h3>
                  </div>

                  <div className="rounded-xl bg-green-50 p-4 text-green-600">
                    <CheckCircle size={25} />
                  </div>
                </div>

                <p className="mt-4 text-xs text-slate-400">
                  Currently active listings
                </p>
              </div>

              {/* Featured Products */}
              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-slate-500">
                      Featured Products
                    </p>
                    <h3 className="mt-3 text-3xl font-extrabold text-slate-800">
                      {featuredProducts}
                    </h3>
                  </div>

                  <div className="rounded-xl bg-amber-50 p-4 text-amber-500">
                    <Star size={25} />
                  </div>
                </div>

                <p className="mt-4 text-xs text-slate-400">
                  Products highlighted on website
                </p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-9">
              <h3 className="mb-5 text-lg font-bold text-slate-800">
                Quick Actions
              </h3>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                <Link
                  href="/admin/products/add"
                  className="group flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex items-center gap-4">
                    <div className="rounded-xl bg-blue-50 p-4 text-blue-600">
                      <Plus size={24} />
                    </div>

                    <div>
                      <h4 className="font-bold text-slate-800">
                        Add New Product
                      </h4>
                      <p className="mt-1 text-xs text-slate-500">
                        Add products to your catalogue
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    size={20}
                    className="text-slate-400 transition group-hover:text-blue-600"
                  />
                </Link>

                <Link
                  href="/admin/products"
                  className="group flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex items-center gap-4">
                    <div className="rounded-xl bg-cyan-50 p-4 text-cyan-600">
                      <Package size={24} />
                    </div>

                    <div>
                      <h4 className="font-bold text-slate-800">
                        Manage Products
                      </h4>
                      <p className="mt-1 text-xs text-slate-500">
                        View, edit and delete products
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    size={20}
                    className="text-slate-400 transition group-hover:text-cyan-600"
                  />
                </Link>
              </div>
            </div>

            {/* Recent Products */}
            <div className="mt-9 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-6 py-5">
                <div>
                  <h3 className="font-bold text-slate-800">
                    Recent Products
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Products from your catalogue
                  </p>
                </div>

                <Link
                  href="/admin/products"
                  className="text-sm font-bold text-blue-600 hover:text-blue-800"
                >
                  View All
                </Link>
              </div>

              {products.length === 0 ? (
                <div className="px-6 py-12 text-center">
                  <Package
                    size={35}
                    className="mx-auto text-slate-300"
                  />
                  <p className="mt-3 text-sm font-semibold text-slate-600">
                    No products found
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {products.slice(0, 5).map((product) => (
                    <div
                      key={product._id}
                      className="flex items-center justify-between gap-4 px-6 py-4"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                          <Package size={19} />
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-slate-800">
                            {product.name}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {product.featured ? "Featured" : "Regular Product"}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                          product.isActive
                            ? "bg-green-50 text-green-600"
                            : "bg-red-50 text-red-600"
                        }`}
                      >
                        {product.isActive ? "Active" : "Inactive"}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            <p className="mt-9 text-center text-xs text-slate-400">
              © 2026 Velnora Impex Admin Panel. All rights reserved.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
