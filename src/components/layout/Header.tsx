
import {
  BadgeCheck,
  Building2,
  Mail,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";

export default function Header() {
  return (
    <header className="w-full border-b border-slate-200 bg-white">
      <div className="mx-auto flex min-h-[62px] max-w-[1440px] items-center justify-between gap-3 px-4 py-2 lg:px-10">

        {/* Brand */}
        <a
          href="/"
          className="flex shrink-0 items-center gap-3"
          aria-label="Velnora Impex Home"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-amber-400 bg-slate-50">
            <Building2 className="h-7 w-7 text-[#173B70]" />
          </div>

          <span className="whitespace-nowrap text-lg font-extrabold tracking-tight text-[#10233F] sm:text-2xl">
            Velnora Impex
          </span>
        </a>

        {/* Company Highlights */}
        <div className="hidden items-center gap-5 xl:flex">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <BadgeCheck className="h-5 w-5 fill-blue-700 text-white" />
            <span>Pharmaceutical Trading</span>
          </div>

          <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <BadgeCheck className="h-5 w-5 fill-blue-700 text-white" />
            <span>Business Enquiries</span>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">

          {/* Trade Ready */}
          <div className="hidden h-12 w-12 shrink-0 flex-col items-center justify-center rounded-full border-2 border-amber-400 bg-yellow-300 text-[9px] font-extrabold leading-tight text-slate-900 sm:flex">
            <ShieldCheck className="mb-0.5 h-4 w-4" />
            <span>TRADE</span>
            <span>READY</span>
          </div>

          {/* Call for Enquiry */}
          <a
            href="tel:+919579490545"
            className="flex items-center gap-2 rounded-lg border border-slate-300 px-2 py-2 transition hover:border-blue-600 hover:bg-blue-50 sm:px-3 sm:py-2.5"
          >
            <PhoneCall className="h-5 w-5 shrink-0 text-blue-700" />

            <span className="flex flex-col">
              <span className="whitespace-nowrap text-[10px] font-bold text-slate-900 sm:text-xs">
                Call for Enquiry
              </span>

              <span className="whitespace-nowrap text-[9px] text-slate-500 sm:text-[10px]">
                9579490545
              </span>
            </span>
          </a>

          {/* Send Email */}
          <a
            href="mailto:info@velnoraimpex.com"
            className="flex items-center gap-2 rounded-lg bg-blue-700 px-3 py-3 text-white transition hover:bg-blue-800 sm:px-5"
          >
            <Mail className="h-5 w-5 shrink-0" />

            <span className="hidden whitespace-nowrap text-sm font-bold sm:inline">
              Send Email
            </span>
          </a>
        </div>
      </div>
    </header>
  );
}
