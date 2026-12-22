import { KilometreRates } from "@/components/KilometreRates";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { BookingModal } from "@/components/BookingModal";
import { RentalPage } from "@/components/RentalPage";
import { vehicles, type Vehicle } from "@/lib/site-data";
import {
  carPath,
  carSlug,
  carLabel,
  carsFor,
  services,
  servicePath,
  rentalHead,
} from "@/lib/rentals";

function summary(v: Vehicle) {
  return `Rent the ${carLabel(v)} in Jadcherla. ${v.category} · ${v.seats} · ${v.fuel}. ${v.price12h150km ? "12 hours / 150 km from " + v.price12h150km + "." : "Request a quote for your dates."} Check availability on WhatsApp.`;
}
export const Route = createFileRoute("/cars/$slug")({
  loader: ({ params }) => {
    const car = vehicles.find((v) => carSlug(v) === params.slug);
    if (!car) throw notFound();
    return car;
  },
  head: ({ loaderData: v }) =>
    v ? rentalHead(carPath(v), carLabel(v) + " Rental", summary(v), v) : {},
  component: CarPage,
});
function CarPage() {
  const v = Route.useLoaderData();
  const [open, setOpen] = useState(false);
  const plans = [
    ["12 hours · 150 km", v.price12h150km],
    ["12 hours · 300 km", v.price12h300km],
    ["24 hours · 300 km", v.price24h300km],
  ].filter(([, price]) => price);
  return (
    <RentalPage car>
      <article className="grid md:grid-cols-2 rounded-3xl bg-white shadow-sm overflow-hidden">
        <div className="flex items-center justify-center p-6 bg-gray-100">
          <img
            src={v.image}
            alt={carLabel(v)}
            fetchPriority="high"
            className="w-full h-64 md:h-[28rem] object-contain mix-blend-multiply"
          />
        </div>
        <div className="p-6 md:p-10">
          <p className="text-orange-700 text-sm font-bold">{v.category} · Jadcherla, Telangana</p>
          <h1 className="mt-3 text-3xl md:text-4xl font-bold">{carLabel(v)}</h1>
          <div className="flex flex-wrap gap-2 my-5">
            {[v.seats, v.fuel, v.transmission && "Transmission: " + v.transmission].map((spec) => (
              <span
                key={spec}
                className="rounded-full bg-orange-50 text-orange-800 px-3 py-2 text-xs font-semibold"
              >
                {spec}
              </span>
            ))}
          </div>
          <h2 className="text-xl font-bold mb-3">Self-drive rental rates</h2>
          {v.price12h150km ? (
            <dl>
              {plans.map(([plan, price]) => (
                <div key={plan} className="flex justify-between border-b py-3">
                  <dt>{plan}</dt>
                  <dd className="font-bold">{price}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p>Share your dates and expected distance for a quote.</p>
          )}
          <KilometreRates rates={v.perKm} />
          <p className="text-sm text-muted-foreground my-5">
            RK Travels will confirm the rate and availability for your pickup and return times.
          </p>
          <button
            onClick={() => setOpen(true)}
            className="w-full rounded-xl bg-primary py-4 font-bold text-white hover:bg-orange-600"
          >
            Book on WhatsApp
          </button>
        </div>
      </article>
      <h2 className="mt-10 mb-4 text-xl font-bold">Related rental services</h2>
      <div className="flex flex-wrap gap-3">
        {services
          .filter(
            (s) =>
              carsFor(s).some((car) => car.id === v.id) &&
              (s.categories.length || s.slug === "self-drive-car-rentals"),
          )
          .map((s) => (
            <a
              key={s.slug}
              href={servicePath(s)}
              className="rounded-xl border bg-white p-4 font-semibold hover:text-primary"
            >
              {s.name}
            </a>
          ))}
      </div>
      {open && <BookingModal vehicle={v} onClose={() => setOpen(false)} />}
    </RentalPage>
  );
}
