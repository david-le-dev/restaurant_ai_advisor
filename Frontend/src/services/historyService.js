import { api } from "@/services/api";

export function getHistory() {
  return api.get("/api/history/");
}
