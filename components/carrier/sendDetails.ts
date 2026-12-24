"use server";

import { check, digits, NO_DETAILS, readDetails, type Details, type Result } from "./details";

/**
 * Passes a carrier's details on to dispatch, as JSON to the address in CARRIER_FORM_WEBHOOK.
 * Without that address nothing can be delivered, and the carrier is told so.
 */
async function deliver(details: Details) {
  const address = process.env.CARRIER_FORM_WEBHOOK;
  if (!address) throw new Error("CARRIER_FORM_WEBHOOK is not set");
  const response = await fetch(address, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...details, mc: digits(details.mc), dot: digits(details.dot) }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`The carrier form webhook answered ${response.status}`);
}

export async function sendDetails(_: Result, form: FormData): Promise<Result> {
  const details = readDetails(form);
  // A field that people cannot see. Only bots fill it in, and they learn nothing.
  if (form.get("website")) return { status: "sent", details: NO_DETAILS, errors: {} };

  const errors = check(details);
  if (Object.keys(errors).length) return { status: "invalid", details, errors };
  try {
    await deliver(details);
    return { status: "sent", details, errors: {} };
  } catch (error) {
    // The reason only. Never log what the carrier entered.
    console.error("Carrier form:", error instanceof Error ? error.message : "delivery failed");
    return { status: "failed", details, errors: {} };
  }
}
