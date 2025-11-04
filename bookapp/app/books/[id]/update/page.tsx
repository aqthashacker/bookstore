"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";

export default function UpdateBookPage() {
  const router = useRouter();
  const { id } = useParams();

  const [bookTitle, setBookTitle] = useState("");
  const [bookImageUrl, setBookImageUrl] = useState("");
  const [bookPrice, setBookPrice] = useState<number | "">("");

  useEffect(() => {
    if (!id) return;

    fetch(`http://localhost:8081/books/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setBookTitle(data.bookTitle);
        setBookImageUrl(data.bookImageUrl);
        setBookPrice(data.bookPrice);
      })
      .catch((err) => console.error(err));
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch(`http://localhost:8081/books/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bookTitle, bookImageUrl, bookPrice }),
      });

      if (!response.ok) throw new Error("Update failed");

      router.push("/"); // back to book list
    } catch (err) {
      console.error(err);
      alert("Failed to update book");
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "600px" }}>
      <h2 className="text-2xl font-bold mb-6 text-center">Update Book</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Title */}
        <div>
          <label className="block mb-1 font-medium">Book Title</label>
          <input
            type="text"
            value={bookTitle}
            onChange={(e) => setBookTitle(e.target.value)}
            required
            className="w-full border rounded p-2"
          />
        </div>

        {/* Image URL */}
        <div>
          <label className="block mb-1 font-medium">Book Image URL</label>
          <input
            type="text"
            value={bookImageUrl}
            onChange={(e) => setBookImageUrl(e.target.value)}
            required
            className="w-full border rounded p-2"
          />
        </div>

        {/* Price */}
        <div>
          <label className="block mb-1 font-medium">Book Price</label>
          <input
            type="number"
            value={bookPrice}
            onChange={(e) => setBookPrice(Number(e.target.value))}
            required
            className="w-full border rounded p-2"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          Update Book
        </button>
      </form>
    </div>
  );
}
