"use client";

import { buttonClasses } from "@/components/ui/button-styles";

export default function ErrorPage({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="container-page py-24 text-center md:py-32" role="alert">
      <h1 className="text-title uppercase tracking-[0.08em]">
        Une erreur est survenue
      </h1>
      <button
        type="button"
        onClick={reset}
        className={buttonClasses({ className: "mt-8" })}
      >
        Réessayer
      </button>
    </div>
  );
}
