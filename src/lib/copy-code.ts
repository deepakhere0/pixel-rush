"use client";

import { useState } from "react";
import { plainCode } from "@/lib/store";

/** Copies a team code without its space, and remembers whether that worked. */
export function useCopyCode(code: string) {
  const [copied, setCopied] = useState("");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(plainCode(code));
      setCopied(code);
    } catch {
      setCopied("");
    }
  };
  return { copied: copied === code, copy };
}
