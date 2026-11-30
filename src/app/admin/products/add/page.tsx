
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Upload,
  X,
  ImagePlus,
  Package,
  Loader2,
  Save,
  Star,
  ShieldCheck,
} from "lucide-react";

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ||
  "https://velnora-impex-backend.onrender.com/api"
).replace(/\/+$/, "");

export default function AddProductPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [composition, setComposition] = useState("");
  const [packaging, setPackaging] = useState("");
  const [manufacturer, setManufacturer] = useState("");
  const [featured, setFeatured] = useState(false);

  const [images, setImages] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);

  // Verify admin authentication
  useEffect(() => {
    const verifyAdmin = async () => {
      const token = localStorage.getItem("adminToken");

      if (!token) {
        router.replace("/admin/login");
        return;
      }

      try {
        const response = await fetch(`${API_URL}/admin/profile`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          cache: "no-store",
        });

        if (!response.ok) {
          localStorage.removeItem("adminToken");
          localStorage.removeItem("adminData");
          router.replace("/admin/login");
          return;
        }

        setCheckingAuth(false);
      } catch {
        setError("Unable to verify admin account. Please try again.");
        setCheckingAuth(false);
      }
    };

    verifyAdmin();
  }, [router]);

  // Clean up image preview URLs
  useEffect(() => {
    return () => {
      previews.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [previews]);

  // Handle image selection
  const handleImageChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const selectedFiles = Array.from(e.target.files || []);

    if (!selectedFiles.length) return;

    setError("");

    const validFiles = selectedFiles.filter((file) => {
      if (!file.type.startsWith("image/")) {
        setError("Please select valid image files.");
        return false;
      }

      if (file.size > 5 * 1024 * 1024) {
        setError("Each image must be smaller than 5 MB.");
        return false;
      }

      return true;
    });

    const remainingSlots = 5 - images.length;
    const filesToAdd = validFiles.slice(0, remainingSlots);

    if (validFiles.length > remainingSlots) {
      setError("You can upload a maximum of 5 images.");
    }

    setImages((prev) => [...prev, ...filesToAdd]);

    const newPreviews = filesToAdd.map((file) =>
      URL.createObjectURL(file)
    );

    setPreviews((prev) => [...prev, ...newPreviews]);

    e.target.value = "";
  };

  // Remove selected image
  const removeImage = (index: number) => {
    URL.revokeObjectURL(previews[index]);

    setImages((prev) => prev.filter((_, i) => i !== index));
    setPreviews((prev) => prev.filter((_, i) => i !== index));
  };

  // Submit product
  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const token = localStorage.getItem("adminToken");

    if (!token) {
      router.replace("/admin/login");
      return;
    }

    if (!name.trim() || !category.trim() || !description.trim()) {
      setError("Please fill all required fields.");
      return;
    }

    const formData = new FormData();

    formData.append("name", name.trim());
    formData.append("category", category.trim());
    formData.append("description", description.trim());
    formData.append("shortDescription", shortDescription.trim());
    formData.append("composition", composition.trim());
    formData.append("packaging", packaging.trim());
    formData.append("manufacturer", manufacturer.trim());
    formData.append("featured", String(featured));

    images.forEach((image) => {
      formData.append("images", image);
    });

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/products`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Product creation failed.");
      }

      setSuccess("Product created successfully!");

      // Clear form after successful creation
      setName("");
      setCategory("");
      setDescription("");
      setShortDescription("");
      setComposition("");
      setPackaging("");
      setManufacturer("");
      setFeatured(false);

      previews.forEach((url) => URL.revokeObjectURL(url));
      setImages([]);
      setPreviews([]);

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (checkingAuth) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-100">
        <div className="text-center">
          <Loader2 className="mx-auto animate-spin text-blue-600" size={35} />
          <p className="mt-3 text-sm text-slate-600">
            Verifying admin account...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F4F7FB]">

      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white px-5 py-4 shadow-sm sm:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-extrabold text-[#102B50]">
              VELNORA <span className="text-blue-600">IMPEX</span>
            </h1>
            <p className="text-xs text-slate-500">
              Admin Management Panel
            </p>
          </div>

          <Link
            href="/admin/dashboard"
            className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
          >
            <ArrowLeft size={17} />
            <span className="hidden sm:inline">Dashboard</span>
          </Link>
        </div>
      </header>

      {/* Content */}
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8">

        {/* Page Heading */}
        <div className="mb-8">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
              <Package size={25} />
            </div>

            <div>
              <h2 className="text-2xl font-extrabold text-slate-800">
                Add New Product
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Add a new product to your Velnora Impex catalogue.
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-7">

          {/* Product Details */}
          <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-8">
            <div className="mb-7 border-b border-slate-100 pb-5">
              <h3 className="text-lg font-bold text-slate-800">
                Product Information
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Enter the basic product details.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

              {/* Product Name */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Product Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter product name"
                  required
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Category */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Category <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="e.g. Pharmaceuticals"
                  required
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Short Description */}
              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Short Description
                </label>
                <input
                  type="text"
                  value={shortDescription}
                  onChange={(e) => setShortDescription(e.target.value)}
                  placeholder="Write a short product summary"
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Description */}
              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Full Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Enter complete product description..."
                  rows={5}
                  required
                  className="w-full resize-y rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Composition */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Composition
                </label>
                <input
                  type="text"
                  value={composition}
                  onChange={(e) => setComposition(e.target.value)}
                  placeholder="Enter composition"
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Packaging */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Packaging
                </label>
                <input
                  type="text"
                  value={packaging}
                  onChange={(e) => setPackaging(e.target.value)}
                  placeholder="e.g. 10 Tablets"
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Manufacturer */}
              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Manufacturer
                </label>
                <input
                  type="text"
                  value={manufacturer}
                  onChange={(e) => setManufacturer(e.target.value)}
                  placeholder="Enter manufacturer name"
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>
          </section>

          {/* Product Images */}
          <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-8">
            <div className="mb-6">
              <h3 className="text-lg font-bold text-slate-800">
                Product Images
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Upload up to 5 images. Maximum 5 MB per image.
              </p>
            </div>

            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-blue-200 bg-blue-50/50 px-5 py-10 text-center transition hover:border-blue-500 hover:bg-blue-50">
              <ImagePlus size={38} className="mb-3 text-blue-600" />

              <span className="font-bold text-slate-700">
                Click to upload product images
              </span>

              <span className="mt-2 text-xs text-slate-500">
                PNG, JPG, WEBP supported · Maximum 5 images
              </span>

              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageChange}
                disabled={images.length >= 5}
                className="hidden"
              />
            </label>

            {previews.length > 0 && (
              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                {previews.map((preview, index) => (
                  <div
                    key={preview}
                    className="group relative overflow-hidden rounded-xl border border-slate-200"
                  >
                    <img
                      src={preview}
                      alt={`Product preview ${index + 1}`}
                      className="h-36 w-full object-cover"
                    />

                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute right-2 top-2 rounded-full bg-red-500 p-1.5 text-white opacity-100 transition hover:bg-red-600"
                      aria-label="Remove image"
                    >
                      <X size={16} />
                    </button>

                    <div className="bg-white px-2 py-2 text-center text-xs text-slate-500">
                      Image {index + 1}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <p className="mt-4 text-xs text-slate-500">
              Selected images: {images.length}/5
            </p>
          </section>

          {/* Featured Product */}
          <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-8">
            <h3 className="text-lg font-bold text-slate-800">
              Product Visibility
            </h3>

            <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-4 transition hover:bg-slate-50">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="mt-1 h-4 w-4 accent-blue-600"
              />

              <div>
                <span className="flex items-center gap-2 text-sm font-bold text-slate-800">
                  <Star size={17} className="text-amber-500" />
                  Mark as Featured Product
                </span>

                <p className="mt-1 text-xs text-slate-500">
                  Featured products can be highlighted on your website.
                </p>
              </div>
            </label>
          </section>

          {/* Messages */}
          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-600"
            >
              {error}
            </div>
          )}

          {success && (
            <div
              role="status"
              className="rounded-xl border border-green-200 bg-green-50 px-5 py-4 text-sm font-semibold text-green-700"
            >
              {success}
            </div>
          )}

          {/* Submit Actions */}
          <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
            <Link
              href="/admin/dashboard"
              className="flex items-center justify-center rounded-lg border border-slate-300 px-7 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-100"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center gap-2 rounded-lg bg-[#0862C5] px-8 py-3 text-sm font-bold text-white shadow-md transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Uploading Product...
                </>
              ) : (
                <>
                  <Save size={18} />
                  Save Product
                </>
              )}
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 pb-4 text-xs text-slate-400">
            <ShieldCheck size={15} />
            Secure Admin Product Management
          </div>
        </form>
      </div>
    </main>
  );
}
