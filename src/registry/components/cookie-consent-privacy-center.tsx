"use client";

import { useState } from "react";
import { Shield, Check } from "lucide-react";

interface ConsentToggle {
  id: "essential" | "analytics" | "preferences" | "marketing";
  title: string;
  description: string;
  locked?: boolean;
}

export interface CookieConsentPrivacyCenterProps {
  heading?: string;
  subheading?: string;
}

const CATEGORIES: ConsentToggle[] = [
  { id: "essential", title: "Strictly Necessary", description: "Required for authentication, security, and saving your theme preference.", locked: true },
  { id: "analytics", title: "Performance Analytics", description: "Anonymous page speed and component copy metrics that help us prioritize fixes." },
  { id: "preferences", title: "Workspace Preferences", description: "Remembers editor layout, saved filters, and preferred preview viewport." },
  { id: "marketing", title: "Announcements", description: "Lets us surface relevant release notes and workshop invitations." },
];

export function CookieConsentPrivacyCenter({
  heading = "Privacy & cookie preferences",
  subheading = "Control exactly which browser storage categories stay active. Essential storage cannot be disabled because core navigation depends on it.",
}: CookieConsentPrivacyCenterProps) {
  const [enabled, setEnabled] = useState<Record<ConsentToggle["id"], boolean>>({
    essential: true,
    analytics: true,
    preferences: true,
    marketing: false,
  });
  const [savedNotice, setSavedNotice] = useState(false);

  function toggleCategory(id: ConsentToggle["id"], locked?: boolean) {
    if (locked) return;
    setSavedNotice(false);
    setEnabled((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function applyAll(value: boolean) {
    setEnabled({ essential: true, analytics: value, preferences: value, marketing: value });
    setSavedNotice(true);
  }

  return (
    <section className="flex w-full items-center justify-center bg-background px-6 py-12 text-foreground">
      <div className="w-full max-w-2xl rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
        <div className="flex items-start gap-3 border-b border-border pb-5">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-muted">
            <Shield className="h-5 w-5 text-brand" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-card-foreground">
              {heading}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              {subheading}
            </p>
          </div>
        </div>

        <div className="divide-y divide-border">
          {CATEGORIES.map((cat) => {
            const on = enabled[cat.id];
            return (
              <div key={cat.id} className="flex items-center justify-between gap-4 py-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold text-card-foreground">
                      {cat.title}
                    </h3>
                    {cat.locked ? (
                      <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                        Always active
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {cat.description}
                  </p>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={on}
                  aria-label={`Toggle ${cat.title}`}
                  disabled={cat.locked}
                  onClick={() => toggleCategory(cat.id, cat.locked)}
                  className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                    cat.locked ? "cursor-not-allowed bg-brand/60" : on ? "bg-brand" : "bg-muted"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${
                      on ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
          <div className="text-xs text-muted-foreground">
            {savedNotice ? (
              <span className="inline-flex items-center gap-1.5 font-medium text-emerald-600 dark:text-emerald-400">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                Preferences updated
              </span>
            ) : (
              <span>Changes take effect immediately.</span>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => applyAll(false)}
              className="rounded-xl border border-border bg-background px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted"
            >
              Reject optional
            </button>
            <button
              type="button"
              onClick={() => setSavedNotice(true)}
              className="rounded-xl border border-border bg-secondary px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted"
            >
              Save choices
            </button>
            <button
              type="button"
              onClick={() => applyAll(true)}
              className="rounded-xl bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Accept all
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CookieConsentPrivacyCenter;
