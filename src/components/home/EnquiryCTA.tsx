
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";

const CONTACT_NUMBER = "9579490545";

export default function EnquiryCTA() {
  const whatsappLink = `https://wa.me/91${CONTACT_NUMBER}?text=${encodeURIComponent(
    "Hello Velnora Impex, I would like to enquire about your products."
  )}`;

  return (
    <section className="relative overflow-hidden bg-[#102B50] px-5 py-20 sm:px-8 lg:py-24">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />

      <div className="relative mx-auto max-w-5xl text-center">
        <span className="mb-5 inline-flex rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold tracking-wide text-blue-100">
          BUSINESS ENQUIRIES
        </span>

        <h2 className="mx-auto max-w-3xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
          Looking for a Reliable
          <span className="text-cyan-300"> Pharmaceutical Partner?</span>
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-blue-100/80 sm:text-lg">
          Connect with Velnora Impex for product information, business
          enquiries and reliable pharmaceutical supply solutions.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/contact"
            className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-white px-8 py-4 font-bold text-[#102B50] shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-cyan-50 sm:w-auto"
          >
            Send An Enquiry
            <ArrowRight
              size={19}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-3 rounded-xl border border-white/30 bg-white/10 px-8 py-4 font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-white/20 sm:w-auto"
          >
            <MessageCircle size={20} />
            WhatsApp Us
          </a>
        </div>

        <div className="mt-9 flex items-center justify-center gap-2 text-sm text-blue-100/70">
          <Phone size={15} />
          <span>Let's discuss your business requirements</span>
        </div>
      </div>
    </section>
  );
}
