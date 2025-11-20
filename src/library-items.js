/* eslint-disable max-classes-per-file */

class LibraryItem {
 constructor(title, year){
  this.title = title;
  this.year = year;
  this.isCheckedOut = false;

 }
 checkOut(){
  this.isCheckedOut = true;
  console.log(`${this.title} has been ${this.checkedOut}`)
 }
 returnItem(){
  this.isCheckedOut = false;
  console.log(`${this.title} has been returned`)
 }
 getDescription(){
  return `${this.title} ${this.year}`
 }
}

class Book extends LibraryItem {
constructor(title, year, author, pages){
  super(title, year); // call parent constructor first
    this.author = author; // store extra properties
    this.pages = pages;
  }

  getDescription() {
    // reuse LibraryItem's description (title + year)
    return `${super.getDescription()} by ${this.author}, ${this.pages} pages`;
  }
}


class DVD extends LibraryItem {
constructor(title, year, director, runtime) {
    super(title, year); // call parent constructor
    this.director = director;
    this.runtime = runtime;
  }

  getDescription() {
    return `${super.getDescription()} directed by ${this.director}, ${this.runtime} min`;
  }
}


class Magazine extends LibraryItem {
constructor(title, year, issue) {
    super(title, year); // use parent constructor
    this.issue = issue; // store issue number
  }

  getDescription() {
    // Use super to reuse "title (year)"
    return `${super.getDescription()} Issue #${this.issue}`;
  }
}

module.exports = {
  LibraryItem,
  Book,
  DVD,
  Magazine,
};
