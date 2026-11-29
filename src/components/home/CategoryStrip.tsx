
import Link from "next/link";
import {
  Pill,
  Syringe,
  Microscope,
  HeartPulse,
  Tablets,
  FlaskConical,
  ArrowRight,
} from "lucide-react";

const categories = [
  {
    name: "Steroid Injections",
    slug: "steroid-injections",
    icon: Syringe,
  },
  {
    name: "Pharmaceutical Tablets",
    slug: "pharmaceutical-tablets",
    icon: Pill,
  },
  {
    name: "Antibiotics",
    slug: "antibiotics",
    icon: Tablets,
  },
  {
    name: "Injectable Products",
    slug: "injectable-products",
    icon: Syringe,
  },
  {
    name: "Specialty Medicines",
    slug: "specialty-medicines",
    icon: HeartPulse,
  },
  {
    name: "Capsules",
    slug: "capsules",
    icon: FlaskConical,
  },
  {
    name: "Healthcare Products",
    slug: "healthcare-products",
    icon: Microscope,
  },
];

export default function CategoryStrip() {
  return (
    <section className="w-full px-4 py-10 lg:px-8">
      <div className="mx-auto max-w-[1440px] rounded-xl border border-slate-200 bg-white px-5 py-8 shadow-sm sm:px-8">

        {/* Section Heading */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-700">
              Browse Collection
            </span>

            <h2 className="mt-2 text-xl font-extrabold text-[#10233F] sm:text-2xl">
              Explore Product Categories
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Discover our pharmaceutical and healthcare product range.
            </p>
          </div>

          <Link
            href="/products"
            className="hidden items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-900 sm:flex"
          >
            View All
            <ArrowRight size={17} />
          </Link>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">

          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.slug}
                href={`/products?category=${category.slug}`}
                className="group flex flex-col items-center text-center"
              >
                <div className="flex h-24 w-24 items-center justify-center rounded-full border border-blue-100 bg-[#F1F7FF] transition duration-300 group-hover:-translate-y-1 group-hover:border-blue-400 group-hover:bg-blue-100 group-hover:shadow-lg sm:h-28 sm:w-28">

                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-sm transition group-hover:scale-110 sm:h-20 sm:w-20">
                    <Icon
                      size={37}
                      strokeWidth={1.6}
                      className="text-[#1263AD]"
                    />
                  </div>
                </div>

                <h3 className="mt-4 max-w-[140px] text-sm font-bold leading-5 text-slate-800 transition group-hover:text-blue-700">
                  {category.name}
                </h3>

                <span className="mt-1 text-xs text-slate-400">
                  Explore Products
                </span>
              </Link>
            );
          })}

        </div>

        <Link
          href="/products"
          className="mt-8 flex items-center justify-center gap-2 text-sm font-bold text-blue-700 sm:hidden"
        >
          View All Categories
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
