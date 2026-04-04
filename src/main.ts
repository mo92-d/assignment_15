// Q_1
class User {
  public id: number;
  public name: string;
  public email: string;
  private _password: string;
  protected phone: string;
  private _age: number;
  public notebooks: NoteBook[] = [];

  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number
  ) {
    this.id = id;
    this.name = name;
    this.email = email;
    this._password = password;
    this.phone = phone;
    this._age = age;
  }
  public set password(password: string) {
    this._password = password;
  }
  public get password(): string {
    return this._password;
  }

  public get age(): number {
    return this._age;
  }

  public set age(age: number) {
    if (age < 18 || age > 60) {
      throw new Error("Must be between 18 and 60");
    }
    this._age = age;
  }

  public displayInfo(): void {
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
  public addNotebook(notebook: NoteBook): void {
    this.notebooks.push(notebook);
  }
}

// const user1 = new User(
//   1,
//   "Mohamed",
//   "mohamed.m888@gmail.com",
//   "mohamed#2002",
//   "01017507702",
//   24
// );

// user1.displayInfo();

// Q_2

class Admin extends User {
  private notes: Note[] = [];

  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number
  ) {
    super(id, name, email, password, phone, age);
  }


  public manageNotes(note: Note): void {
    this.notes.push(note);
  }

  public showNotes(): void {
    this.notes.forEach(note => {
      console.log(note.preview());
    });
  }
}

// Q_3
class Note {
  public id: number;
  public title: string;
  public content: string;
  public userId: User;

  constructor(
    id: number,
    title: string,
    content: string,
    userId: User
  ) {
    this.id = id;
    this.title = title;
    this.content = content;
    this.userId = userId;
  }

  public preview(): string {
    return this.content.length > 20
      ? this.content.substring(0, 20) + "..."
      : this.content;
  }
}

class NoteBook {
  public id: number;
  public name: string;
  private notes: Note[] = [];

  constructor(id: number, name: string) {
    this.id = id;
    this.name = name;
  }

  public addNote(note: Note): void {
    this.notes.push(note);
  }

  public removeNote(noteId: number): void {
    this.notes = this.notes.filter((note) => note.id !== noteId);
  }

  public showNotes(): void {
    this.notes.forEach((note) => console.log(note.preview()));
  }
}
// Q_7
class Storage<T> {
  private items: T[] = [];

  public addItem(item: T): void {
    this.items.push(item);
  }

  public removeItem(index: number): void {
    if (index >= 0 && index < this.items.length) {
      this.items.splice(index, 1);
    } else {
      console.log("Invalid index");
    }
  }

  public getAllItems(): T[] {
     return this.items
  }
}

// ================================================================
const user1 = new User(
  1,
  "Mohamed",
  "mohamed.m888@gmail.com",
  "mohamed#2002",
  "01017507702",
  24
);

user1.displayInfo();


const admin1 = new Admin(
  2,
  "Mahmoud",
  "mahmoud250@gmail.com",
  "mahmoud#250",
  "01098366425",
  30
);

admin1.displayInfo();


const note1 = new Note(
  1,
  "TS Assignment",
  "Learning TypeScript OOP is very important",
  user1
);

const note2 = new Note(
  2,
  "Inheritance",
  "Read about inheritance and composition",
  user1
);

const note3 = new Note(
  3,
  "Aggregation",
  "Learn aggregation vs composition",
  admin1
);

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

const noteStorage = new Storage<Note>();


noteStorage.addItem(note1);
noteStorage.addItem(note2);

console.log("All Notes in storage:", noteStorage.getAllItems().map((note) => note.title));

noteStorage.removeItem(0);
console.log("After removal:", noteStorage.getAllItems().map((note) => note.title));

const userStorage = new Storage<User>();
userStorage.addItem(user1);
console.log("All Users in storage:", userStorage.getAllItems().map((note) => note.name))