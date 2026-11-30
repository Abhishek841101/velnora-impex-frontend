
import Link from "next/link";
import { Building2, ShieldCheck, Globe2, ArrowRight } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="bg-[#102B50] px-4 py-20 text-white sm:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[3px] text-blue-300">
            About Velnora Impex
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight sm:text-6xl">
            Building Trusted Pharmaceutical Business Connections
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-blue-100">
            Explore Velnora Impex and our commitment to connecting
            businesses with pharmaceutical and healthcare products.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 md:grid-cols-2 md:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-blue-700">
            Who We Are
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-[#102B50]">
            About Our Company
          </h2>
          <p className="mt-5 leading-8 text-slate-600">
            Velnora Impex is focused on pharmaceutical and healthcare
            product trading and business enquiries. We aim to make
            product discovery and business communication simple and
            convenient for our customers and partners.
          </p>
          <p className="mt-4 leading-8 text-slate-600">
            Our catalogue helps businesses explore available product
            information and connect with us for enquiries.
          </p>
          <Link
            href="/products"
            className="mt-7 inline-flex items-center gap-2 rounded-lg bg-blue-700 px-6 py-3 font-bold text-white transition hover:bg-blue-800"
          >
            Explore Products <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {[
            { icon: Building2, title: "Business Focus", text: "B2B product enquiries" },
            { icon: ShieldCheck, title: "Trust & Quality", text: "Responsible business approach" },
            { icon: Globe2, title: "Product Discovery", text: "Explore our catalogue" },
            { icon: ArrowRight, title: "Communication", text: "Connect with our team" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-[#F5F8FC] p-5"
              >
                <Icon size={30} className="text-blue-700" />
                <h3 className="mt-5 font-bold text-[#102B50]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-500">{item.text}</p>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
