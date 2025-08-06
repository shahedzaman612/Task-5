import React, { useRef, useEffect } from "react";
import BookCard from "./BookCard";

const GalleryView = ({ books, loadMoreBooks }) => {
  const galleryEndRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        loadMoreBooks();
      }
    });

    if (galleryEndRef.current) {
      observer.observe(galleryEndRef.current);
    }

    return () => {
      if (galleryEndRef.current) {
        observer.unobserve(galleryEndRef.current);
      }
    };
  }, [loadMoreBooks]);

  return (
    <div className="gallery-container">
      <div className="book-grid">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
      <div ref={galleryEndRef} className="table-loading-indicator">
        <div className="spinner"></div>
        <p>Loading more books...</p>
      </div>
    </div>
  );
};

export default GalleryView;
