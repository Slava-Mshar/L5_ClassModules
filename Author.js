export class Author {
  #name;
  #birthYear;
  #isAlive;

  constructor(name, birthYear, isAlive) {
    this.#name = name;
    this.#birthYear = birthYear;
    this.#isAlive = isAlive;
  }

  get name() {
    return this.#name;
  }
  set name(value) {
    this.#name = value;
  }

  get birthYear() {
    return this.#birthYear;
  }
  set birthYear(value) {
    this.#birthYear = value;
  }

  get isAlive() {
    return this.#isAlive;
  }
  set isAlive(value) {
    this.#isAlive = value;
  }

  show() {
    console.log(`Автор: ${this.#name}`);
    console.log(`Год рождения: ${this.#birthYear}`);
    console.log(`Жив: ${this.#isAlive ? "Да" : "Нет"}`);
  }

  #markAsDeceased() {
    this.#isAlive = false;
  }

  delete() {
    for (let key of Object.getOwnPropertyNames(this)) {
      delete this[key];
    }
    console.log("Объект автора удален");
  }

  copy() {
    return this;
  }

  static clone(author) {
    return new Author(author.name, author.birthYear, author.isAlive);
  }
}
