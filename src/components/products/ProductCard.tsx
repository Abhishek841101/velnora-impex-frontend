
import Link from "next/link";
import { ImageIcon, ArrowRight } from "lucide-react";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const image = product.images?.[0]?.url;

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">

      {/* Product Image */}
      <Link
        href={`/products/${product.slug}`}
        className="flex h-[175px] items-center justify-center overflow-hidden bg-white p-4"
      >
        {image ? (
          <img
            src={image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-slate-50 text-slate-300">
            <ImageIcon size={42} />
            <span className="text-xs">Product Image</span>
          </div>
        )}
      </Link>

      {/* Product Details */}
      <div className="flex flex-1 flex-col p-4">

        <Link href={`/products/${product.slug}`}>
          <h3 className="line-clamp-2 min-h-[42px] text-sm font-bold leading-5 text-[#10233F] transition hover:text-blue-700">
            {product.name}
          </h3>
        </Link>

        {product.composition && (
          <p className="mt-2 line-clamp-1 text-xs text-slate-600">
            <span className="font-semibold">Composition:</span>{" "}
            {product.composition}
          </p>
        )}

        {product.packaging && (
          <p className="mt-1 line-clamp-1 text-xs text-slate-600">
            <span className="font-semibold">Packaging:</span>{" "}
            {product.packaging}
          </p>
        )}

        {product.manufacturer && (
          <p className="mt-1 line-clamp-1 text-xs text-slate-600">
            <span className="font-semibold">Manufacturer:</span>{" "}
            {product.manufacturer}
          </p>
        )}

        
<div className="mt-auto flex gap-2 pt-4">
  <Link
    href={`/products/${product.slug}`}
    className="flex flex-1 items-center justify-center gap-1 rounded-md border border-[#0862C5] px-2 py-2.5 text-xs font-bold text-[#0862C5] transition hover:bg-blue-50 sm:text-sm"
  >
    View Details
    <ArrowRight size={15} />
  </Link>

  <Link
    href={`/contact?product=${encodeURIComponent(product.name)}`}
    className="flex flex-1 items-center justify-center gap-1 rounded-md bg-[#0862C5] px-2 py-2.5 text-xs font-bold text-white transition hover:bg-blue-800 sm:text-sm"
  >
    Get Quote
    <ArrowRight size={15} />
  </Link>
</div>

      </div>
    </div>
  );
}
