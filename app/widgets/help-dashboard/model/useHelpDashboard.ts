import { filterPeople, useHelpStore, type Person } from "~/entities/help";
import { useTheme } from "~/features/theme/model/useTheme";
import type { DashboardTab, RequestStage } from "../ui/types";

export function useHelpDashboard() {
  const { theme } = useTheme();

  const store = useHelpStore();
  const tab = ref<DashboardTab>("people");
  const search = ref("");
  const filter = ref("Все");
  const selected = ref<Person | null>(null);
  const service = ref("");
  const date = ref("");
  const time = ref("");
  const kind = ref("Волонтёрская помощь");
  const stage = ref<RequestStage>("card");
  const socialPerson = ref("");
  const socialType = ref("Звонок");
  const socialResult = ref("");

  const people = computed(() =>
    filterPeople(store.people, search.value, filter.value),
  );

  const today = new Date().toLocaleDateString("en-CA");

  function openPerson(person: Person) {
    selected.value = person;
    service.value = "";
    stage.value = "card";
    kind.value =
      person.kind === "paid" ? "Платная помощь" : "Волонтёрская помощь";
  }
  function submitRequest() {
    if (
      !selected.value ||
      !service.value ||
      !date.value ||
      !time.value ||
      date.value < today
    )
      return;
    store.addRequest({
      person: selected.value.name,
      service: service.value,
      date: date.value,
      time: time.value,
      kind: kind.value,
    });
    stage.value = "success";
  }
  function addCheck() {
    if (!socialPerson.value || !socialResult.value.trim()) return;
    store.addCheck({
      person: socialPerson.value,
      type: socialType.value,
      result: socialResult.value.trim(),
    });
    socialResult.value = "";
  }
  return { theme, store, tab, search, filter, selected, service, date, time, kind, stage, socialPerson, socialType, socialResult, people, today, openPerson, submitRequest, addCheck };
}
