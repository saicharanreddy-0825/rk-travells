import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Fleet } from "@/components/Fleet";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { Services } from "@/components/Services";
import { Reviews } from "@/components/Reviews";
import { About } from "@/components/About";
import { RulesAndRegulations } from "@/components/RulesAndRegulations";
import { ContactCTA } from "@/components/ContactCTA";
import { Footer } from "@/components/Footer";

import { FloatingCTAs } from "@/components/FloatingCTAs";

import { business, vehicles } from "@/lib/site-data";
import { RentalFAQs } from "@/components/RentalFAQs";

import { siteUrl, carPath } from "@/lib/rentals";
const logo = siteUrl + "rk-travels.jpeg";
const title = "Self-Drive Cars in Jadcherla | RK Travels Car Rentals";
const description =
  "Compare self-drive cars in Jadcherla, Telangana, from hatchbacks to the Innova Crysta and Thar. Enquire on WhatsApp for local or outstation trips.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:site_name", content: business.name },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: siteUrl },
      { property: "og:image", content: logo },
      { property: "og:image:alt", content: "RK Travels logo" },
      { property: "og:locale", content: "en_IN" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: logo },
    ],
    links: [{ rel: "canonical", href: siteUrl }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "ItemList",
              "@id": siteUrl + "#cars",
              name: "Self-drive cars in Jadcherla",
              numberOfItems: vehicles.length,
              itemListElement: vehicles.map((vehicle, index) => ({
                "@type": "ListItem",
                position: index + 1,
                item: {
                  "@type": "Car",
                  name: vehicle.name,
                  url: new URL(carPath(vehicle), siteUrl).href,
                  image: new URL(vehicle.image, siteUrl).href,
                  fuelType: vehicle.fuel,
                  vehicleSeatingCapacity: vehicle.seats ? parseInt(vehicle.seats, 10) : undefined,
                },
              })),
            },
            {
              "@type": "AutoRental",
              "@id": siteUrl + "#organization",
              name: "RK Travels & Self-Drive Cars",
              alternateName: "RK SELF DRIVE CARS",
              url: siteUrl,
              logo: logo,
              image: logo,
              telephone: business.phoneHref.slice(4),
              email: business.email,
              hasMap: business.mapsUrl,
              areaServed: business.area,

              address: {
                "@type": "PostalAddress",
                streetAddress: "Road No. 03, Vijay Nagar Colony",
                addressLocality: "Jadcherla",
                addressRegion: "Telangana",
                addressCountry: "IN",
              },
              openingHoursSpecification: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                  "Sunday",
                ],
                opens: "00:00",
                closes: "23:59",
              },
              makesOffer: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Self-Drive Cars",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Outstation Travel",
                  },
                },
              ],
            },
            {
              "@type": "WebSite",
              "@id": siteUrl + "#website",
              url: siteUrl,
              name: "RK Travels & Self-Drive Cars",
              description,
              publisher: {
                "@id": siteUrl + "#organization",
              },
              inLanguage: "en-IN",
            },
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans scroll-smooth relative overflow-x-hidden">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[110] focus:bg-white focus:p-3"
      >
        Skip to main content
      </a>
      <Navbar />

      <main id="main">
        <Hero />
        <Fleet />
        <WhyChooseUs />
        <Services />
        <Reviews />
        <About />
        <RulesAndRegulations />
        <RentalFAQs />
        <ContactCTA />
      </main>

      <Footer />
      <FloatingCTAs />
    </div>
  );
}
