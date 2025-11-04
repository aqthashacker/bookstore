package com.example.bookstore.controller;

import com.example.bookstore.modal.Book;
import com.example.bookstore.repository.BookRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/books")
@CrossOrigin(origins = "http://localhost:3000") // Allow React frontend
public class BookController {

    @Autowired
    private BookRepository bookRepository;

    // GET all books
    @GetMapping
    public List<Book> getAllBooks() {
        return bookRepository.getAllBooks();
    }

    // GET book by ID
    @GetMapping("/{id}")
    public ResponseEntity<Book> getBookById(@PathVariable Integer id) {
        Book book = bookRepository.getBookByBookId(id);
        if (book == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(book);
    }

    // POST - Add new book
    @PostMapping
    public ResponseEntity<Book> addBook(@RequestBody Book book) {
        bookRepository.saveBook(book);
        return ResponseEntity.ok(book);
    }

    // PUT - Update existing book
    @PutMapping("/{id}")
    public ResponseEntity<Book> updateBook(@PathVariable Integer id, @RequestBody Book bookDetails) {
        Book existingBook = bookRepository.getBookByBookId(id);
        if (existingBook == null) {
            return ResponseEntity.notFound().build();
        }

        existingBook.setBookTitle(bookDetails.getBookTitle());
        existingBook.setBookImageUrl(bookDetails.getBookImageUrl());
        existingBook.setBookPrice(bookDetails.getBookPrice());

        bookRepository.updateBook(existingBook);
        return ResponseEntity.ok(existingBook);
    }

    // DELETE book by ID
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBook(@PathVariable Integer id) {
        Book existingBook = bookRepository.getBookByBookId(id);
        if (existingBook == null) {
            return ResponseEntity.notFound().build();
        }

        bookRepository.deleteBookByBookId(id);
        return ResponseEntity.noContent().build();
    }
}
