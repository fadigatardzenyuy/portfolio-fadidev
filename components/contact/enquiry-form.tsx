"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { SERVICES } from "@/lib/services";
import { track } from "@/components/analytics/tracker";
import {
  STAGES,
  TIMELINES,
  canContinue,
  composeMessage,
  emptyEnquiry,
  type Enquiry,
} from "@/lib/enquiry";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const STEPS = ["Services", "Scope", "Details", "Review"];
const pad = (n: number) => String(n).padStart(2, "0");

function Choice({
  type,
  name,
  checked,
  onChange,
  title,
  desc,
}: {
  type: "checkbox" | "radio";
  name: string;
  checked: boolean;
  onChange: () => void;
  title: string;
  desc?: string;
}) {
  return (
    <label
      className={`flex cursor-pointer items-start gap-3 rounded-2xl p-4 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-forest has-[:focus-visible]:ring-offset-2 ${
        checked
          ? "bg-forest text-paper"
          : "bg-paper text-ink hover:bg-paper-dark"
      }`}
    >
      <input
        type={type}
        name={name}
        checked={checked}
        onChange={onChange}
        className="sr-only"
      />
      <span
        aria-hidden="true"
        className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border ${
          checked ? "border-lime bg-lime text-forest" : "border-ink/25 bg-white"
        }`}
      >
        {checked && <Check className="h-3 w-3" />}
      </span>
      <span>
        <span className="block text-[16px] font-semibold">{title}</span>
        {desc && (
          <span
            className={`mt-0.5 block text-[14px] leading-snug ${checked ? "text-paper/75" : "text-muted"}`}
          >
            {desc}
          </span>
        )}
      </span>
    </label>
  );
}

const field =
  "w-full rounded-2xl border border-hairline bg-paper px-4 py-3.5 text-[16px] text-ink outline-none transition placeholder:text-muted/70 focus:border-forest focus:ring-2 focus:ring-lime";

export function EnquiryForm() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Enquiry>(emptyEnquiry);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [error, setError] = useState("");
  const [tried, setTried] = useState(false);
  const headingRef = useRef<HTMLElement | null>(null);
  const firstRender = useRef(true);

  // Move focus to the new step's heading so keyboard and screen-reader users know where they are.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step, status]);

  const setHeading = (el: HTMLElement | null) => {
    headingRef.current = el;
  };

  const set = (patch: Partial<Enquiry>) => setData((d) => ({ ...d, ...patch }));
  const toggleService = (title: string) =>
    set({
      services: data.services.includes(title)
        ? data.services.filter((s) => s !== title)
        : [...data.services, title],
    });

  const send = async () => {
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name.trim(),
          email: data.email.trim(),
          message: composeMessage(data),
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok)
        throw new Error(
          json.error || "Something went wrong. Please try again.",
        );
      setStatus("sent");
      track("contact_sent");
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Something went wrong. Please try again.",
      );
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div
        role="status"
        className="flex min-h-[460px] flex-col items-start justify-center gap-4 rounded-[24px] border border-hairline bg-white p-8 md:p-10"
      >
        <span className="grid h-12 w-12 place-items-center rounded-full bg-lime text-forest">
          <Check className="h-6 w-6" aria-hidden="true" />
        </span>
        <h2
          ref={setHeading}
          tabIndex={-1}
          className="font-display text-[32px] font-semibold tracking-[-0.04em] text-ink outline-none"
        >
          Thanks, {data.name.trim()}.
        </h2>
        <p className="max-w-[44ch] text-muted">
          Your enquiry is in. I&apos;ll reply to {data.email.trim()} soon.
        </p>
      </div>
    );
  }

  const ok = canContinue(step, data);
  const fieldErrors = {
    name: !data.name.trim() ? "Please add your name." : "",
    email: !EMAIL.test(data.email.trim())
      ? "Please enter a valid email address."
      : "",
    message: !data.message.trim()
      ? "Please tell me a little about the project."
      : "",
  };
  const stepError =
    step === 0
      ? "Choose at least one service to continue."
      : step === 1
        ? "Choose a stage and when you want to start."
        : "";
  const goNext = () => {
    if (!ok) {
      setTried(true);
      if (step === 2)
        document
          .getElementById(
            fieldErrors.name
              ? "enq-name"
              : fieldErrors.email
                ? "enq-email"
                : "enq-message",
          )
          ?.focus();
      return;
    }
    setTried(false);
    setStep(step + 1);
  };

  return (
    <div className="rounded-[24px] border border-hairline bg-white">
      <ol className="grid grid-cols-4 border-b border-hairline px-5 pt-5 md:px-8 md:pt-7">
        {STEPS.map((s, i) => (
          <li
            key={s}
            aria-current={i === step ? "step" : undefined}
            className={`relative pb-4 text-[13px] md:text-[15px] ${i === step ? "font-semibold text-ink" : "text-muted"}`}
          >
            <span
              className={`mr-1.5 font-mono text-[11px] ${i <= step ? "text-leaf" : ""}`}
            >
              {pad(i + 1)}
            </span>
            <span className="max-sm:hidden">{s}</span>
            {i === step && (
              <span
                aria-hidden="true"
                className="absolute -bottom-px left-0 h-0.5 w-full bg-forest"
              />
            )}
          </li>
        ))}
      </ol>

      <div className="min-h-[400px] p-5 md:p-8">
        {step === 0 && (
          <fieldset>
            <legend
              ref={step === 0 ? setHeading : undefined}
              tabIndex={-1}
              className="font-display text-[30px] font-semibold tracking-[-0.04em] text-ink outline-none"
            >
              What do you need?
            </legend>
            <p className="mt-1 text-muted">Choose as many as apply.</p>
            <div className="mt-6 grid gap-2.5 md:grid-cols-2">
              {SERVICES.map((s) => (
                <Choice
                  key={s.slug}
                  type="checkbox"
                  name="services"
                  checked={data.services.includes(s.title)}
                  onChange={() => toggleService(s.title)}
                  title={s.title}
                  desc={s.desc}
                />
              ))}
            </div>
          </fieldset>
        )}

        {step === 1 && (
          <div className="space-y-8">
            <fieldset>
              <legend
                ref={setHeading}
                tabIndex={-1}
                className="font-display text-[30px] font-semibold tracking-[-0.04em] text-ink outline-none"
              >
                What stage is it at?
              </legend>
              <div className="mt-5 grid gap-2.5 md:grid-cols-2">
                {STAGES.map((s) => (
                  <Choice
                    key={s}
                    type="radio"
                    name="stage"
                    checked={data.stage === s}
                    onChange={() => set({ stage: s })}
                    title={s}
                  />
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="font-display text-[22px] font-semibold tracking-[-0.03em] text-ink">
                When do you want to start?
              </legend>
              <div className="mt-4 grid gap-2.5 md:grid-cols-3">
                {TIMELINES.map((t) => (
                  <Choice
                    key={t}
                    type="radio"
                    name="timeline"
                    checked={data.timeline === t}
                    onChange={() => set({ timeline: t })}
                    title={t}
                  />
                ))}
              </div>
            </fieldset>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2
              ref={setHeading}
              tabIndex={-1}
              className="font-display text-[30px] font-semibold tracking-[-0.04em] text-ink outline-none"
            >
              About you
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div>
                <label
                  htmlFor="enq-name"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-muted"
                >
                  Name
                </label>
                <input
                  id="enq-name"
                  className={field}
                  value={data.name}
                  onChange={(e) => set({ name: e.target.value })}
                  autoComplete="name"
                  aria-invalid={tried && !!fieldErrors.name}
                  aria-describedby={
                    tried && fieldErrors.name ? "enq-name-error" : undefined
                  }
                />
                {tried && fieldErrors.name && (
                  <p
                    id="enq-name-error"
                    className="mt-1.5 text-sm font-medium text-red-700"
                  >
                    {fieldErrors.name}
                  </p>
                )}
              </div>
              <div>
                <label
                  htmlFor="enq-email"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-muted"
                >
                  Email
                </label>
                <input
                  id="enq-email"
                  type="email"
                  className={field}
                  value={data.email}
                  onChange={(e) => set({ email: e.target.value })}
                  autoComplete="email"
                  aria-invalid={tried && !!fieldErrors.email}
                  aria-describedby={
                    tried && fieldErrors.email ? "enq-email-error" : undefined
                  }
                />
                {tried && fieldErrors.email && (
                  <p
                    id="enq-email-error"
                    className="mt-1.5 text-sm font-medium text-red-700"
                  >
                    {fieldErrors.email}
                  </p>
                )}
              </div>
              <div className="md:col-span-2">
                <label
                  htmlFor="enq-message"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-muted"
                >
                  Tell me about it
                </label>
                <textarea
                  id="enq-message"
                  rows={5}
                  className={`${field} resize-none`}
                  value={data.message}
                  onChange={(e) => set({ message: e.target.value })}
                  placeholder="What are you building, and who is it for?"
                  aria-invalid={tried && !!fieldErrors.message}
                  aria-describedby={
                    tried && fieldErrors.message
                      ? "enq-message-error"
                      : undefined
                  }
                />
                {tried && fieldErrors.message && (
                  <p
                    id="enq-message-error"
                    className="mt-1.5 text-sm font-medium text-red-700"
                  >
                    {fieldErrors.message}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {tried && !ok && stepError && (
          <p role="alert" className="mt-5 text-sm font-medium text-red-700">
            {stepError}
          </p>
        )}

        {step === 3 && (
          <div>
            <h2
              ref={setHeading}
              tabIndex={-1}
              className="font-display text-[30px] font-semibold tracking-[-0.04em] text-ink outline-none"
            >
              Check and send
            </h2>
            <dl className="mt-6 divide-y divide-hairline border-y border-hairline text-[15px]">
              {[
                ["Services", data.services.join(", ")],
                ["Stage", data.stage],
                ["Timeline", data.timeline],
                ["From", `${data.name.trim()} · ${data.email.trim()}`],
                ["Message", data.message.trim()],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="grid gap-1 py-3 md:grid-cols-[120px_1fr]"
                >
                  <dt className="font-mono text-[12px] text-muted">{k}</dt>
                  <dd className="whitespace-pre-wrap text-ink">
                    {k === "Services"
                      ? data.services.map((s) => (
                          <span key={s} className="mr-2 inline-block">
                            {s}
                          </span>
                        ))
                      : v}
                  </dd>
                </div>
              ))}
            </dl>
            {status === "error" && (
              <p role="alert" className="mt-4 text-sm font-medium text-red-700">
                {error}
              </p>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-hairline px-5 py-4 md:px-8">
        <div className="flex items-center gap-4">
          {step > 0 && (
            <button
              type="button"
              onClick={() => {
                setTried(false);
                setStep(step - 1);
              }}
              className="text-[15px] font-medium text-ink underline underline-offset-4"
            >
              Back
            </button>
          )}
          <span className="font-mono text-[13px] text-muted">
            Step {step + 1} of {STEPS.length}
          </span>
        </div>
        {step < 3 ? (
          <button
            type="button"
            onClick={goNext}
            className={`group flex items-center gap-3 rounded-full bg-forest py-1.5 pl-5 pr-1.5 text-[15px] font-semibold text-paper transition ${ok ? "" : "opacity-60"}`}
          >
            Continue
            <span
              aria-hidden="true"
              className="grid h-9 w-9 place-items-center rounded-full bg-lime text-forest"
            >
              <ArrowRight className="h-4 w-4" />
            </span>
          </button>
        ) : (
          <button
            type="button"
            disabled={status === "sending"}
            onClick={send}
            className="flex items-center gap-3 rounded-full bg-forest py-1.5 pl-5 pr-1.5 text-[15px] font-semibold text-paper disabled:opacity-60"
          >
            Send enquiry
            <span
              aria-hidden="true"
              className="grid h-9 w-9 place-items-center rounded-full bg-lime text-forest"
            >
              {status === "sending" ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <ArrowRight className="h-4 w-4" />
              )}
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
