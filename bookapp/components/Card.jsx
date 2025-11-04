import React, { useState } from "react";
import { useRouter } from "next/navigation";
import "./Card.css";

export default function Card(props) {
  "use client";

  const { bookId, bookImageUrl, bookTitle, bookPrice } = props;
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleUpdateClick = () => {
    router.push(`/books/${bookId}/update`);
  };

  const handleDeleteClick = async () => {
    try {
      const response = await fetch(`http://localhost:8081/books/${bookId}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Failed to delete the book");

      setIsModalOpen(false); // close modal
      router.refresh();       // reload book list
    } catch (error) {
      console.error(error);
      alert("Error deleting the book");
    }
  };

  return (
    <>
      <div className="card shadow-sm border-0 rounded-3 h-100 mx-auto" style={{ maxWidth: "300px" }}>
        <img src={bookImageUrl} alt={bookTitle} className="card-img-top" />
        <div className="card-body text-center">
          <h5 className="card-title fw-bold">{bookTitle}</h5>
          <p className="card-text text-muted">Price: ${bookPrice}</p>
          <hr />
          <div style={{ display: "flex", justifyContent: "space-between", gap: "40px" }}>
            <button className="btn btn-primary" onClick={handleUpdateClick}>Update</button>
            <button className="btn btn-warning" onClick={() => setIsModalOpen(true)}>Delete</button>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="modal fade show" style={{ display: "block" }} tabIndex={-1}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirm Delete</h5>
                <button type="button" className="btn-close" onClick={() => setIsModalOpen(false)}></button>
              </div>
              <div className="modal-body">
                Are you sure you want to delete <strong>{bookTitle}</strong>?
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button className="btn btn-danger" onClick={handleDeleteClick}>Delete</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
