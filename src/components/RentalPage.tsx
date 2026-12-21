import type { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { business } from "@/lib/site-data";

export function RentalPage({ car, children }: { car?: boolean; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 text-ink">
      <Navbar />
      <main className="mx-auto max-w-6xl px-5 pt-24 pb-16 md:pt-32">
        <nav aria-label="Breadcrumb" className="mb-6 flex gap-3 text-sm font-semibold">
          <a href="/">RK Travels</a>
          <span aria-hidden="true">/</span>
          <a className="text-orange-700" href={car ? "/#cars" : "/#services"}>
            {car ? "All cars" : "All services"}
          </a>
        </nav>
        {children}
        <div className="mt-8 flex flex-wrap gap-6 text-sm font-semibold underline underline-offset-4">
          <a href="/#rules-regulations">Rental rules</a>
          <a href={business.mapsUrl}>Find RK Travels in Jadcherla</a>
          <a href={business.phoneHref}>Call {business.phone}</a>
        </div>
      </main>
      <Footer />
    </div>
  );
}
