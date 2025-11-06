import { Author } from "./Author.js";

export class FamousAuthor extends Author {
  #awards;

  constructor(name, birthYear, isAlive, awards) {
    super(name, birthYear, isAlive);
    this.#awards = awards;
  }

  get awards() {
    return this.#awards;
  }

  set awards(value) {
    this.#awards = value;
  }

  show() {
    super.show();
    console.log(`Награды: ${this.#awards.join(", ")}`);
  }

  static clone(author) {
    return new FamousAuthor(author.name, author.birthYear, author.isAlive, [...author.awards]);
  }

  delete() {
    super.delete();
    console.log("Известный автор удален");
  }
}
