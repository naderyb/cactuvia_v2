import { z } from "zod";
import { cartLineSchema } from "./cart";
import { MAX_CART_LINES } from "@/types/cart";

// Collapse control characters / extra whitespace so stored values are clean one-liners.
const oneLine = (s: string) =>
  s
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
const multiLine = (s: string) =>
  s.replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, "").trim();

const line = (min: number, max: number, label: string) =>
  z
    .string()
    .transform(oneLine)
    .pipe(
      z
        .string()
        .min(min, `${label} : ${min} caractères minimum.`)
        .max(max, `${label} : ${max} caractères maximum.`),
    );

const phone = z
  .string()
  .transform((s) => s.replace(/[\s.\-()]/g, ""))
  .pipe(
    z
      .string()
      .regex(
        /^(?:\+213|00213|0)[567]\d{8}$/,
        "Numéro de mobile algérien invalide.",
      ),
  )
  .transform((s) => `0${s.slice(-9)}`);

export const checkoutSchema = z
  .object({
    fullName: line(2, 80, "Nom"),
    phone,
    wilaya: z
      .number()
      .int()
      .min(1, "Choisissez une wilaya.")
      .max(58, "Choisissez une wilaya."),
    commune: line(2, 80, "Commune"),
    address: line(5, 200, "Adresse"),
    notes: z
      .string()
      .max(300, "Note : 300 caractères maximum.")
      .transform(multiLine)
      .default(""),
    consent: z
      .boolean()
      .refine(
        (v) => v === true,
        "Votre accord est nécessaire pour traiter la commande.",
      ),
    website: z.string().max(100).default(""), // honeypot, must stay empty
    lines: z
      .array(cartLineSchema)
      .min(1, "Votre panier est vide.")
      .max(MAX_CART_LINES),
  })
  .strict();

export type CheckoutInput = z.output<typeof checkoutSchema>;
