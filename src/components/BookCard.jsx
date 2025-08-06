import React, { useState } from "react";

const BookCard = ({ book }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="book-card" onClick={() => setIsExpanded(!isExpanded)}>
      <img
        src={book.cover}
        alt={`${book.title} cover`}
        className="card-cover"
      />
      <div className="card-content">
        <h4 className="card-title">{book.title}</h4>
        <p className="card-author">by {book.authors}</p>
        {isExpanded && (
          <div className="card-details">
            <p>
              <strong>ISBN:</strong> {book.isbn}
            </p>
            <p>
              <strong>Publisher:</strong> {book.publisher}
            </p>
            {book.reviews.length > 0 && (
              <div className="review-section-card">
                <h5>Reviews</h5>
                {book.reviews.map((review, i) => (
                  <p key={i}>
                    <small>&mdash; {review.text}</small>
                  </p>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default BookCard;
