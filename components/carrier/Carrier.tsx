"use client";

import { startTransition, useActionState, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/motion";
import { callTo, mailTo, site } from "@/lib/site";
import {
  check,
  digits,
  EQUIPMENT,
  NO_DETAILS,
  STEPS,
  type Details,
  type Errors,
  type Field,
  type Result,
} from "./details";
import { Rig } from "./Rig";
import { sendDetails } from "./sendDetails";
import styles from "./Carrier.module.css";

const HEADLINE = ["Tell us", "what you run."];
const SENT = ["Got it.", "Drive safe."];
const { phone, email } = site.contact;
const LAST = STEPS.length - 1;

function Message({ id, children }: { id: string; children?: React.ReactNode }) {
  return (
    <span id={id} className={styles.message}>
      {children && (
        <>
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M10 2.5L18.5 17.5H1.5ZM10 8v4.5M10 14v1.6" />
          </svg>
          <span>{children}</span>
        </>
      )}
    </span>
  );
}

function Tick() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M4 10.5l4 4 8-9" />
    </svg>
  );
}

/**
 * Section 05, the carrier form. The road from section 04 widens until it is the whole scene.
 * On it stands the carrier's own truck, put together from the answers.
 */
export function Carrier() {
  const root = useRef<HTMLElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);
  // Without JavaScript the browser posts the form itself and the page comes back with this result.
  const [posted, post] = useActionState<Result, FormData>(
    sendDetails,
    { status: "open", details: NO_DETAILS, errors: {} },
    `/#${site.carrierFormId}`,
  );
  const [details, setDetails] = useState<Details>(posted.details);
  const [errors, setErrors] = useState<Errors>(posted.errors);
  const [status, setStatus] = useState<Result["status"] | "sending">(posted.status);
  const [step, setStep] = useState(0);
  const [arrived, setArrived] = useState(false);
  const sent = status === "sent";

  useGSAP(
    (_, contextSafe) => {
      const section = root.current!;
      const part = (name: string) => gsap.utils.toArray<HTMLElement>(section.querySelectorAll(`[data-part="${name}"]`));
      const [field] = part("field");
      const [centre] = part("centre");
      const [ruler] = part("ruler");

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: reduce)", () => setArrived(true));

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // The road arrives as it left section 04, from the right or down the left side, then widens to fill the scene.
        const road = { arrive: 0, widen: 0 };
        const draw = () => {
          const width = parseFloat(getComputedStyle(ruler).width);
          const w = field.offsetWidth;
          const h = field.offsetHeight;
          const mix = gsap.utils.interpolate;
          if (window.matchMedia("(min-width: 48rem)").matches) {
            const band = mix(width, h, road.widen);
            field.style.clipPath = `inset(0 0 ${h - band}px ${(1 - road.arrive) * w}px)`;
            centre.style.transform = `translateY(${band / 2}px)`;
          } else {
            const left = centre.getBoundingClientRect().left + 1 - width / 2;
            // A shoulder, as on the "n", until it meets the edge.
            const shoulder = Math.min(mix(0, 2.5 * width, road.widen * 4), 2.5 * width) * (1 - road.widen);
            field.style.clipPath = `inset(0 ${mix(w - left - width, 0, road.widen)}px 0 ${mix(left, 0, road.widen)}px round 0 ${shoulder}px 0 0)`;
            centre.style.transform = "none";
          }
          centre.style.opacity = `${1 - road.widen}`;
        };
        gsap
          .timeline({
            defaults: { ease: "none" },
            onUpdate: draw,
            scrollTrigger: {
              trigger: section,
              start: "top 98%",
              end: "top 46%",
              scrub: true,
              onRefresh: draw,
            },
          })
          .to(road, { arrive: 1, duration: 0.45, ease: "power1.out" }, 0)
          .to(road, { widen: 1, duration: 0.7, ease: "power1.in" }, 0.35);

        gsap.set(part("line"), { yPercent: 115 });
        gsap.set(part("follow"), { y: 24, opacity: 0 });
        ScrollTrigger.create({
          trigger: section,
          start: "top 48%",
          onEnter: contextSafe!(() => {
            setArrived(true);
            gsap.to(part("line"), { yPercent: 0, duration: 0.8, stagger: 0.07, ease: "arrive" });
            gsap.to(part("follow"), { y: 0, opacity: 1, duration: 0.8, delay: 0.15, ease: "power2.out" });
          }),
        });

        return () => {
          field.style.clipPath = "";
        };
      });
    },
    { scope: root },
  );

  // The headline changes places with the confirmation.
  useGSAP(
    () => {
      if (!sent) return;
      done.current!.focus({ preventScroll: true });
      root.current!.scrollIntoView({ block: "start" });
      // The confirmation is shorter than the form, so everything below has moved.
      ScrollTrigger.refresh();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(
        root.current!.querySelectorAll("[data-part='line']"),
        { yPercent: 115 },
        { yPercent: 0, duration: 0.8, stagger: 0.07, ease: "arrive" },
      );
      gsap.from(done.current, { y: 24, opacity: 0, duration: 0.8, delay: 0.15, ease: "power2.out" });
    },
    { dependencies: [sent], scope: root },
  );

  const set = <F extends Field>(field: F, value: Details[F]) => {
    const next = { ...details, [field]: value };
    setDetails(next);
    // A message goes as soon as its problem is solved. New ones wait until the field is left.
    const left = check(next, Object.keys(errors) as Field[]);
    setErrors(left);
  };
  const leave = (field: Field) => {
    // Leaving a field empty is no mistake yet.
    if (!details[field].length) return;
    setErrors({ ...errors, [field]: undefined, ...check(details, [field]) });
  };

  const reveal = (el: HTMLElement) => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: "start", behavior: still ? "auto" : "smooth" });
  };

  /** Goes to a step if everything before it is answered. Otherwise shows what is missing. */
  const goTo = (target: number) => {
    for (let i = 0; i < Math.min(target, STEPS.length); i++) {
      const missing = check(details, STEPS[i].fields);
      const first = STEPS[i].fields.find((field) => missing[field]);
      if (first) {
        setErrors(missing);
        setStep(i);
        requestAnimationFrame(() => form.current!.querySelector<HTMLElement>(`[name="${first}"]`)?.focus());
        return false;
      }
    }
    if (target > LAST) return true;
    setErrors({});
    setStep(target);
    requestAnimationFrame(() => {
      const next = form.current!.querySelectorAll("fieldset[data-step]")[target] as HTMLElement;
      next.focus({ preventScroll: true });
      reveal(root.current!.querySelector<HTMLElement>("[data-part='stage']")!);
    });
    return true;
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (status === "sending" || !goTo(step + 1) || step < LAST) return;
    setStatus("sending");
    const data = new FormData(form.current!);
    startTransition(async () => {
      let result: Result;
      try {
        result = await sendDetails(posted, data);
      } catch {
        result = { status: "failed", details, errors: {} };
      }
      startTransition(() => {
        setStatus(result.status);
        setErrors(result.errors);
        const wrong = STEPS.findIndex((each) => each.fields.some((field) => result.errors[field]));
        if (wrong >= 0) setStep(wrong);
      });
    });
  };

  const text = (field: Exclude<Field, "equipment" | "factoring">) => ({
    id: `carrier-${field}`,
    name: field,
    value: details[field],
    className: styles.input,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": `carrier-${field}-message`,
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => set(field, event.target.value),
    onBlur: () => leave(field),
  });
  const message = (field: Field) => <Message id={`carrier-${field}-message`}>{errors[field]}</Message>;
  const optional = <span className={styles.optional}> (optional)</span>;

  const chosen = (value: (typeof EQUIPMENT)[number]["value"], on: boolean) =>
    // The latest choice goes last, because it is the one on show.
    set("equipment", on ? [...details.equipment, value] : details.equipment.filter((each) => each !== value));

  const count = Number(digits(details.trucks)) || 0;
  const add = (by: number) => set("trucks", String(Math.min(9999, Math.max(1, count + by))));

  return (
    <section
      ref={root}
      id={site.carrierFormId}
      className={styles.section}
      data-surface="white"
      aria-labelledby="carrier-title"
    >
      <div className={styles.scene}>
        <div className={styles.field} data-part="field" data-surface="orange">
          <span className={styles.centre} data-part="centre" />
          <span className={styles.ruler} data-part="ruler" />
        </div>
        <h2 id="carrier-title" className={styles.headline}>
          {(sent ? SENT : HEADLINE).map((line) => (
            <span key={line} className={styles.mask}>
              <span className={styles.line} data-part="line">
                {line}{" "}
              </span>
            </span>
          ))}
        </h2>
        <p className={styles.lead} data-part="follow">
          {sent ? "Your details are with dispatch." : "Three quick steps, so dispatch can talk loads with you."}
        </p>
        <div className={styles.stage} data-part="stage">
          <Rig
            equipment={details.equipment}
            name={details.company}
            mc={details.mc}
            dot={details.dot}
            trucks={count}
            progress={step / LAST}
            arrived={arrived}
            sent={sent}
          />
        </div>
      </div>

      {sent ? (
        <div ref={done} className={styles.done} tabIndex={-1} role="status">
          <p className={styles.thanks}>Thank you{details.name && `, ${details.name.trim()}`}.</p>
          <p className={styles.after}>
            Next, dispatch will read what you sent and get in touch
            {details.phone && (
              <>
                {" "}
                at <span className={styles.nowrap}>{details.phone.trim()}</span>
              </>
            )}
            .
          </p>
        </div>
      ) : (
        <form ref={form} className={styles.form} action={post} onSubmit={submit} noValidate>
          <ol className={styles.steps} aria-label="Steps">
            {STEPS.map(({ title }, i) => (
              <li key={title} data-state={i === step ? "now" : i < step ? "done" : "next"}>
                <button
                  type="button"
                  className={styles.step}
                  aria-current={i === step ? "step" : undefined}
                  onClick={() => goTo(i)}
                >
                  <span className={styles.mark} aria-hidden="true">
                    {i < step ? <Tick /> : i + 1}
                  </span>
                  {title}
                  {i < step && <span className={styles.hidden}> (done)</span>}
                </button>
              </li>
            ))}
          </ol>

          <div className={styles.answers}>
            {STEPS.map(({ title, next }, i) => (
              <fieldset
                key={title}
                className={styles.fieldset}
                data-step={i}
                data-current={i === step}
                tabIndex={-1}
                inert={arrived && i !== step}
              >
                <legend className={styles.legend}>
                  <span className={styles.hidden}>
                    Step {i + 1} of {STEPS.length}:{" "}
                  </span>
                  {title}
                </legend>

                {i === 0 && (
                  <>
                    <div role="group" aria-labelledby="carrier-equipment" className={styles.question}>
                      <span id="carrier-equipment" className={styles.label}>
                        What do you run? <span className={styles.optional}>Choose all that apply</span>
                      </span>
                      <div className={styles.tiles}>
                        {EQUIPMENT.map(({ value, label }) => (
                          <label key={value} className={styles.tile}>
                            <input
                              type="checkbox"
                              name="equipment"
                              value={value}
                              checked={details.equipment.includes(value)}
                              aria-describedby="carrier-equipment-message"
                              onChange={(event) => chosen(value, event.target.checked)}
                            />
                            <span className={styles.box}>
                              <Tick />
                            </span>
                            {label}
                          </label>
                        ))}
                      </div>
                      {message("equipment")}
                    </div>
                    <div className={styles.pair}>
                      <div className={styles.question}>
                        <label htmlFor="carrier-trucks" className={styles.label}>
                          Number of trucks
                        </label>
                        <div className={styles.counter}>
                          <button
                            type="button"
                            aria-label="One truck less"
                            disabled={count < 2}
                            onClick={() => add(-1)}
                          >
                            <svg
                              width="20"
                              height="20"
                              viewBox="0 0 20 20"
                              stroke="currentColor"
                              strokeWidth="2"
                              aria-hidden="true"
                            >
                              <path d="M3 10h14" />
                            </svg>
                          </button>
                          <input {...text("trucks")} inputMode="numeric" autoComplete="off" />
                          <button type="button" aria-label="One truck more" onClick={() => add(1)}>
                            <svg
                              width="20"
                              height="20"
                              viewBox="0 0 20 20"
                              stroke="currentColor"
                              strokeWidth="2"
                              aria-hidden="true"
                            >
                              <path d="M3 10h14M10 3v14" />
                            </svg>
                          </button>
                        </div>
                        {message("trucks")}
                      </div>
                      <div className={styles.question} data-other={details.equipment.includes("other")}>
                        <label htmlFor="carrier-otherEquipment" className={styles.label}>
                          What else do you run?
                        </label>
                        <input {...text("otherEquipment")} />
                        {message("otherEquipment")}
                      </div>
                    </div>
                  </>
                )}

                {i === 1 && (
                  <>
                    <div className={styles.question}>
                      <label htmlFor="carrier-company" className={styles.label}>
                        Company name
                      </label>
                      <input {...text("company")} autoComplete="organization" />
                      {message("company")}
                    </div>
                    <div className={styles.pair}>
                      <div className={styles.question}>
                        <label htmlFor="carrier-mc" className={styles.label}>
                          MC number
                        </label>
                        <input {...text("mc")} inputMode="numeric" autoComplete="off" />
                        {message("mc")}
                      </div>
                      <div className={styles.question}>
                        <label htmlFor="carrier-dot" className={styles.label}>
                          USDOT number
                        </label>
                        <input {...text("dot")} inputMode="numeric" autoComplete="off" />
                        {message("dot")}
                      </div>
                    </div>
                    <p className={styles.hint}>One of the two numbers is enough.</p>
                    <div
                      role="radiogroup"
                      aria-labelledby="carrier-factoring"
                      aria-describedby="carrier-factoring-message"
                      className={styles.question}
                    >
                      <span id="carrier-factoring" className={styles.label}>
                        Do you use a factoring company?
                      </span>
                      <div className={`${styles.tiles} ${styles.two}`}>
                        {(["yes", "no"] as const).map((value) => (
                          <label key={value} className={styles.tile}>
                            <input
                              type="radio"
                              name="factoring"
                              value={value}
                              checked={details.factoring === value}
                              onChange={() => set("factoring", value)}
                            />
                            <span className={styles.box}>
                              <Tick />
                            </span>
                            {value === "yes" ? "Yes" : "No"}
                          </label>
                        ))}
                      </div>
                      {message("factoring")}
                    </div>
                  </>
                )}

                {i === 2 && (
                  <>
                    <div className={styles.pair}>
                      <div className={styles.question}>
                        <label htmlFor="carrier-name" className={styles.label}>
                          Your name
                        </label>
                        <input {...text("name")} autoComplete="name" />
                        {message("name")}
                      </div>
                      <div className={styles.question}>
                        <label htmlFor="carrier-phone" className={styles.label}>
                          Phone
                        </label>
                        <input {...text("phone")} type="tel" autoComplete="tel" />
                        {message("phone")}
                      </div>
                    </div>
                    <div className={styles.question}>
                      <label htmlFor="carrier-email" className={styles.label}>
                        Email{optional}
                      </label>
                      <input {...text("email")} type="email" autoComplete="email" />
                      {message("email")}
                    </div>
                    <div className={styles.question}>
                      <label htmlFor="carrier-lanes" className={styles.label}>
                        Where do you like to run?{optional}
                      </label>
                      <input {...text("lanes")} autoComplete="off" />
                      {message("lanes")}
                    </div>
                    <label className={styles.trap} aria-hidden="true">
                      Leave this empty
                      <input name="website" tabIndex={-1} autoComplete="off" />
                    </label>
                  </>
                )}

                <div className={styles.actions}>
                  {i === LAST ? <Button busy={status === "sending"}>{next}</Button> : <Button>{next}</Button>}
                  {i > 0 && (
                    <button type="button" className={styles.back} onClick={() => goTo(i - 1)}>
                      Back
                    </button>
                  )}
                </div>
                {i === LAST && (
                  <p className={styles.failure} role="alert">
                    {status === "failed" && (
                      <Message id="carrier-failure">
                        We could not send your details. Everything you entered is still here, so please try again.
                        {phone && email && (
                          <>
                            {" "}
                            You can also call <a href={callTo(phone)}>{phone}</a> or email{" "}
                            <a href={mailTo(email)}>{email}</a>.
                          </>
                        )}
                      </Message>
                    )}
                  </p>
                )}
              </fieldset>
            ))}
          </div>
        </form>
      )}
    </section>
  );
}
