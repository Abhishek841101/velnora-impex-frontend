
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Menu,
  Search,
  X,
  ChevronDown,
  ShieldCheck,
} from "lucide-react";

export default function Navbar() {
  const [search, setSearch] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!search.trim()) return;

    window.location.href = `/products?search=${encodeURIComponent(search.trim())}`;
  };

  return (
    <nav className="relative z-40 w-full bg-[#172536] text-white shadow-md">
      <div className="mx-auto flex min-h-[65px] max-w-[1440px] items-center justify-between gap-4 px-4 lg:px-8">

        {/* Logo */}
        {/* <Link href="/" className="flex shrink-0 items-center">
          <Image
            src="/logo.jpg"
            alt="Velnora Impex Logo"
            width={180}
            height={60}
            priority
            className="h-12 w-auto object-contain"
          />
        </Link> */}

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenu(!mobileMenu)}
          className="flex items-center gap-2 py-3 text-sm font-semibold lg:hidden"
          aria-label="Toggle navigation"
        >
          {mobileMenu ? <X size={21} /> : <Menu size={21} />}
          Menu
        </button>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 lg:flex">
          <Link
            href="/products"
            className="flex items-center gap-2 text-sm font-semibold transition hover:text-blue-300"
          >
            Our Products
          </Link>

          <Link
            href="/about"
            className="flex items-center gap-1 text-sm font-semibold transition hover:text-blue-300"
          >
            About Us
            <ChevronDown size={14} />
          </Link>

          <Link
            href="/contact"
            className="text-sm font-semibold transition hover:text-blue-300"
          >
            Contact Us
          </Link>
        </div>

        {/* Search and Admin Login */}
        <div className="flex min-w-0 flex-1 items-center justify-end gap-2">
          <form
            onSubmit={handleSearch}
            className="flex w-full max-w-[340px] overflow-hidden rounded-md bg-white sm:max-w-[380px]"
          >
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Products/Services"
              className="min-w-0 flex-1 px-3 py-2 text-xs text-slate-800 outline-none placeholder:text-slate-500 sm:text-sm"
              aria-label="Search products and services"
            />

            <button
              type="submit"
              className="flex shrink-0 items-center gap-1 bg-[#0862C5] px-3 py-2 text-xs font-bold text-white transition hover:bg-blue-800 sm:px-4 sm:text-sm"
            >
              <Search size={15} />
              <span className="hidden sm:inline">Search</span>
            </button>
          </form>

          {/* Admin Login */}
          <Link
            href="/admin/login"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-cyan-400 px-3 py-2 text-xs font-bold text-[#10243B] transition hover:bg-white sm:px-4 sm:text-sm"
          >
            <ShieldCheck size={17} />
            <span className="hidden sm:inline">Login</span>
            <span className="sm:hidden">Admin</span>
          </Link>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenu && (
        <div className="border-t border-slate-600 bg-[#172536] px-5 py-3 lg:hidden">
          <div className="flex flex-col gap-4">
            <Link
              href="/products"
              onClick={() => setMobileMenu(false)}
              className="text-sm font-semibold hover:text-blue-300"
            >
              Our Products
            </Link>

            <Link
              href="/about"
              onClick={() => setMobileMenu(false)}
              className="text-sm font-semibold hover:text-blue-300"
            >
              About Us
            </Link>

            <Link
              href="/contact"
              onClick={() => setMobileMenu(false)}
              className="text-sm font-semibold hover:text-blue-300"
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
