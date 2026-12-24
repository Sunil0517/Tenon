export interface StaticFaqItem {
  question: string;
  answer: string;
}

export interface FaqListDefaultProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  items?: StaticFaqItem[];
  contactLabel?: string;
  contactHref?: string;
  className?: string;
}

const DEFAULT_ITEMS: StaticFaqItem[] = [
  {
    question: "How is billing calculated for growing teams?",
    answer:
      "You pay only for active editor seats. Viewers, reviewers, and stakeholder accounts are always free across every plan tier.",
  },
  {
    question: "Can we switch between monthly and annual plans?",
    answer:
      "Yes. Upgrade, downgrade, or move to annual billing anytime directly from workspace settings. Any unused balance is prorated automatically.",
  },
  {
    question: "Where is our workspace data stored?",
    answer:
      "Production data is encrypted at rest and hosted in regional clusters across the US and EU. Enterprise plans support dedicated single-tenant residency.",
  },
  {
    question: "Do you offer open-source or educational discounts?",
    answer:
      "Qualifying open-source maintainers, non-profits, and university classrooms receive full Pro access at no cost after a quick verification review.",
  },
  {
    question: "What happens if we export and cancel?",
    answer:
      "You can export all schemas, assets, and audit logs as clean JSON or Markdown anytime. Workspaces remain accessible in read-only mode through the billing cycle.",
  },
  {
    question: "How responsive is technical support?",
    answer:
      "Standard plans include email support with next-business-day replies. Pro and Enterprise teams get prioritized channels and live engineering office hours.",
  },
];

export function FaqListDefault({
  eyebrow = "FAQ",
  heading = "Everything teams ask before switching",
  description = "Clear, scannable answers with zero hidden toggles—built as a zero-JavaScript Server Component.",
  items = DEFAULT_ITEMS,
  contactLabel = "Still have a question? Reach support",
  contactHref = "#contact",
  className = "",
}: FaqListDefaultProps) {
  return (
    <section
      className={`w-full bg-background py-20 text-foreground sm:py-28 ${className}`}
      aria-labelledby="faq-list-heading"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col gap-4 border-b border-border pb-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-brand">
              {eyebrow}
            </p>
            <h2
              id="faq-list-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
            >
              {heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {description}
            </p>
          </div>
          <a
            href={contactHref}
            className="inline-flex shrink-0 items-center text-sm font-medium text-brand underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
          >
            {contactLabel}
          </a>
        </div>

        <dl className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {items.map((item) => (
            <div key={item.question} className="border-t border-border/70 pt-6">
              <dt className="text-base font-semibold leading-snug text-foreground">
                {item.question}
              </dt>
              <dd className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                {item.answer}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default FaqListDefault;
