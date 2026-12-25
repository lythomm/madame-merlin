"use client";

// PROTOTYPE: Three radically different joyful circus/punk landing page variants,
// switchable via `?variant=A|B|C` and the floating bottom switcher on `/`.

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { prototypeFontVariables } from "./prototype-fonts";
import PrototypeSwitcher from "./components/PrototypeSwitcher";
import VariantA from "./prototype-variants/VariantA";
import VariantB from "./prototype-variants/VariantB";
import VariantC from "./prototype-variants/VariantC";

function PrototypeLandingContent() {
  const searchParams = useSearchParams();
  const raw = (searchParams.get("variant") || "A").toUpperCase();
  const variant: "A" | "B" | "C" =
    raw === "B" ? "B" : raw === "C" ? "C" : "A";

  return (
    <div className={prototypeFontVariables}>
      {variant === "A" && <VariantA />}
      {variant === "B" && <VariantB />}
      {variant === "C" && <VariantC />}
      <PrototypeSwitcher current={variant} />
    </div>
  );
}

export default function Home() {
  return (
    <Suspense
      fallback={
        <div className={prototypeFontVariables}>
          <VariantA />
        </div>
      }
    >
      <PrototypeLandingContent />
    </Suspense>
  );
}
