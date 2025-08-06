import Papa from "papaparse";

export const exportToCsv = (data) => {
  const flattenedData = data.map((book) => ({
    index: book.index,
    isbn: book.isbn,
    title: book.title,
    authors: book.authors,
    publisher: book.publisher,
    likes: book.likes,
    review_count: book.reviews.length,
    reviews: book.reviews
      .map((r) => `"${r.author} (${r.company}): ${r.text}"`)
      .join("; "),
  }));

  const csv = Papa.unparse(flattenedData);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.setAttribute("download", "books.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
