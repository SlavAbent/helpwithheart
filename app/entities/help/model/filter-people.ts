import type { HelpFilter, Person } from "./types";

export function filterPeople(
  people: Person[],
  search: string,
  filter: HelpFilter,
): Person[] {
  return people.filter((person) => {
    const matches =
      `${person.name} ${person.location} ${person.needs.join(" ")}`
        .toLowerCase()
        .includes(search.toLowerCase());
    return (
      matches &&
      (filter === "Все" ||
        (filter === "Волонтёрство"
          ? person.kind !== "paid"
          : person.kind !== "volunteer"))
    );
  });
}
