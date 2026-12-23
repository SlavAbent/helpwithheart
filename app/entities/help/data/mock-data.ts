import type { Person } from "../model/types";

export const mockDataPeople: Person[] = [
  {
    id: 1,
    name: "Валентина Михайловна",
    age: 78,
    location: "Центральный район",
    initials: "ВМ",
    color: "peach",
    about: "Любит цветы, старые фильмы и душевные разговоры за чашкой чая.",
    needs: ["Купить продукты", "Поговорить", "Погулять"],
    permission: "approved",
    kind: "both",
  },
  {
    id: 2,
    name: "Николай Петрович",
    age: 82,
    location: "Ленинский район",
    initials: "НП",
    color: "sage",
    about:
      "Увлекается историей и шахматами. Будет рад небольшой помощи по дому.",
    needs: ["Купить лекарства", "Помочь с уборкой"],
    permission: "pending",
    kind: "volunteer",
  },
  {
    id: 3,
    name: "Галина Ивановна",
    age: 74,
    location: "Центральный район",
    initials: "ГИ",
    color: "lavender",
    about:
      "Любит прогулки в парке и с удовольствием поделится историями из жизни.",
    needs: ["Погулять", "Приготовить еду"],
    permission: "denied",
    kind: "paid",
  },
  {
    id: 4,
    name: "Анна Сергеевна",
    age: 80,
    location: "Октябрьский район",
    initials: "АС",
    color: "yellow",
    about: "Ценит уют и хорошую беседу. Иногда нужна помощь с покупками.",
    needs: ["Купить продукты", "Помочь с уборкой"],
    permission: "approved",
    kind: "volunteer",
  },
];
