"use client";

import { useSyncExternalStore } from "react";
import { getOpenToLabel } from "./season";

const noopSubscribe = () => () => {};

/**
 * Season label computed from the visitor's clock, so a statically built
 * page never goes stale. The server-rendered value is used until hydration.
 */
export function useOpenToLabel(serverLabel: string): string {
  return useSyncExternalStore(noopSubscribe, getOpenToLabel, () => serverLabel);
}
