import Link from "next/link";
import { buttonClasses } from "@/components/ui/button-styles";
import { Illustration } from "@/components/ui/Illustration";

export default function NotFound() {
  return (
    <div className="container-page flex flex-col items-center py-24 text-center md:py-32">
      <Illustration name="cactus" tone="violet" className="w-40" />
      <h1 className="mt-8 text-title uppercase tracking-[0.08em]">
        Page introuvable
      </h1>
      <p className="mt-3 text-violet/70">
        Cette page n&apos;existe pas ou a été déplacée.
      </p>
      <Link href="/boutique" className={buttonClasses({ className: "mt-8" })}>
        Découvrir la boutique
      </Link>
    </div>
  );
}
