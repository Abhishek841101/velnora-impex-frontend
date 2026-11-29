
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  Award,
} from "lucide-react";

export default function HeroBanner() {
  return (
    <section className="w-full px-4 pt-5 lg:px-8">
      <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-xl bg-gradient-to-r from-[#092F68] via-[#0756A5] to-[#1685D1]">

        {/* Background decoration */}
        <div className="absolute -right-20 -top-32 h-[400px] w-[400px] rounded-full border border-white/10" />
        <div className="absolute -right-10 -top-20 h-[320px] w-[320px] rounded-full border border-white/10" />
        <div className="absolute -bottom-40 right-1/4 h-[350px] w-[350px] rounded-full bg-blue-300/10 blur-3xl" />

        <div className="relative grid min-h-[390px] items-center gap-8 px-6 py-12 sm:px-10 lg:grid-cols-2 lg:px-16 lg:py-16">

          {/* Left Content */}
          <div className="z-10 max-w-2xl">

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white sm:text-sm">
              <ShieldCheck size={17} />
              Trusted Pharmaceutical Trading Partner
            </div>

            <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
              Your Trusted Partner in
              <span className="block text-[#B9E5FF]">
                Pharmaceutical Products
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-blue-100 sm:text-base">
              Connecting businesses with quality pharmaceutical products
              through reliable sourcing, professional support and a
              dependable supply network.
            </p>

            {/* Benefits */}
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium text-white sm:text-sm">
              <div className="flex items-center gap-2">
                <Award size={17} className="text-[#B9E5FF]" />
                Quality Focus
              </div>

              <div className="flex items-center gap-2">
                <Truck size={17} className="text-[#B9E5FF]" />
                Reliable Supply
              </div>
            </div>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-bold text-[#0756A5] shadow-lg transition hover:bg-blue-50"
              >
                Explore Products
                <ArrowRight size={17} />
              </Link>

              <Link
                href="/contact"
                className="rounded-md border border-white/70 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative hidden h-[290px] items-center justify-center lg:flex">

            <div className="absolute h-[260px] w-[260px] rounded-full border border-white/20 bg-white/5 backdrop-blur-sm" />

            <div className="relative flex h-[210px] w-[210px] flex-col items-center justify-center rounded-2xl border border-white/30 bg-white/10 p-6 text-center shadow-2xl backdrop-blur-md">
              <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-xl">
                <ShieldCheck size={46} className="text-[#0874C9]" />
              </div>

              <h2 className="text-xl font-extrabold text-white">
                Velnora Impex
              </h2>

              <p className="mt-2 text-xs leading-5 text-blue-100">
                Pharmaceutical Trading
                <br />
                & Business Enquiries
              </p>
            </div>

            <div className="absolute right-5 top-5 rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-xs font-semibold text-white backdrop-blur-md">
              Trusted Supply
            </div>

            <div className="absolute bottom-4 left-5 rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-xs font-semibold text-white backdrop-blur-md">
              Business Support
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
