"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

import { holidayBatches } from "@/config/holiday-departures";

type BatchId = (typeof holidayBatches)[number]["id"];

const BatchContext = createContext<{ batchId: BatchId; setBatchId: (id: BatchId) => void }>({
  batchId: holidayBatches[0].id,
  setBatchId: () => {},
});

/** Keeps the price card and the itinerary dates on the same departure. */
export function BatchProvider({ initial, children }: { initial?: string; children: ReactNode }) {
  const [batchId, setBatchId] = useState<BatchId>(
    holidayBatches.find((b) => b.id === initial)?.id ?? holidayBatches[0].id,
  );
  return <BatchContext.Provider value={{ batchId, setBatchId }}>{children}</BatchContext.Provider>;
}

export function useBatch() {
  const { batchId, setBatchId } = useContext(BatchContext);
  const batch = holidayBatches.find((b) => b.id === batchId) ?? holidayBatches[0];
  return { batch, setBatchId };
}
