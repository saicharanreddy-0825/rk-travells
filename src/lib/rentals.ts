import { business, vehicles, type Vehicle } from "./site-data";

export const siteUrl = "https://www.rktravelsonline.in/";
export const services = [
  {
    slug: "self-drive-car-rentals",
    name: "Self-Drive Car Rentals",
    description:
      "Drive yourself around Jadcherla or plan a longer trip. Compare rental periods and kilometre limits before choosing your car.",
    tip: "Bring a valid driving licence and Aadhaar card. Check the rental rules before pickup.",
    categories: [],
  },
  {
    slug: "car-rentals",
    name: "Car Rentals",
    description:
      "Rent a car in Jadcherla for a local appointment, a day of errands or a longer journey. Ask about a driver if you prefer not to drive.",
    tip: "Tell us whether you need a driver, where you want to start and when you plan to return.",
    categories: [],
  },
  {
    slug: "suv-rentals",
    name: "SUV Rentals",
    description:
      "Compare the four-seat diesel Mahindra Thar 2X4 with five-seat petrol compact SUVs for trips from Jadcherla.",
    tip: "Include your passenger count and luggage needs so we can help you choose between the Thar and a compact SUV.",
    categories: ["SUV", "Compact SUV"],
  },
  {
    slug: "sedan-rentals",
    name: "Sedan Rentals",
    description:
      "Choose a five-seat Toyota Etios diesel sedan for travel in and around Jadcherla. Compare the 12-hour and 24-hour packages.",
    tip: "Estimate the full round-trip distance to compare the 150 km and 300 km limits.",
    categories: ["Sedan"],
  },
  {
    slug: "hatchback-rentals",
    name: "Hatchback Rentals",
    description:
      "Explore five-seat Maruti Suzuki Baleno hatchbacks for local journeys in Jadcherla. Compare petrol and CNG / petrol options.",
    tip: "Mention your preferred fuel type and expected driving distance when asking about availability.",
    categories: ["Hatchback"],
  },
  {
    slug: "outstation-travel",
    name: "Outstation Travel",
    description:
      "Plan a journey from Jadcherla to another town or city. Discuss your route, stops and return time with RK Travels before booking.",
    tip: "Share your destination, intermediate stops and travel dates. Ask about the kilometre limit and extra distance charges.",
    categories: [],
  },
  {
    slug: "family-travel",
    name: "Family Travel",
    description:
      "Compare seven-seat options for family trips from Jadcherla, including the Maruti Suzuki Ertiga and Toyota Innova Crysta.",
    tip: "Tell us how many people are travelling and how much luggage you plan to carry.",
    categories: ["MUV"],
  },
  {
    slug: "pickup-and-drop",
    name: "Pickup & Drop",
    description:
      "Arrange a pickup or drop in Jadcherla. Share both addresses with RK Travels to check timing and get a fare for your route.",
    tip: "Include the pickup landmark, drop address, date, time and number of passengers.",
    categories: [],
  },
];

export const carLabel = (v: Vehicle) =>
  v.id.startsWith("etios-")
    ? v.name + " " + v.id.slice(-1)
    : ["Maruti Suzuki Baleno", "Maruti Suzuki Ertiga"].includes(v.name)
      ? v.name + " " + v.fuel
      : v.name;
export const carSlug = (v: Vehicle) =>
  [v.name, v.fuel]
    .join("-")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-") + (v.id.startsWith("etios-") ? "-" + v.id.slice(-1) : "");
export const carPath = (v: Vehicle) => "/cars/" + carSlug(v);
export const servicePath = (s: (typeof services)[number]) => "/services/" + s.slug;
export const carsFor = (s: (typeof services)[number]) =>
  vehicles.filter((v) => !s.categories.length || s.categories.includes(v.category));
export function rentalHead(path: string, name: string, description: string, car?: Vehicle) {
  const url = new URL(path, siteUrl).href;
  const image = new URL(car?.image ?? "/rk-travels.jpeg", siteUrl).href;
  const title = name + " in Jadcherla | " + business.shortName;
  const item = car
    ? {
        "@type": "Car",
        name: carLabel(car),
        identifier: car.id,
        fuelType: car.fuel,
        vehicleSeatingCapacity: car.seats ? parseInt(car.seats, 10) : undefined,
      }
    : {
        "@type": "Service",
        name,
        serviceType: name,
        areaServed: business.area,
        provider: {
          "@type": "AutoRental",
          "@id": siteUrl + "#organization",
          name: business.name,
          url: siteUrl,
          telephone: business.phoneHref.slice(4),
        },
      };
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            { ...item, url, image, description },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: business.shortName, item: siteUrl },
                { "@type": "ListItem", position: 2, name, item: url },
              ],
            },
          ],
        }),
      },
    ],
  };
}
