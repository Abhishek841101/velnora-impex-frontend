
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Globe2,
  Handshake,
  PackageCheck,
  ShieldCheck,
  Truck,
  Phone,
} from "lucide-react";

const CONTACT_NUMBER = "9579490545";

const features = [
  {
    icon: ShieldCheck,
    title: "Quality Focus",
    description:
      "We focus on quality-conscious sourcing and product standards.",
  },
  {
    icon: Handshake,
    title: "Trusted Partnerships",
    description:
      "Building reliable and long-term business relationships.",
  },
  {
    icon: PackageCheck,
    title: "Product Range",
    description:
      "A diverse range of pharmaceutical and healthcare products.",
  },
  {
    icon: Truck,
    title: "Reliable Supply",
    description:
      "Supporting dependable business supply requirements.",
  },
  {
    icon: Globe2,
    title: "Business Network",
    description:
      "Connecting with domestic and international business partners.",
  },
  {
    icon: BadgeCheck,
    title: "Professional Support",
    description:
      "Dedicated communication for business enquiries.",
  },
];

export default function AboutSection() {
  return (
    <section className="w-full px-4 py-12 lg:px-8">
      <div className="mx-auto max-w-[1440px]">

        {/* Section Heading */}
        <div className="mb-8 text-center">
          <span className="text-xs font-bold uppercase tracking-[3px] text-blue-700">
            About Our Company
          </span>

          <h2 className="mt-2 text-2xl font-extrabold text-[#10233F] sm:text-3xl">
            About Velnora Impex
          </h2>

          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-blue-600" />
        </div>

        {/* Main About Content */}
        <div className="grid items-center gap-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-2 md:p-10">

          {/* Left Content */}
          <div>
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50">
              <Building2 size={30} className="text-blue-700" />
            </div>

            <h3 className="text-xl font-extrabold text-[#10233F] sm:text-2xl">
              Your Reliable Pharmaceutical Trading Partner
            </h3>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              Velnora Impex is focused on pharmaceutical trading and
              healthcare product supply. We aim to connect businesses
              with quality-conscious sourcing, a diverse product range
              and professional business support.
            </p>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              Our approach is built around transparent communication,
              dependable business relationships and responsible
              pharmaceutical trade practices.
            </p>

            <Link
              href="/about"
              className="mt-7 inline-flex items-center gap-2 rounded-md bg-blue-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-800"
            >
              Know More About Us
              <ArrowRight size={17} />
            </Link>
          </div>

          {/* Right Features */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-lg border border-slate-100 bg-[#F8FAFD] p-4 transition hover:border-blue-200 hover:shadow-md"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
                    <Icon size={21} className="text-blue-700" />
                  </div>

                  <h4 className="text-sm font-bold text-[#10233F]">
                    {feature.title}
                  </h4>

                  <p className="mt-2 text-xs leading-5 text-slate-500">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Contact Strip */}
        <div className="mt-6 flex flex-col items-center justify-between gap-5 rounded-xl bg-[#102F56] px-6 py-6 text-white sm:flex-row sm:px-10">

          <div>
            <h3 className="text-lg font-bold">
              Looking for Pharmaceutical Business Partnerships?
            </h3>

            <p className="mt-1 text-sm text-blue-100">
              Contact our team for product and business enquiries.
            </p>
          </div>

          {/* Animated Contact Icons */}
          <div className="flex items-center gap-6">

            {/* Call Button */}
            <a
              href={`tel:+91${CONTACT_NUMBER}`}
              aria-label="Call Velnora Impex"
              title="Call Us"
              className="group flex h-16 w-16 items-center justify-center rounded-full bg-white text-blue-700 shadow-lg transition-all duration-300 hover:scale-110 hover:bg-blue-50"
            >
              <Phone
                size={27}
                className="animate-[pulse_2s_ease-in-out_infinite] transition-transform duration-300 group-hover:rotate-12"
              />
            </a>

            {/* Original Style WhatsApp Button */}
            <a
              href={`https://wa.me/91${CONTACT_NUMBER}?text=${encodeURIComponent(
                "Hello Velnora Impex, I would like to enquire about your products."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Velnora Impex on WhatsApp"
              title="WhatsApp Us"
              className="group flex h-16 w-16 items-center justify-center rounded-full transition-all duration-300 hover:scale-110"
            >
              <svg
                viewBox="0 0 64 64"
                xmlns="http://www.w3.org/2000/svg"
                className="h-full w-full drop-shadow-md transition-transform duration-300 group-hover:rotate-[-5deg]"
              >
                {/* White Outer Speech Bubble */}
                <path
                  d="M32 3C16 3 4 15 4 31c0 6 2 12 6 17L6 61l14-5c4 2 8 3 12 3 16 0 28-12 28-28S48 3 32 3Z"
                  fill="#FFFFFF"
                />

                {/* Green WhatsApp Bubble */}
                <path
                  d="M32 7C18 7 8 17 8 31c0 6 2 11 6 15l-3 10 11-4c3 2 7 3 10 3 14 0 24-10 24-24S46 7 32 7Z"
                  fill="#25D366"
                />

                {/* White Telephone Handset */}
                <path
                  d="M21 17c-2 0-5 4-5 7 0 8 12 22 21 22 3 0 7-3 7-5l-2-5-7-3-4 4c-4-2-8-6-10-10l4-4-4-6Z"
                  fill="#FFFFFF"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>
            </a>

          </div>
        </div>
      </div>
    </section>
  );
}
