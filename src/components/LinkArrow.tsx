"use client";

import { ArrowRight, Loader2 } from "lucide-react";
import { useLinkStatus } from "next/link";

export default function LinkArrow(): React.JSX.Element {
  const { pending } = useLinkStatus();

  return pending ? (
    <Loader2 aria-hidden="true" className="h-6 w-6 flex-shrink-0 animate-spin" />
  ) : (
    <ArrowRight
      aria-hidden="true"
      className="h-6 w-6 flex-shrink-0 transition-transform duration-300 group-hover:translate-x-1"
    />
  );
}
