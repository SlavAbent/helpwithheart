export type HelpFilter = "Все" | "Волонтёрство" | "Платная помощь";
export type Service = { icon: string; label: string };
export type Person = {
  id: number;
  name: string;
  age: number;
  location: string;
  initials: string;
  color: string;
  about: string;
  needs: string[];
  permission: "approved" | "denied" | "pending";
  kind: "volunteer" | "paid" | "both";
};

export type HelpRequest = {
  id: number;
  person: string;
  service: string;
  date: string;
  time: string;
  kind: string;
};

export type SocialCheck = { person: string; type: string; result: string };
