"use client";

import { useEffect, useState } from "react";
import {
  baselineGrabSold,
  nextLiveSold,
  persistSold,
  readStoredSold,
} from "./grabSocialProof";

const ANCHOR_FALLBACK = 1000;

export function useGrabSold() {
  const [sold, setSold] = useState(ANCHOR_FALLBACK);

  useEffect(() => {
    const start = Math.max(baselineGrabSold(), readStoredSold());
    persistSold(start);
    setSold(start);
    let timer = 0;
    const schedule = () => {
      timer = window.setTimeout(() => {
        setSold((current) => {
          const next = nextLiveSold(current);
          persistSold(next);
          return next;
        });
        schedule();
      }, 6500 + Math.random() * 12000);
    };
    schedule();
    return () => window.clearTimeout(timer);
  }, []);

  return sold;
}
