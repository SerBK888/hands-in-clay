import { Badge } from "@/components/ui/badge";

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/place/Ruke+u+glini/@43.0310701,17.0273155,17z/data=!3m1!4b1!4m6!3m5!1s0x134a5bd8b1147fd9:0x64b94a7abd85da46!8m2!3d43.0310701!4d17.0273155!16s%2Fg%2F11zbnkf31y";

const reviews = [
  {
    name: "Maja Skorić",
    text: "We had such a wonderful experience at Ruke u glini in Lovište! I came with my daughter for a workshop, and it was truly a special experience for both of us. The atmosphere was warm, creative, and welcoming — the perfect way to spend quality time together.",
  },
  {
    name: "Edina Skapurevic",
    text: "Great experience in a great surroundings with a wonderful teacher. I would recommend it to everyone visiting Lovište.",
  },
  {
    name: "Damira Bonkovic",
    text: "A wonderful experience at the pottery workshop! We made handprints and footprints of our babies — a memory that will be special forever. The owners are wonderful, creative people who create a truly warm atmosphere.",
  },
];

function GoogleMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

function Stars({ className }: { className?: string }) {
  return (
    <div className={className} aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className="h-3.5 w-3.5 fill-amber-400"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export function ReviewsSection() {
  return (
    <section id="reviews" className="px-4 pt-8 pb-16 sm:px-6 md:pt-10 md:pb-24 lg:pt-12 lg:pb-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center md:mb-14">
          <Badge
            variant="secondary"
            className="mb-4 bg-terracotta/15 text-terracotta border-terracotta/25"
          >
            Reviews
          </Badge>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl lg:text-5xl">
            What People Say
          </h2>

          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-3 rounded-xl border border-white/10 bg-black/40 px-4 py-3 backdrop-blur-md transition-colors hover:border-terracotta/30"
          >
            <GoogleMark className="h-6 w-6 shrink-0" />
            <div className="flex flex-col items-start gap-0.5 text-left">
              <div className="flex items-center gap-2">
                <Stars className="flex items-center gap-0.5" />
                <span className="text-sm font-semibold text-foreground">5.0</span>
              </div>
              <span className="text-xs text-muted-foreground">
                Google · 13 reviews
              </span>
            </div>
          </a>
        </div>

        <div className="grid gap-5 sm:gap-6 md:grid-cols-3">
          {reviews.map((review, index) => (
            <article
              key={review.name}
              className="flex flex-col justify-between rounded-xl border border-white/10 bg-black/40 p-6 backdrop-blur-md animate-fade-in-up sm:p-7"
              style={{ animationDelay: `${index * 0.12}s` }}
            >
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">
                &ldquo;{review.text}&rdquo;
              </p>
              <footer className="mt-8">
                <p className="text-sm font-semibold text-foreground">
                  {review.name}
                </p>
              </footer>
            </article>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-terracotta hover:underline"
          >
            Read all reviews on Google
          </a>
        </div>
      </div>
    </section>
  );
}
