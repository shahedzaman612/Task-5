import React, { useState, useRef, useEffect } from "react";
import { VscChevronDown, VscChevronUp } from "react-icons/vsc";
import ExpandedRow from "./ExpandedRow";

const BookTable = ({ books, loadMoreBooks }) => {
  const [expandedBookId, setExpandedBookId] = useState(null);
  const tableEndRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        loadMoreBooks();
      }
    });

    if (tableEndRef.current) {
      observer.observe(tableEndRef.current);
    }

    return () => {
      if (tableEndRef.current) {
        observer.unobserve(tableEndRef.current);
      }
    };
  }, [loadMoreBooks]);

  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>ISBN</th>
            <th>Title</th>
            <th>Author(s)</th>
            <th>Publisher</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <React.Fragment key={book.id}>
              <tr
                onClick={() =>
                  setExpandedBookId(expandedBookId === book.id ? null : book.id)
                }
                className={expandedBookId === book.id ? "expanded-row" : ""}
              >
                <td>
                  {expandedBookId === book.id ? (
                    <VscChevronUp />
                  ) : (
                    <VscChevronDown />
                  )}{" "}
                  {book.index}
                </td>
                <td>{book.isbn}</td>
                <td>{book.title}</td>
                <td>{book.authors}</td>
                <td>{book.publisher}</td>
              </tr>
              {expandedBookId === book.id && (
                <tr>
                  <ExpandedRow book={book} />
                </tr>
              )}
            </React.Fragment>
          ))}
        </tbody>
      </table>
      <div ref={tableEndRef} className="table-loading-indicator">
        <div className="spinner"></div>
        <p>Loading more books...</p>
      </div>
    </div>
  );
};

export default BookTable;
