
"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Search,
  Package,
  ArrowRight,
  Loader2,
  Filter,
  RefreshCw,
} from "lucide-react";

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ||
  "https://velnora-impex-backend.onrender.com/api"
).replace(/\/+$/, "");

const categories = [
  { name: "All Products", slug: "" },
  { name: "Steroid Injections", slug: "steroid-injections" },
  { name: "Pharmaceutical Tablets", slug: "pharmaceutical-tablets" },
  { name: "Antibiotics", slug: "antibiotics" },
  { name: "Injectable Products", slug: "injectable-products" },
  { name: "Specialty Medicines", slug: "specialty-medicines" },
  { name: "Capsules", slug: "capsules" },
  { name: "Healthcare Products", slug: "healthcare-products" },
];

type Product = {
  _id: string;
  name: string;
  slug: string;
  category: string;
  shortDescription?: string;
  description: string;
  manufacturer?: string;
  images?: {
    url: string;
    publicId?: string;
  }[];
  featured?: boolean;
};

function ProductsContent() {
  const searchParams = useSearchParams();

  const selectedCategory = searchParams.get("category") || "";
  const initialSearch = searchParams.get("search") || "";

  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState(initialSearch);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setSearch(initialSearch);
  }, [initialSearch]);

  useEffect(() => {
    const controller = new AbortController();

    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams();

        if (selectedCategory) {
          params.set("category", selectedCategory);
        }

        if (search.trim()) {
          params.set("search", search.trim());
        }

        const response = await fetch(
          `${API_URL}/products?${params.toString()}`,
          {
            cache: "no-store",
            signal: controller.signal,
          }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Unable to load products.");
        }

        setProducts(data.products || []);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;

        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchProducts();

    return () => controller.abort();
  }, [selectedCategory, search]);

  const activeCategory =
    categories.find((item) => item.slug === selectedCategory)?.name ||
    selectedCategory;

  return (
    <main className="min-h-screen bg-[#F5F8FC]">

      {/* Page Header */}
      <section className="bg-[#102B50] px-4 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[3px] text-blue-300">
            Velnora Impex Catalogue
          </p>

          <h1 className="mt-3 text-3xl font-extrabold sm:text-5xl">
            Explore Our Products
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
            Discover our pharmaceutical and healthcare product
            catalogue. Explore product information and send your
            business enquiries.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

        {/* Search and Filter */}
        <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

            <div>
              <h2 className="text-xl font-extrabold text-[#102B50]">
                Product Collection
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Browse products by category
              </p>
            </div>

            <div className="relative w-full md:max-w-sm">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                size={19}
              />

              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

          </div>

          {/* Categories */}
          <div className="mt-6 flex items-center gap-2">
            <Filter size={17} className="shrink-0 text-blue-700" />

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => {
                const active = selectedCategory === category.slug;

                return (
                  <Link
                    key={category.slug}
                    href={
                      category.slug
                        ? `/products?category=${encodeURIComponent(category.slug)}`
                        : "/products"
                    }
                    className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                      active
                        ? "bg-blue-700 text-white"
                        : "border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700"
                    }`}
                  >
                    {category.name}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Results Heading */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-[#102B50]">
              {selectedCategory ? activeCategory : "All Products"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {loading
                ? "Loading products..."
                : `${products.length} products found`}
            </p>
          </div>

          {selectedCategory && (
            <Link
              href="/products"
              className="flex items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-900"
            >
              Clear Filter
              <RefreshCw size={15} />
            </Link>
          )}
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex min-h-60 items-center justify-center">
            <div className="text-center">
              <Loader2
                size={38}
                className="mx-auto animate-spin text-blue-600"
              />
              <p className="mt-3 text-sm text-slate-500">
                Loading products...
              </p>
            </div>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
            <p className="font-semibold text-red-600">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 rounded-lg bg-red-600 px-5 py-2 text-sm font-bold text-white"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Product Grid */}
        {!loading && !error && products.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {products.map((product) => (
              <article
                key={product._id}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <Link href={`/products/${product.slug}`}>
                  <div className="relative flex h-56 items-center justify-center overflow-hidden bg-[#F1F6FC]">

                    {product.images?.[0]?.url ? (
                      <img
                        src={product.images[0].url}
                        alt={product.name}
                        className="h-full w-full object-contain p-5 transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <Package
                        size={65}
                        strokeWidth={1}
                        className="text-blue-300"
                      />
                    )}

                    {product.featured && (
                      <span className="absolute left-3 top-3 rounded-full bg-blue-700 px-3 py-1 text-xs font-bold text-white">
                        Featured
                      </span>
                    )}
                  </div>
                </Link>

                <div className="p-5">

                  <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                    {product.category}
                  </p>

                  <Link href={`/products/${product.slug}`}>
                    <h3 className="mt-2 line-clamp-2 min-h-12 text-base font-extrabold text-[#102B50] transition hover:text-blue-700">
                      {product.name}
                    </h3>
                  </Link>

                  <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-slate-500">
                    {product.shortDescription || product.description}
                  </p>

                  {product.manufacturer && (
                    <p className="mt-3 text-xs text-slate-500">
                      Manufacturer:{" "}
                      <span className="font-semibold text-slate-700">
                        {product.manufacturer}
                      </span>
                    </p>
                  )}

                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <Link
                      href={`/products/${product.slug}`}
                      className="flex items-center justify-between text-sm font-bold text-blue-700 transition hover:text-blue-900"
                    >
                      View Details
                      <ArrowRight size={17} />
                    </Link>
                  </div>

                </div>
              </article>
            ))}

          </div>
        )}

        {/* Empty State */}
        {!loading && !error && products.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center">

            <Package
              size={55}
              strokeWidth={1}
              className="mx-auto text-slate-300"
            />

            <h3 className="mt-5 text-xl font-extrabold text-[#102B50]">
              No Products Found
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              No products are currently available in this category.
              Please explore other categories or view all products.
            </p>

            <Link
              href="/products"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-800"
            >
              View All Products
              <ArrowRight size={17} />
            </Link>

          </div>
        )}

      </div>
    </main>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <Loader2 className="animate-spin text-blue-600" size={35} />
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
