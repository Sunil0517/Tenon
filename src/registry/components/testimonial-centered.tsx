export interface TestimonialCenteredProps {
  quote?: string;
  author?: string;
  role?: string;
  company?: string;
  avatarSrc?: string;
  logoSrc?: string;
  logoAlt?: string;
  className?: string;
}

export function TestimonialCentered({
  quote = "Switching our marketing and product interfaces onto one disciplined component baseline saved months of visual drift. Our engineers ship faster, and every page finally reads like it came from the same studio.",
  author = "Elena Kowalski",
  role = "VP of Design",
  company = "Kestrel",
  avatarSrc = "/media/avatars/avatar-10.webp",
  logoSrc = "/media/logos/kestrel.svg",
  logoAlt = "Kestrel",
  className = "",
}: TestimonialCenteredProps) {
  return (
    <section
      className={`bg-background py-24 sm:py-32 ${className}`}
      aria-label="Featured customer testimonial"
    >
      <div className="mx-auto max-w-3xl px-6 text-center">
        <div
          className="mb-8 flex justify-center text-muted-foreground/25 select-none"
          aria-hidden="true"
        >
          <svg
            width="52"
            height="40"
            viewBox="0 0 52 40"
            fill="currentColor"
            className="h-10 w-13"
          >
            <path d="M13.2 40C5.9 40 0 34.4 0 26.1 0 15.2 7.6 5.9 20.3 0l2.8 5.2C14.7 9.4 10.7 14.3 10.1 19.6c1-.3 2.1-.5 3.3-.5 6.4 0 10.9 4.5 10.9 10.4 0 6.1-4.8 10.5-11.1 10.5Zm27.5 0c-7.3 0-13.2-5.6-13.2-13.9 0-10.9 7.6-20.2 20.3-26.1l2.8 5.2C42.2 9.4 38.2 14.3 37.6 19.6c1-.3 2.1-.5 3.3-.5 6.4 0 10.9 4.5 10.9 10.4 0 6.1-4.8 10.5-11.1 10.5Z" />
          </svg>
        </div>

        <figure>
          <blockquote className="text-balance text-2xl font-medium leading-[1.45] tracking-tight text-foreground sm:text-3xl">
            {quote}
          </blockquote>

          <figcaption className="mt-10 flex flex-col items-center gap-6">
            <div className="flex items-center gap-3.5">
              <img
                src={avatarSrc}
                alt={author}
                className="h-12 w-12 rounded-full object-cover ring-1 ring-border"
              />
              <div className="text-left">
                <div className="text-sm font-semibold text-foreground">
                  {author}
                </div>
                <div className="text-sm text-muted-foreground">
                  {role}, {company}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <span className="h-px w-10 bg-border" aria-hidden="true" />
              <img
                src={logoSrc}
                alt={logoAlt}
                className="h-6 w-auto opacity-75 grayscale transition-opacity hover:opacity-100 dark:invert"
              />
              <span className="h-px w-10 bg-border" aria-hidden="true" />
            </div>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export default TestimonialCentered;
