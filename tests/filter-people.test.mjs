import { strict as assert } from "node:assert";
import { test } from "node:test";
import { filterPeople } from "../app/entities/help/model/filter-people.ts";

const people = [
  {
    id: 1,
    name: "Анна",
    location: "Центр",
    needs: ["Продукты"],
    kind: "volunteer",
  },
  {
    id: 2,
    name: "Борис",
    location: "Север",
    needs: ["Лекарства"],
    kind: "paid",
  },
  { id: 3, name: "Вера", location: "Центр", needs: ["Прогулка"], kind: "both" },
];

test("searches names, locations and needs without case sensitivity", () => {
  assert.deepEqual(
    filterPeople(people, "ЦЕНТР", "Все").map((p) => p.id),
    [1, 3],
  );
  assert.deepEqual(
    filterPeople(people, "лекарства", "Все").map((p) => p.id),
    [2],
  );
  assert.deepEqual(
    filterPeople(people, "анна", "Все").map((p) => p.id),
    [1],
  );
});

test("combines search with the type of assistance", () => {
  assert.deepEqual(
    filterPeople(people, "", "Волонтёрство").map((p) => p.id),
    [1, 3],
  );
  assert.deepEqual(
    filterPeople(people, "", "Платная помощь").map((p) => p.id),
    [2, 3],
  );
  assert.deepEqual(
    filterPeople(people, "центр", "Платная помощь").map((p) => p.id),
    [3],
  );
  assert.deepEqual(filterPeople(people, "несуществующий", "Все"), []);
});
