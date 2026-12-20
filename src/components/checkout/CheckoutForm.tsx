"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { usePricedCart } from "@/components/cart/usePricedCart";
import { buttonClasses } from "@/components/ui/button-styles";
import { WILAYAS } from "@/data/wilayas";
import { saveReceipt } from "@/lib/cart/receipt";
import { subtotalDZD } from "@/lib/cart/totals";
import { formatDZD } from "@/lib/format";
import type { FieldErrors, OrderReceipt } from "@/types/order";
import { MockNotice } from "./MockNotice";

const input =
  "h-12 w-full rounded-card border border-violet/60 bg-transparent px-4 placeholder:text-violet/70 focus:border-violet aria-[invalid=true]:border-orange";

function Field({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm">
        {label}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1 text-xs text-violet/70">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm text-violet">
          <span
            aria-hidden
            className="mr-2 inline-block h-1.5 w-1.5 rotate-45 bg-orange"
          />
          {error}
        </p>
      )}
    </div>
  );
}

export function CheckoutForm() {
  const router = useRouter();
  const { lines, hydrated, clear, prune } = useCart();
  const priced = usePricedCart(lines, hydrated, prune);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [message, setMessage] = useState<string>();
  const [fields, setFields] = useState<FieldErrors>({});
  const alertRef = useRef<HTMLParagraphElement>(null);

  const fieldProps = (name: string, hint?: boolean) => ({
    "aria-invalid": fields[name] ? true : undefined,
    "aria-describedby": fields[name]
      ? `${name}-error`
      : hint
        ? `${name}-hint`
        : undefined,
  });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    const f = new FormData(event.currentTarget);
    // Client-side checks are only for comfort; the server validates everything again.
    const body = {
      fullName: String(f.get("fullName") ?? ""),
      phone: String(f.get("phone") ?? ""),
      wilaya: Number(f.get("wilaya")),
      commune: String(f.get("commune") ?? ""),
      address: String(f.get("address") ?? ""),
      notes: String(f.get("notes") ?? ""),
      consent: f.get("consent") === "on",
      website: String(f.get("website") ?? ""),
      lines,
    };

    setSubmitting(true);
    setMessage(undefined);
    setFields({});
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setMessage(data?.error ?? "Une erreur est survenue. Réessayez.");
        setFields(data?.fieldErrors ?? {});
        requestAnimationFrame(() => alertRef.current?.focus());
        return;
      }
      saveReceipt(data as OrderReceipt);
      setDone(true);
      clear();
      router.push("/commande/confirmation");
    } catch {
      setMessage("Connexion impossible. Réessayez.");
      requestAnimationFrame(() => alertRef.current?.focus());
    } finally {
      setSubmitting(false);
    }
  }

  if (done)
    return (
      <p role="status" className="mt-16 text-lead">
        Redirection…
      </p>
    );

  if (priced.status === "empty") {
    return (
      <div className="mt-16 text-center">
        <p className="text-lead">Votre panier est vide.</p>
        <Link href="/boutique" className={buttonClasses({ className: "mt-8" })}>
          Découvrir la boutique
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_24rem]">
      <form
        onSubmit={onSubmit}
        noValidate={false}
        className="space-y-6"
        aria-busy={submitting}
      >
        <MockNotice />

        {message && (
          <p
            ref={alertRef}
            tabIndex={-1}
            role="alert"
            className="rounded-card border border-orange px-5 py-4 text-sm"
          >
            {message}
          </p>
        )}

        <Field id="fullName" label="Nom complet" error={fields.fullName?.[0]}>
          <input
            id="fullName"
            name="fullName"
            required
            minLength={2}
            maxLength={80}
            autoComplete="name"
            className={input}
            {...fieldProps("fullName")}
          />
        </Field>

        <Field
          id="phone"
          label="Téléphone mobile"
          error={fields.phone?.[0]}
          hint="Ex. 0555 12 34 56"
        >
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            required
            maxLength={20}
            autoComplete="tel"
            className={input}
            {...fieldProps("phone", true)}
          />
        </Field>

        <div className="grid gap-6 sm:grid-cols-2">
          <Field id="wilaya" label="Wilaya" error={fields.wilaya?.[0]}>
            <select
              id="wilaya"
              name="wilaya"
              required
              defaultValue=""
              autoComplete="address-level1"
              className={input}
              {...fieldProps("wilaya")}
            >
              <option value="" disabled>
                Choisir…
              </option>
              {WILAYAS.map((name, i) => (
                <option key={name} value={i + 1}>
                  {String(i + 1).padStart(2, "0")} – {name}
                </option>
              ))}
            </select>
          </Field>
          <Field id="commune" label="Commune" error={fields.commune?.[0]}>
            <input
              id="commune"
              name="commune"
              required
              minLength={2}
              maxLength={80}
              autoComplete="address-level2"
              className={input}
              {...fieldProps("commune")}
            />
          </Field>
        </div>

        <Field id="address" label="Adresse" error={fields.address?.[0]}>
          <input
            id="address"
            name="address"
            required
            minLength={5}
            maxLength={200}
            autoComplete="street-address"
            className={input}
            {...fieldProps("address")}
          />
        </Field>

        <Field
          id="notes"
          label="Note pour la livraison (facultatif)"
          error={fields.notes?.[0]}
        >
          <textarea
            id="notes"
            name="notes"
            rows={3}
            maxLength={300}
            className={`${input} h-auto py-3`}
            {...fieldProps("notes")}
          />
        </Field>

        {/* Honeypot: invisible and unreachable for people; bots tend to fill it. */}
        <div
          inert
          aria-hidden
          className="absolute left-[-9999px] h-0 w-0 overflow-hidden"
        >
          <label>
            Ne pas remplir
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <div>
          <label className="flex items-start gap-3 text-sm">
            <input
              type="checkbox"
              name="consent"
              required
              className="mt-1 h-5 w-5 shrink-0 accent-violet"
              {...fieldProps("consent")}
            />
            <span>
              J&apos;accepte que Société Cactuvia utilise ces informations uniquement
              pour traiter et livrer ma commande.{" "}
              <Link href="/confidentialite" className="link-underline">
                Politique de confidentialité
              </Link>
            </span>
          </label>
          {fields.consent && (
            <p id="consent-error" className="mt-1 text-sm">
              <span
                aria-hidden
                className="mr-2 inline-block h-1.5 w-1.5 rotate-45 bg-orange"
              />
              {fields.consent[0]}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting || priced.status !== "ready"}
          className={buttonClasses({ className: "w-full sm:w-auto" })}
        >
          {submitting ? "Envoi…" : "Confirmer la commande"}
        </button>
      </form>

      <aside
        className="h-fit rounded-card bg-peche p-6 lg:sticky lg:top-28"
        aria-label="Récapitulatif"
      >
        <h2 className="text-sm uppercase tracking-[0.16em]">Récapitulatif</h2>
        {priced.status === "ready" ? (
          <>
            <ul className="mt-4 space-y-3">
              {priced.cart.lines.map((line) => (
                <li
                  key={line.productId}
                  className="flex justify-between gap-4 text-sm"
                >
                  <span>
                    {line.name}{" "}
                    <span className="text-violet/70">× {line.quantity}</span>
                  </span>
                  <span className="shrink-0">
                    {formatDZD(line.lineTotalDZD)}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6 flex items-baseline justify-between border-t border-violet/20 pt-4 text-lg">
              <span>Sous-total</span>
              <span className="font-medium">
                {formatDZD(subtotalDZD(priced.cart))}
              </span>
            </p>
            <p className="mt-2 text-sm text-violet">
              Livraison : à confirmer.
            </p>
          </>
        ) : priced.status === "error" ? (
          <button
            type="button"
            onClick={priced.retry}
            className="link-underline mt-4 text-sm"
          >
            Réessayer
          </button>
        ) : (
          <div
            className="mt-4 h-24 animate-pulse rounded bg-violet/10"
            aria-busy="true"
          />
        )}
      </aside>
    </div>
  );
}
