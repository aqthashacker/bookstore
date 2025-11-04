package com.example.bookstore.repository;

import com.example.bookstore.modal.Book;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
@Transactional
public class BookRepository {

    @PersistenceContext
    private EntityManager entityManager;

    public List<Book> getAllBooks() {
        return entityManager.createQuery("SELECT b FROM Book b", Book.class).getResultList();
    }

    public Book getBookByBookId(Integer bookId) {
        return entityManager.find(Book.class, Integer.valueOf(bookId));
    }

    public void saveBook(Book book) {
        entityManager.persist(book);
    }

    public void updateBook(Book book) {
        entityManager.merge(book);
    }

    public void deleteBookByBookId(Integer bookId) {
        Book book = getBookByBookId(bookId);
        if (book != null) {
            entityManager.remove(book);
        }
    }
}
