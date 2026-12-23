import { defineStore } from "pinia";

import type { HelpRequest, Service, SocialCheck } from "./types";
import { mockDataPeople } from "../data/mock-data";

export const services: Service[] = [
  { icon: "🛒", label: "Купить продукты" },
  { icon: "💊", label: "Купить лекарства" },
  { icon: "🍲", label: "Приготовить еду" },
  { icon: "🌿", label: "Погулять" },
  { icon: "💬", label: "Поговорить" },
  { icon: "🫧", label: "Помочь помыться" },
  { icon: "🧹", label: "Помочь с уборкой" },
];

export const useHelpStore = defineStore("help", {
  state: () => ({
    people: mockDataPeople.map((person) => ({
      ...person,
      needs: [...person.needs],
    })),
    requests: [] as HelpRequest[],
    checks: [] as SocialCheck[],
  }),
  actions: {
    addRequest(request: Omit<HelpRequest, "id">) {
      this.requests.push({
        ...request,
        id: this.requests.reduce((max, item) => Math.max(max, item.id), 0) + 1,
      });
    },
    addCheck(check: SocialCheck) {
      this.checks.push(check);
    },
  },
});
