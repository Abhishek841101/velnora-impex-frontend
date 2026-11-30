

"use client";

import Link from "next/link";
import {
  Phone,
  Mail,
  MessageCircle,
  ArrowRight,
} from "lucide-react";


const phone = "9579490545";
const email = "info@velnoraimpex.com";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#F5F8FC]">

      {/* Hero */}
      <section className="bg-[#102B50] px-4 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[3px] text-blue-300">
            Get In Touch
          </p>

          <h1 className="mt-4 text-4xl font-extrabold sm:text-5xl">
            Contact Velnora Impex
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
            Have a product enquiry or business requirement?
            Connect with our team. We would be happy to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-14 lg:grid-cols-2">

        {/* Contact Details */}
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-blue-700">
            Contact Information
          </p>

          <h2 className="mt-3 text-3xl font-extrabold text-[#102B50]">
            Let's Start a Business Conversation
          </h2>

          <p className="mt-4 max-w-lg leading-7 text-slate-600">
            Reach out to us for product details, availability enquiries,
            and business opportunities.
          </p>

          <div className="mt-8 space-y-5">

            <a
              href={`tel:+91${phone}`}
              className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-md"
            >
              <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-500">Call Us</p>
                <p className="mt-1 font-bold text-[#102B50]">
                  +91 {phone}
                </p>
              </div>
            </a>

            <a
              href={`https://wa.me/91${phone}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 transition hover:border-green-300 hover:shadow-md"
            >
              <div className="rounded-xl bg-green-50 p-3 text-green-600">
                <MessageCircle size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-500">WhatsApp</p>
                <p className="mt-1 font-bold text-[#102B50]">
                  Chat With Our Team
                </p>
              </div>
            </a>

            <a
              href={`mailto:${email}`}
              className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-md"
            >
              <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-500">Email Us</p>
                <p className="mt-1 break-all font-bold text-[#102B50]">
                  {email}
                </p>
              </div>
            </a>

          </div>
        </div>

        {/* Enquiry Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
          <div className="mb-7">
            <h2 className="text-2xl font-extrabold text-[#102B50]">
              Product Enquiry
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Send your requirement directly to our team through WhatsApp.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();

              const form = e.currentTarget;
              const formData = new FormData(form);

              const name = String(formData.get("name") || "").trim();
              const business = String(formData.get("business") || "").trim();
              const product = String(formData.get("product") || "").trim();
              const message = String(formData.get("message") || "").trim();

              const text = [
                "Hello Velnora Impex,",
                "",
                `Name: ${name}`,
                `Business: ${business || "Not provided"}`,
                `Product Requirement: ${product}`,
                `Message: ${message || "Not provided"}`,
              ].join("\n");

              window.open(
                `https://wa.me/91${phone}?text=${encodeURIComponent(text)}`,
                "_blank",
                "noopener,noreferrer"
              );
            }}
            className="space-y-5"
          >
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Your Name *
              </label>
              <input
                name="name"
                type="text"
                required
                placeholder="Enter your name"
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Company / Business Name
              </label>
              <input
                name="business"
                type="text"
                placeholder="Enter company name"
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Product Requirement *
              </label>
              <input
                name="product"
                type="text"
                required
                placeholder="Which product are you interested in?"
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Message
              </label>
              <textarea
                name="message"
                rows={4}
                placeholder="Write your enquiry..."
                className="w-full resize-y rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-700 px-6 py-4 text-sm font-bold text-white transition hover:bg-blue-800"
            >
              Send Enquiry on WhatsApp
              <ArrowRight size={18} />
            </button>
          </form>
        </div>

      </section>
    </main>
  );
}
