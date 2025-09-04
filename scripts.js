let library = [
  { title: "JavaScript Basics", author: "John Doe", available: true },
  { title: "Learn Node.js", author: "Jane Smith", available: true },
  { title: "Frontend Guide", author: "Mike Johnson", available: false }
];

let user = {
  name: "Alice",
  borrowedBooks: [],
  borrowBook: function(bookTitle) {
    let book = library.find(b => b.title === bookTitle);
    if (!book) {
      console.log(`Book(${bookTitle}) not found in the library.`);
      return;
    }
    if (!book.available) {
      console.log(`Sorry, this book(${bookTitle}) is not available.`);
      return;
    }
    book.available = false;
    this.borrowedBooks.push(bookTitle);
    console.log(`User ${this.name} borrowed "${bookTitle}"`);
    this.showBorrowedBooks();
  },
  returnBook: function(bookTitle) {
    let index = this.borrowedBooks.indexOf(bookTitle);
    if (index === -1) {
      console.log(`User has not borrowed this book(${bookTitle}).`);
      return;
    }
    this.borrowedBooks.splice(index, 1);
    let book = library.find(b => b.title === bookTitle);
    if (book) {
      book.available = true;
    }
    console.log(`User ${this.name} returned "${bookTitle}"`);
  },
  showBorrowedBooks: function() {
    console.log(`User’s borrowed books:`);
    for (let b of this.borrowedBooks) {
      console.log(`- ${b}`);
    }
    let total = 0;
    let count = this.borrowedBooks.length;
    while (count > 0) {
      total += 1;
      count--;
    }
    console.log(`Total borrowed: ${total}`);
  }
};

function displayLibrary() {
  console.log(`Available books in library:`);
  for (let book of library) {
    console.log(`- ${book.title} (${book.available ? "Available" : "Not Available"})`);
  }
}

// Demonstrate the functionality to match the example output
displayLibrary();
console.log("");
user.borrowBook("JavaScript Basics");
console.log("");
user.borrowBook("CSS Mastery");
console.log("");
user.returnBook("JavaScript Basics");