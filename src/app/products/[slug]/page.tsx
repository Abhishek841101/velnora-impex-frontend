import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Package,
  MessageCircle,
  ShieldCheck,
  Truck,
} from "lucide-react";

export const instant = false;

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ||
  "https://velnora-impex-backend.onrender.com/api"
).replace(/\/+$/, "");
type Product = {
  _id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  shortDescription?: string;
  composition?: string;
  packaging?: string;
  manufacturer?: string;
  images?: {
    url: string;
    publicId?: string;
  }[];
  featured?: boolean;
};

async function getProduct(slug: string): Promise<Product | null> {
  try {
    const response = await fetch(
      `${API_URL}/products/${encodeURIComponent(slug)}`,
      { cache: "no-store" }
    );

    if (!response.ok) return null;

    const data = await response.json();

    if (!data.success) return null;

    return data.product;
  } catch (error) {
    console.error("Product fetch error:", error);
    return null;
  }
}

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[#F5F8FC] px-4">
        <div className="max-w-md text-center">
          <Package size={55} className="mx-auto text-slate-300" />

          <h1 className="mt-5 text-2xl font-extrabold text-[#102B50]">
            Product Not Found
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            This product may be unavailable or the product link may be incorrect.
          </p>

          <Link
            href="/products"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-700 px-6 py-3 text-sm font-bold text-white hover:bg-blue-800"
          >
            <ArrowLeft size={17} />
            Browse Products
          </Link>
        </div>
      </main>
    );
  }

  const whatsappNumber = "9579490545";

  const whatsappMessage = encodeURIComponent(
    `Hello Velnora Impex,

I am interested in this product:

Product: ${product.name}
Category: ${product.category}
Product Link: ${`/products/${product.slug}`}

Please share more details and quotation.

Thank you.`
  );

  const whatsappLink = `https://wa.me/91${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <main className="min-h-screen bg-[#F5F8FC]">

      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl px-4 pt-7 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
          <Link href="/" className="hover:text-blue-700">
            Home
          </Link>

          <span>/</span>

          <Link href="/products" className="hover:text-blue-700">
            Products
          </Link>

          <span>/</span>

          <span className="font-semibold text-[#102B50]">
            {product.name}
          </span>
        </div>
      </div>

      {/* Product Details */}
      <section className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">

          {/* Product Image */}
          <div>
            <div className="relative flex min-h-[350px] items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 sm:min-h-[480px]">

              {product.images?.[0]?.url ? (
                <img
                  src={product.images[0].url}
                  alt={product.name}
                  className="max-h-[430px] w-full object-contain"
                />
              ) : (
                <Package
                  size={100}
                  strokeWidth={1}
                  className="text-blue-200"
                />
              )}

              {product.featured && (
                <span className="absolute left-5 top-5 rounded-full bg-blue-700 px-4 py-2 text-xs font-bold text-white">
                  Featured Product
                </span>
              )}
            </div>

            {/* Image Gallery */}
            {product.images && product.images.length > 1 && (
              <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-5">
                {product.images.slice(1).map((image, index) => (
                  <div
                    key={image.publicId || index}
                    className="flex h-24 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white p-2"
                  >
                    <img
                      src={image.url}
                      alt={`${product.name} ${index + 2}`}
                      className="h-full w-full object-contain"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product Information */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

            <p className="text-xs font-bold uppercase tracking-widest text-blue-700">
              {product.category}
            </p>

            <h1 className="mt-4 text-3xl font-extrabold leading-tight text-[#102B50] sm:text-4xl">
              {product.name}
            </h1>

            {product.shortDescription && (
              <p className="mt-5 text-base leading-7 text-slate-600">
                {product.shortDescription}
              </p>
            )}

            <div className="my-7 border-t border-slate-100" />

            <div className="space-y-5">

              {product.manufacturer && (
                <div>
                  <p className="text-xs font-bold uppercase text-slate-400">
                    Manufacturer
                  </p>
                  <p className="mt-1 font-semibold text-[#102B50]">
                    {product.manufacturer}
                  </p>
                </div>
              )}

              {product.composition && (
                <div>
                  <p className="text-xs font-bold uppercase text-slate-400">
                    Composition
                  </p>
                  <p className="mt-1 text-sm leading-6 text-slate-700">
                    {product.composition}
                  </p>
                </div>
              )}

              {product.packaging && (
                <div>
                  <p className="text-xs font-bold uppercase text-slate-400">
                    Packaging
                  </p>
                  <p className="mt-1 font-semibold text-[#102B50]">
                    {product.packaging}
                  </p>
                </div>
              )}

            </div>

            <div className="my-7 border-t border-slate-100" />

            {/* Enquiry */}
            <div className="rounded-xl bg-[#F1F7FF] p-5">
              <h2 className="text-lg font-extrabold text-[#102B50]">
                Interested in this product?
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Contact our team for product details, availability
                and business quotations.
              </p>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-5 py-4 text-sm font-bold text-white transition hover:bg-green-700"
              >
                <MessageCircle size={19} />
                Enquire on WhatsApp
                <ArrowRight size={17} />
              </a>

              <p className="mt-3 text-center text-xs text-slate-500">
                No online pricing available. Request a quotation.
              </p>
            </div>

          </div>
        </div>

        {/* Description */}
        <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-9">

          <h2 className="text-2xl font-extrabold text-[#102B50]">
            Product Description
          </h2>

          <div className="mt-5 whitespace-pre-line text-sm leading-8 text-slate-600">
            {product.description}
          </div>

        </section>

        {/* Business Information */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">

          <div className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5">
            <ShieldCheck className="shrink-0 text-blue-700" size={28} />
            <div>
              <h3 className="font-bold text-[#102B50]">
                Business Enquiries
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Contact our team for product information and quotations.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5">
            <Truck className="shrink-0 text-blue-700" size={28} />
            <div>
              <h3 className="font-bold text-[#102B50]">
                Product Availability
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Contact us to discuss availability and delivery details.
              </p>
            </div>
          </div>

        </div>

        <div className="mt-9">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-900"
          >
            <ArrowLeft size={17} />
            Back to All Products
          </Link>
        </div>

      </section>
    </main>
  );
}
