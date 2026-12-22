import { business } from "@/lib/site-data";

export function RentalFAQs() {
  return (
    <section id="faq" className="bg-gray-50 py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-5">
        <h2 className="mb-8 text-center font-display text-2xl font-bold text-ink sm:text-3xl">
          Car rental FAQs
        </h2>
        <div className="divide-y rounded-2xl border bg-white px-5 sm:px-8 [&_summary]:cursor-pointer [&_summary]:py-5 [&_summary]:font-bold [&_p]:pb-5 [&_p]:leading-7 [&_a]:underline">
          <details>
            <summary>How much does a self-drive car cost in Jadcherla?</summary>
            <p>
              Rates depend on the car, rental duration and distance.{" "}
              <a href="/services/self-drive-car-rentals">Compare 12-hour and 24-hour prices</a> and
              check the included kilometres before booking.
            </p>
          </details>
          <details>
            <summary>How do I check availability for my dates?</summary>
            <p>
              <a href="#cars">Choose a car</a> and select Book Now. Enter your pickup and return
              dates and times, then send the enquiry on WhatsApp. RK Travels will confirm
              availability and the rental rate.
            </p>
          </details>
          <details>
            <summary>How many seats do the Innova Crysta and Thar have?</summary>
            <p>
              The Toyota Innova Crysta 2.4 G 7 seats seven. The Mahindra Thar 2X4 seats four. Both
              run on diesel. Ask for a quote for your travel dates.
            </p>
          </details>
          <details>
            <summary>What documents do I need for a self-drive rental?</summary>
            <p>
              Bring a valid driving licence and Aadhaar card. Read the{" "}
              <a href="#rules-regulations">rental rules in English or Telugu</a> before booking.
            </p>
          </details>
          <details>
            <summary>Where is RK Travels in Jadcherla?</summary>
            <p>
              <a href={business.mapsUrl}>{business.address}</a>. Call{" "}
              <a href={business.phoneHref}>{business.phone}</a> to discuss pickup or request a
              driver.
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}
