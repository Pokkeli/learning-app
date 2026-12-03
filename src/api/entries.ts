import type { LearningEntryData } from "../types/LearningEntryData";
import { useLearningStore } from "../store/useLearningStore";

export const API_URL = import.meta.env.VITE_API_URL ?? "";

export async function loadEntries() {
  const response = await fetch(API_URL + "/api/entries");
  if (!response.ok) throw new Error("Failed to load entries");

  const data: LearningEntryData[] = await response.json();
  useLearningStore.getState().setEntries(data);
}
