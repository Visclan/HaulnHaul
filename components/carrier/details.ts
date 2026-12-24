/** The questions of the carrier form and what counts as an answer. Used by the browser and the server. */

export const EQUIPMENT = [
  { value: "van", label: "Dry van" },
  { value: "reefer", label: "Reefer" },
  { value: "flatbed", label: "Flatbed" },
  { value: "box", label: "Box truck" },
  { value: "power", label: "Power only" },
  { value: "other", label: "Other" },
] as const;
export type Equipment = (typeof EQUIPMENT)[number]["value"];

export type Details = {
  equipment: Equipment[];
  otherEquipment: string;
  trucks: string;
  company: string;
  mc: string;
  dot: string;
  factoring: "" | "yes" | "no";
  name: string;
  phone: string;
  email: string;
  lanes: string;
};
export type Field = keyof Details;
export type Errors = Partial<Record<Field, string>>;
export type Result = { status: "open" | "invalid" | "failed" | "sent"; details: Details; errors: Errors };

export const NO_DETAILS: Details = {
  equipment: [],
  otherEquipment: "",
  trucks: "",
  company: "",
  mc: "",
  dot: "",
  factoring: "",
  name: "",
  phone: "",
  email: "",
  lanes: "",
};

/** Which questions belong to which step, in the order they are asked. */
export const STEPS: { title: string; next: string; fields: Field[] }[] = [
  { title: "Your equipment", next: "Next: authority", fields: ["equipment", "otherEquipment", "trucks"] },
  { title: "Your authority", next: "Next: contact", fields: ["company", "mc", "dot", "factoring"] },
  { title: "Your contact", next: "Send to dispatch", fields: ["name", "phone", "email", "lanes"] },
];

/** People write "MC-123456" or "USDOT 1234567". Only the digits matter. */
export const digits = (text: string) => text.replace(/\D/g, "");

const LONGEST = 200;

const checks: Record<Field, (details: Details) => string | false> = {
  equipment: (d) => d.equipment.length === 0 && "Choose at least one type of equipment.",
  otherEquipment: (d) => d.equipment.includes("other") && !d.otherEquipment.trim() && "Tell us what you run.",
  trucks: (d) =>
    !(/^\d{1,4}$/.test(d.trucks.trim()) && Number(d.trucks) > 0) && "Enter how many trucks you run, for example 1.",
  company: (d) => !d.company.trim() && "Enter your company name.",
  // FMCSA has proposed to retire MC numbers in favor of USDOT numbers, so either one will do.
  mc: (d) =>
    !d.mc.trim() && !d.dot.trim()
      ? "Enter your MC number or your USDOT number."
      : !!d.mc.trim() && !/^\d{1,8}$/.test(digits(d.mc)) && "Check your MC number. It has up to 8 digits.",
  dot: (d) => !!d.dot.trim() && !/^\d{1,8}$/.test(digits(d.dot)) && "Check your USDOT number. It has up to 8 digits.",
  factoring: (d) => !d.factoring && "Choose yes or no.",
  name: (d) => !d.name.trim() && "Enter your name.",
  phone: (d) => !/^\d{10,15}$/.test(digits(d.phone)) && "Enter a phone number with its area code.",
  email: (d) =>
    !!d.email.trim() &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email.trim()) &&
    "Check your email address. It should look like name@example.com.",
  lanes: () => false,
};

/** Messages for the given questions, or for all of them. */
export function check(details: Details, fields: Field[] = STEPS.flatMap((step) => step.fields)): Errors {
  const errors: Errors = {};
  for (const field of fields) {
    const answer = details[field];
    const message =
      typeof answer === "string" && answer.length > LONGEST
        ? `Keep this under ${LONGEST} characters.`
        : checks[field](details);
    if (message) errors[field] = message;
  }
  return errors;
}

/** Reads a sent form. Anything it does not recognize is left out. */
export function readDetails(form: FormData): Details {
  const text = (name: Field) => {
    const value = form.get(name);
    return typeof value === "string" ? value : "";
  };
  const factoring = text("factoring");
  const chosen = form.getAll("equipment");
  return {
    equipment: EQUIPMENT.map((e) => e.value).filter((value) => chosen.includes(value)),
    otherEquipment: text("otherEquipment"),
    trucks: text("trucks"),
    company: text("company"),
    mc: text("mc"),
    dot: text("dot"),
    factoring: factoring === "yes" || factoring === "no" ? factoring : "",
    name: text("name"),
    phone: text("phone"),
    email: text("email"),
    lanes: text("lanes"),
  };
}
