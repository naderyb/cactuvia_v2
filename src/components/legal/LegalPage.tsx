import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LEGAL_IS_DRAFT } from "@/lib/identity";

export const legalRobots: Metadata["robots"] = LEGAL_IS_DRAFT
  ? { index: false }
  : undefined;

/** Visible marker for information only the client can provide. Never invent these. */
export function Todo({ children }: { children: ReactNode }) {
  return (
    <mark className="bg-orange/30 px-1 text-violet">
      [À compléter : {children}]
    </mark>
  );
}

export function Section({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-3">
      <h2 className="text-lg uppercase tracking-[0.12em]">{title}</h2>
      {children}
    </section>
  );
}

export function LegalPage({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="container-page pb-24 pt-10 md:pt-16">
      <h1 className="text-display font-light uppercase tracking-[0.08em]">
        {title}
      </h1>
      {LEGAL_IS_DRAFT && (
        <p className="mt-6 max-w-3xl rounded-card bg-peche px-5 py-4 text-sm">
          Brouillon : ce texte doit être relu et validé par un juriste avant la
          mise en ligne.
        </p>
      )}
      <div className="mt-10 max-w-3xl space-y-10 leading-relaxed [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6">
        {children}
      </div>
    </div>
  );
}
