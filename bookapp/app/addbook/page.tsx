"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddBook() {
  const [bookTitle, setBookTitle] = useState("");
  const [bookImageUrl, setBookImageUrl] = useState("");
  const [bookPrice, setBookPrice] = useState<number | "">("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newBook = { bookTitle, bookImageUrl, bookPrice };

    try {
      const response = await fetch("http://localhost:8081/books", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newBook),
      });

      if (!response.ok) {
        throw new Error("Failed to add book");
      }

      // redirect back to home or books list
      router.push("/");
    } catch (error) {
      console.error("Error adding book:", error);
      alert("Failed to add book. Please try again.");
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "600px" }}>
      <h2 className="mb-4">Add a New Book</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Book Title</label>
          <input
            type="text"
            className="form-control"
            value={bookTitle}
            onChange={(e) => setBookTitle(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Book Image URL</label>
          <input
            type="text"
            className="form-control"
            value={bookImageUrl}
            onChange={(e) => setBookImageUrl(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Price ($)</label>
          <input
            type="number"
            className="form-control"
            value={bookPrice}
            onChange={(e) => setBookPrice(Number(e.target.value))}
            required
          />
        </div>

        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
          Add Book
        </button>
      </form>
    </div>
  );
}
