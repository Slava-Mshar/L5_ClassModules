import { FamousAuthor } from "./FamousAuthor.js";

const authors = [
  new FamousAuthor("Лев Толстой", 1828, false, ["Война и мир", "Анна Каренина"]),
  new FamousAuthor("Джоан Роулинг", 1965, true, ["Гарри Поттер", "Фантастические твари"])
];

authors.forEach((a) => {
  a.show();
  console.log("-----");
});

const cloneAuthor = FamousAuthor.clone(authors[0]);
console.log(cloneAuthor === authors[0]); 
