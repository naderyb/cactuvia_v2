import type { Metadata } from "next";
import { ConfirmationView } from "@/components/checkout/ConfirmationView";

export const metadata: Metadata = {
  title: "Confirmation",
  robots: { index: false },
};
export const dynamic = "force-dynamic";

export default function ConfirmationPage() {
  return (
    <div className="container-page pb-24 pt-10 md:pt-16">
      <h1 className="text-display font-light uppercase tracking-[0.08em]">
        Merci
      </h1>
      <ConfirmationView />
    </div>
  );
}
