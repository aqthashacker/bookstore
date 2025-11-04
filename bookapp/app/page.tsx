"use client";

import { useEffect, useState } from "react";
import Card from "@/components/Card";
import { getRequest } from "@/service/bookservice";

export default function Home() {
  const [bookList, setBookList] = useState<any[]>([]);

  useEffect(() => {
    getAllBooks();
  }, []);

  async function getAllBooks() {
    const allBooks = await getRequest("/books");
    if (allBooks) {
      setBookList(allBooks);
    }
  }

  return (
    <div className="container">
      <div className="row gy-5 mt-5">
        {bookList.map((book) => (
          <div className="col-md-4" key={book.bookId}>
            <Card
              bookId={book.bookId}
              bookTitle={book.bookTitle}
              bookImageUrl={book.bookImageUrl}
              bookPrice={book.bookPrice}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
