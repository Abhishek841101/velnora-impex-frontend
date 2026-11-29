
import Link from "next/link";
import {
  ArrowRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

const CONTACT_NUMBER = "9579490545";
const EMAIL = "info@velnoraimpex.com";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Our Products", href: "/products" },
  { name: "About Us", href: "/about" },
  { name: "Contact Us", href: "/contact" },
];

const productLinks = [
  "Pharmaceutical Tablets",
  "Steroid Injections",
  "Antibiotics",
  "Injectable Products",
  "Capsules",
];

export default function Footer() {
  return (
    <footer className="bg-[#091D36] text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">

        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* Company Information */}
          <div>
            <Link href="/" className="inline-block">
              <h2 className="text-2xl font-extrabold tracking-wide">
                VELNORA <span className="text-cyan-400">IMPEX</span>
              </h2>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">
              Your trusted partner for pharmaceutical products and
              business supply solutions. We focus on quality, reliable
              partnerships and professional service.
            </p>

            {/* Social Media */}
            <div className="mt-6 flex gap-3">
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-lg font-bold transition hover:border-cyan-400 hover:bg-cyan-400 hover:text-[#091D36]"
              >
                f
              </a>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-sm font-bold transition hover:border-cyan-400 hover:bg-cyan-400 hover:text-[#091D36]"
              >
                IG
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-sm font-bold transition hover:border-cyan-400 hover:bg-cyan-400 hover:text-[#091D36]"
              >
                in
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-lg font-bold">
              Quick Links
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-2 text-sm text-slate-300 transition hover:translate-x-1 hover:text-cyan-400"
                  >
                    <ArrowRight size={14} />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="mb-6 text-lg font-bold">
              Our Products
            </h3>

            <ul className="space-y-4">
              {productLinks.map((product) => (
                <li key={product}>
                  <Link
                    href="/products"
                    className="text-sm text-slate-300 transition hover:text-cyan-400"
                  >
                    {product}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="mb-6 text-lg font-bold">
              Contact Us
            </h3>

            <div className="space-y-5">
              <a
                href={`tel:+91${CONTACT_NUMBER}`}
                className="flex items-start gap-3 text-sm text-slate-300 transition hover:text-cyan-400"
              >
                <Phone
                  size={19}
                  className="mt-1 shrink-0 text-cyan-400"
                />
                <span>Call Us</span>
              </a>

              <a
                href={`mailto:${EMAIL}`}
                className="flex items-start gap-3 break-all text-sm text-slate-300 transition hover:text-cyan-400"
              >
                <Mail
                  size={19}
                  className="mt-1 shrink-0 text-cyan-400"
                />
                <span>{EMAIL}</span>
              </a>

              <div className="flex items-start gap-3 text-sm text-slate-300">
                <MapPin
                  size={19}
                  className="mt-1 shrink-0 text-cyan-400"
                />
                <span>India</span>
              </div>
            </div>

            <Link
              href="/contact"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-5 py-3 text-sm font-bold text-[#091D36] transition hover:bg-white"
            >
              Send Enquiry
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-14 border-t border-white/10 pt-7">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">

            <p className="text-sm text-slate-400">
             © 2026 Velnora Impex. All rights reserved.
            </p>

            <div className="flex flex-wrap justify-center gap-5 text-sm text-slate-400">
              <Link
                href="/privacy-policy"
                className="transition hover:text-cyan-400"
              >
                Privacy Policy
              </Link>

              <Link
                href="/terms-and-conditions"
                className="transition hover:text-cyan-400"
              >
                Terms & Conditions
              </Link>
            </div>

          </div>
        </div>

      </div>
    </footer>
  );
}
