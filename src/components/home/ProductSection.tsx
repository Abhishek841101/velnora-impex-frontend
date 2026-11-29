
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, LoaderCircle } from "lucide-react";
import ProductCard from "@/components/products/ProductCard";
import { getProducts } from "@/lib/api";
import type { Product } from "@/types/product";

export default function ProductSection() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function fetchProducts() {
      try {
        const data = await getProducts();

        if (active) {
          setProducts(
            (data.products || []).filter(
              (product: Product) => product.isActive
            )
          );
        }
      } catch (err) {
        console.error("Product fetch error:", err);

        if (active) {
          setError("Products are currently unavailable. Please try again.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchProducts();

    return () => {
      active = false;
    };
  }, []);

  const featuredProducts = products.filter(
    (product) => product.featured
  );

  const categories = Array.from(
    new Set(products.map((product) => product.category).filter(Boolean))
  );

  const categoryProducts = categories.map((category) => ({
    category,
    products: products.filter(
      (product) => product.category === category
    ),
  }));

  return (
    <section id="products" className="w-full bg-[#F5F7FA] px-4 py-10 lg:px-8">
      <div className="mx-auto max-w-[1440px]">

        {/* Main Heading */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-extrabold text-[#10233F]">
            Our Products
          </h2>

          <Link
            href="/products"
            className="flex items-center gap-1 text-xs font-bold text-[#10233F] underline hover:text-blue-700"
          >
            View All Categories
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex min-h-[180px] items-center justify-center gap-3 text-sm text-slate-500">
            <LoaderCircle className="animate-spin" size={22} />
            Loading products...
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-lg border border-red-100 bg-white p-6 text-center text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && products.length === 0 && (
          <div className="rounded-lg border border-slate-200 bg-white p-8 text-center">
            <h3 className="font-bold text-[#10233F]">
              No products available yet
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Products will appear here once they are added by the admin.
            </p>
          </div>
        )}

        {/* Featured Products */}
        {!loading && !error && featuredProducts.length > 0 && (
          <div className="mb-9">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-[#10233F]">
                Featured Products
              </h3>

              <Link
                href="/products?featured=true"
                className="text-xs font-bold text-[#10233F] underline hover:text-blue-700"
              >
                View All →
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
              {featuredProducts.slice(0, 10).map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </div>
        )}

        {/* Category Products */}
        {!loading &&
          !error &&
          categoryProducts.map((group) => (
            <div key={group.category} className="mb-9">

              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-extrabold text-[#10233F]">
                  {group.category}
                </h3>

                <Link
                  href={`/products?category=${encodeURIComponent(group.category)}`}
                  className="text-xs font-bold text-[#10233F] underline hover:text-blue-700"
                >
                  View All →
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
                {group.products.slice(0, 5).map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            </div>
          ))}
      </div>
    </section>
  );
}
