import { createFileRoute, notFound } from "@tanstack/react-router";
import { RentalPage } from "@/components/RentalPage";
import { business } from "@/lib/site-data";
import { carPath, carLabel, carsFor, services, servicePath, rentalHead } from "@/lib/rentals";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = services.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return service;
  },
  head: ({ loaderData: s }) => (s ? rentalHead(servicePath(s), s.name, s.description) : {}),
  component: ServicePage,
});
function ServicePage() {
  const s = Route.useLoaderData();
  const selfDrive = s.slug === "self-drive-car-rentals";
  const message = `Hello RK Travels, I would like to book ${s.name} in Jadcherla. Please confirm the rate and availability.\nDate and time: \nPickup: \nDestination: \nPassengers: `;
  return (
    <RentalPage>
      <article className="grid md:grid-cols-5 gap-8 p-6 md:p-10 rounded-3xl bg-white shadow-sm">
        <div className="md:col-span-3">
          <h1 className="text-3xl md:text-4xl font-bold">
            {s.name} <span className="text-primary">in Jadcherla</span>
          </h1>
          <p className="text-lg mt-5 leading-relaxed">{s.description}</p>
        </div>
        <div className="md:col-span-2 rounded-2xl bg-orange-50 p-5">
          <h2 className="text-xl font-bold">Plan your trip</h2>
          <p className="my-4">{s.tip}</p>
          <a
            className="block rounded-xl text-center bg-primary text-white font-bold py-4 hover:bg-orange-600"
            href={business.whatsapp + "?text=" + encodeURIComponent(message)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Book on WhatsApp
          </a>
        </div>
      </article>
      <h2 className="mt-10 mb-5 text-2xl font-bold">
        {selfDrive ? "Compare self-drive rental prices" : "Explore cars for your trip"}
      </h2>
      {selfDrive && (
        <p className="mb-5 max-w-3xl text-slate-700">
          Compare the same two packages across cars. Some cars also offer 300 km in 12 hours. Select
          a car for all options and confirm the price and pickup time with RK Travels.
        </p>
      )}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {carsFor(s).map((v) => (
          <a
            key={v.id}
            href={carPath(v)}
            className="rounded-2xl bg-white p-5 border hover:border-primary"
          >
            <img src={v.image} alt="" loading="lazy" className="w-full h-44 object-contain" />
            <h3 className="font-bold text-lg mt-4">{carLabel(v)}</h3>
            <p className="text-sm text-orange-800 mt-1">
              {v.seats} · {v.fuel}
            </p>
            {selfDrive && (
              <dl className="mt-4 space-y-2 border-t pt-4 text-sm">
                <div className="flex justify-between gap-2">
                  <dt>12 hours · 150 km</dt>
                  <dd className="font-bold">{v.price12h150km ?? "Enquire"}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt>24 hours · 300 km</dt>
                  <dd className="font-bold">{v.price24h300km ?? "Enquire"}</dd>
                </div>
              </dl>
            )}
          </a>
        ))}
      </div>
    </RentalPage>
  );
}
