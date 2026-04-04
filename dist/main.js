"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class User {
    id;
    name;
    email;
    _password;
    phone;
    _age;
    notebooks = [];
    constructor(id, name, email, password, phone, age) {
        this.id = id;
        this.name = name;
        this.email = email;
        this._password = password;
        this.phone = phone;
        this._age = age;
    }
    set password(password) {
        this._password = password;
    }
    get password() {
        return this._password;
    }
    get age() {
        return this._age;
    }
    set age(age) {
        if (age < 18 || age > 60) {
            throw new Error("Must be between 18 and 60");
        }
        this._age = age;
    }
    displayInfo() {
        console.log(`
      ID: ${this.id}
      Name: ${this.name}
      Email: ${this.email}
      password: ${this.password}
      Phone: ${this.phone}
      Age: ${this._age}
      Notebooks Count: ${this.notebooks.length}
      
    `);
    }
    addNotebook(notebook) {
        this.notebooks.push(notebook);
    }
}
class Admin extends User {
    notes = [];
    constructor(id, name, email, password, phone, age) {
        super(id, name, email, password, phone, age);
    }
    manageNotes(note) {
        this.notes.push(note);
    }
    showNotes() {
        this.notes.forEach(note => {
            console.log(note.preview());
        });
    }
}
class Note {
    id;
    title;
    content;
    userId;
    constructor(id, title, content, userId) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.userId = userId;
    }
    preview() {
        return this.content.length > 20
            ? this.content.substring(0, 20) + "..."
            : this.content;
    }
}
class NoteBook {
    id;
    name;
    notes = [];
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
    addNote(note) {
        this.notes.push(note);
    }
    removeNote(noteId) {
        this.notes = this.notes.filter((note) => note.id !== noteId);
    }
    showNotes() {
        this.notes.forEach((note) => console.log(note.preview()));
    }
}
class Storage {
    items = [];
    addItem(item) {
        this.items.push(item);
    }
    removeItem(index) {
        if (index >= 0 && index < this.items.length) {
            this.items.splice(index, 1);
        }
        else {
            console.log("Invalid index");
        }
    }
    getAllItems() {
        return this.items;
    }
}
const user1 = new User(1, "Mohamed", "mohamed.m888@gmail.com", "mohamed#2002", "01017507702", 24);
user1.displayInfo();
const admin1 = new Admin(2, "Mahmoud", "mahmoud250@gmail.com", "mahmoud#250", "01098366425", 30);
admin1.displayInfo();
const note1 = new Note(1, "TS Assignment", "Learning TypeScript OOP is very important", user1);
const note2 = new Note(2, "Inheritance", "Read about inheritance and composition", user1);
const note3 = new Note(3, "Aggregation", "Learn aggregation vs composition", admin1);
console.log(note1.preview());
console.log(note2.preview());
console.log(note3.preview());
admin1.manageNotes(note1);
admin1.manageNotes(note2);
admin1.manageNotes(note3);
admin1.showNotes();
const notebook1 = new NoteBook(1, "My Notes");
const notebook2 = new NoteBook(2, "cours Notes");
notebook1.addNote(note1);
notebook1.addNote(note3);
notebook2.addNote(note2);
notebook1.showNotes();
notebook2.showNotes();
notebook1.removeNote(1);
notebook1.showNotes();
user1.addNotebook(notebook1);
user1.addNotebook(notebook2);
user1.displayInfo();
const noteStorage = new Storage();
noteStorage.addItem(note1);
noteStorage.addItem(note2);
console.log("All Notes in storage:", noteStorage.getAllItems().map((note) => note.title));
noteStorage.removeItem(0);
console.log("After removal:", noteStorage.getAllItems().map((note) => note.title));
const userStorage = new Storage();
userStorage.addItem(user1);
console.log("All Users in storage:", userStorage.getAllItems().map((note) => note.name));
