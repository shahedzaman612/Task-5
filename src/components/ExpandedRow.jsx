import React from "react";

const ExpandedRow = ({ book }) => {
  return (
    <td colSpan="5" className="expanded-row-content">
      <div className="expanded-header">
        <img
          src={book.cover}
          alt={`${book.title} cover`}
          className="book-cover"
        />
        <div className="header-text">
          <h3>
            {book.title} <span className="book-format">Paperback</span>
          </h3>
          <p>by {book.authors}</p>
          <p>{book.publisher}</p>
        </div>
      </div>
      {book.reviews.length > 0 && (
        <div className="review-section">
          <h4>Review</h4>
          {book.reviews.map((review, i) => (
            <p key={i}>
              &mdash; {review.text}
              <br />
              <small>
                &mdash; {review.author}, {review.company}
              </small>
            </p>
          ))}
        </div>
      )}
    </td>
  );
};

export default ExpandedRow;
