const prompt = require("prompt-sync")();

/* Book Class */

class Book {
  constructor(id, title, author) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.isAvailable = true;
  }
}

/* Library Class */

class Library {
  constructor() {
    this.books = [];
  }

  /* Add Book */

  addBook(book) {
    let exists = this.books.find((b) => b.id === book.id);

    if (exists) {
      console.log("Book ID already exists");
      return;
    }

    this.books.push(book);

    console.log("Book added successfully");
  }

  /* Borrow Book */

  borrowBook(id) {
    let book = this.books.find((b) => b.id === id);

    if (!book) {
      console.log("Book not found");
      return;
    }

    if (!book.isAvailable) {
      console.log("Book already borrowed");
      return;
    }

    book.isAvailable = false;

    console.log("Book borrowed:", book.title);
  }

  /* Return Book */

  returnBook(id) {
    let book = this.books.find((b) => b.id === id);

    if (!book) {
      console.log("Book not found");
      return;
    }

    book.isAvailable = true;

    console.log("Book returned:", book.title);
  }

  /* Search */

  searchByAuthor(author) {
    let result = this.books.filter((b) =>
      b.author.toLowerCase().includes(author.toLowerCase()),
    );

    console.log(result);
  }

  /* Report */

  generateReport() {
    let total = this.books.length;

    let borrowed = this.books.filter((b) => !b.isAvailable).length;

    let available = this.books.filter((b) => b.isAvailable).length;

    console.log("Total Books:", total);
    console.log("Borrowed Books:", borrowed);
    console.log("Available Books:", available);
  }
}

/* ---------------- */

const library = new Library();

while (true) {
  console.log("\n------ Library Menu ------");
  console.log("1 Add Book");
  console.log("2 Borrow Book");
  console.log("3 Return Book");
  console.log("4 Search by Author");
  console.log("5 Generate Report");
  console.log("6 Exit");

  let choice = prompt("Enter choice: ");

  switch (choice) {
    case "1":
      let id = Number(prompt("Enter book id: "));
      let title = prompt("Enter title: ");
      let author = prompt("Enter author: ");

      library.addBook(new Book(id, title, author));

      break;

    case "2":
      let borrowId = Number(prompt("Enter book id: "));
      library.borrowBook(borrowId);

      break;

    case "3":
      let returnId = Number(prompt("Enter book id: "));
      library.returnBook(returnId);

      break;

    case "4":
      let searchAuthor = prompt("Enter author name: ");
      library.searchByAuthor(searchAuthor);

      break;

    case "5":
      library.generateReport();
      break;

    case "6":
      console.log("Exiting...");
      process.exit();

    default:
      console.log("Invalid choice");
  }
}
