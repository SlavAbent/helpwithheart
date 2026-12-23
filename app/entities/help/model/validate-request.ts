import type { Person } from "./types";

type RequestDraft = {
  person: Person | null;
  service: string;
  date: string;
  time: string;
  today: string;
};

export function canSubmitHelpRequest(draft: RequestDraft): boolean {
  return Boolean(
    draft.person?.permission === "approved" &&
    draft.service &&
    draft.date &&
    draft.time &&
    draft.date >= draft.today,
  );
}
