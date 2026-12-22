import { ArrowUpRight, MapPin, MessageCircle, Star } from "lucide-react";
import { business } from "@/lib/site-data";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";

// Manual snapshot of the RK SELF DRIVE CARS Google listing. Preserve reviewers' wording.
const placeId = "ChIJd6MEZgAxyjsRzJwOWScXVWU";
const reviews = [
  { name: "MAREDI Bala krishna", stars: 5, text: "Comfortable cars and best price" },
  {
    name: "Mohammed Arshad",
    stars: 5,
    text: "Comfort and Best price and good condition cars very helpful person",
  },
  { name: "Uday Kiran", stars: 5, text: "Comfort journey" },
  {
    name: "Arshad MD",
    stars: 5,
    text: "Very good cars good condition and Best maileg and owner is very good",
  },
  { name: "Junjare Prabhakar", stars: 5, text: "Best price" },
];

export function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-5">
        <div className="rounded-3xl border border-orange-100 bg-orange-50/60 p-4 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <p className="mb-2 flex items-center gap-2 text-sm font-bold text-orange-800">
                <MapPin aria-hidden="true" className="size-4" /> RK Travels · Jadcherla
              </p>
              <h2
                id="reviews-title"
                className="font-display text-2xl font-bold text-ink sm:text-4xl"
              >
                Google Reviews
              </h2>
            </div>
            <a
              href={`https://search.google.com/local/reviews?placeid=${placeId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-ink group"
              aria-label="Rated 4.9 out of 5. Read 63 reviews on Google"
            >
              <span className="text-3xl font-bold font-display">4.9</span>
              <Star aria-hidden="true" className="size-6 fill-amber-400 text-amber-400" />
              <span className="ml-1 text-sm font-semibold underline underline-offset-4 group-hover:text-orange-800">
                63 reviews
              </span>
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </div>
          <Carousel
            opts={{ align: "start", loop: true }}
            aria-label="Selected Google customer reviews"
          >
            <CarouselContent>
              {reviews.map(({ name, stars, text }, index) => (
                <CarouselItem
                  key={name}
                  aria-label={`${index + 1} of ${reviews.length}`}
                  className="md:basis-1/2 lg:basis-1/3"
                >
                  <figure className="h-full rounded-2xl bg-white border border-orange-100 p-5 sm:p-6">
                    <figcaption className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="grid size-10 shrink-0 place-items-center rounded-full bg-orange-100 text-orange-900 font-bold"
                      >
                        {name
                          .split(" ")
                          .slice(0, 2)
                          .map((word) => word[0])
                          .join("")}
                      </span>
                      <div>
                        <p className="font-bold text-ink">{name}</p>
                        <div
                          role="img"
                          aria-label={`${stars} out of 5 stars`}
                          className="flex gap-0.5 mt-1"
                        >
                          {Array.from({ length: stars }, (_, i) => (
                            <Star
                              key={i}
                              aria-hidden="true"
                              className="size-4 fill-amber-400 text-amber-400"
                            />
                          ))}
                        </div>
                      </div>
                    </figcaption>
                    <blockquote className="mt-4 leading-relaxed text-slate-700">
                      “{text}”
                    </blockquote>
                  </figure>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="mt-5 flex items-center justify-center sm:justify-start gap-3">
              <CarouselPrevious
                aria-label="Previous review"
                className="static size-11 translate-y-0 bg-white"
              />
              <CarouselNext
                aria-label="Next review"
                className="static size-11 translate-y-0 bg-ink text-white hover:bg-orange-700 hover:text-white"
              />
            </div>
          </Carousel>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-4 lg:justify-end lg:-mt-11 lg:relative lg:w-fit lg:ml-auto">
            <a
              href={`https://search.google.com/local/writereview?placeid=${placeId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-ink px-4 text-sm font-bold text-white hover:bg-slate-800"
            >
              Write a Google review <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
            <a
              href={business.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-center text-sm font-semibold text-green-800 hover:underline"
            >
              <MessageCircle aria-hidden="true" className="size-4 shrink-0" /> Private feedback on
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
