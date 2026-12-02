'use strict';

const MAX_BORROW_DAYS = 45;

const books = [
  { id: 1, title: 'Clean Code', author: 'Robert C. Martin', available: true },
  { id: 2, title: 'The Pragmatic Programmer', author: 'Andrew Hunt', available: true },
  { id: 3, title: 'Design Patterns', author: 'Erich Gamma', available: false },
];

function listBooks() {
  return books.map((book) => `${book.id}. ${book.title} - ${book.author}`);
}

function borrowBook(id) {
  const book = books.find((item) => item.id === id);
  if (!book) {
    throw new Error(`Book ${id} not found`);
  }
  if (!book.available) {
    throw new Error(`Book ${id} is not available`);
  }
  book.available = false;
  return book;
}

function returnBook(id) {
  const book = books.find((item) => item.id === id);
  if (!book) {
    throw new Error(`Book ${id} not found`);
  }
  book.available = true;
  return book;
}

function searchBooks(keyword) {
  const text = String(keyword).toLowerCase();
  return books.filter((book) =>
    book.title.toLowerCase().includes(text) ||
    book.author.toLowerCase().includes(text)
  );
}

function countAvailableBooks() {
  return books.filter((book) => book.available).length;
}

module.exports = { MAX_BORROW_DAYS, books, listBooks, borrowBook, returnBook, searchBooks, countAvailableBooks };