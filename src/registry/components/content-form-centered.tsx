"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";

export interface ContentFormCenteredProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  submitLabel?: string;
  className?: string;
}

export function ContentFormCentered({
  eyebrow = "Contact",
  heading = "Start a conversation",
  description = "Share a quick note about your timeline or technical question. We reply within one business day.",
  submitLabel = "Send message",
  className = "",
}: ContentFormCenteredProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Product inquiry");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.includes("@") || !message.trim()) {
      setError("Please complete your name, a valid email address, and a short message.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <section className={`w-full bg-background py-20 text-foreground sm:py-28 ${className}`}>
      <div className="mx-auto max-w-xl px-6 sm:px-8">
        <div className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand">{eyebrow}</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {description}
          </p>
        </div>

        <div className="mt-10 rounded-2xl border border-border bg-card p-6 shadow-xs sm:p-8">
          {submitted ? (
            <div className="py-8 text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-card-foreground">Message received</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Thanks, {name}. We&apos;ll follow up at <span className="font-medium text-foreground">{email}</span> shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setMessage("");
                }}
                className="mt-6 rounded-md border border-border bg-muted px-4 py-2 text-xs font-medium text-foreground hover:bg-accent cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="centered-name" className="block text-xs font-medium text-foreground">
                    Full name
                  </label>
                  <input
                    id="centered-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Maya Patel"
                    className="mt-1.5 h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
                  />
                </div>
                <div>
                  <label htmlFor="centered-email" className="block text-xs font-medium text-foreground">
                    Work email
                  </label>
                  <input
                    id="centered-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="maya@company.com"
                    className="mt-1.5 h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="centered-topic" className="block text-xs font-medium text-foreground">
                  Topic
                </label>
                <select
                  id="centered-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-1.5 h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
                >
                  <option>Product inquiry</option>
                  <option>Enterprise licensing</option>
                  <option>Design partnership</option>
                  <option>Technical support</option>
                </select>
              </div>

              <div>
                <label htmlFor="centered-message" className="block text-xs font-medium text-foreground">
                  Message
                </label>
                <textarea
                  id="centered-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us what you are building..."
                  className="mt-1.5 w-full resize-none rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
                />
              </div>

              {error ? (
                <p role="alert" className="text-xs font-medium text-destructive">
                  {error}
                </p>
              ) : null}

              <button
                type="submit"
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {submitLabel}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default ContentFormCentered;
