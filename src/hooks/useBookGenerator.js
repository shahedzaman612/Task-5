import { useState, useEffect, useCallback } from "react";
import { faker } from "@faker-js/faker";
import { generateBook } from "../utils/dataGenerator";

const INITIAL_BOOKS_COUNT = 20;
const BATCH_SIZE = 10;

export const useBookGenerator = () => {
  const [books, setBooks] = useState([]);
  const [language, setLanguage] = useState("en_US");
  const [seed, setSeed] = useState(
    faker.number.int({ min: 1000000, max: 9999999 })
  );
  const [likes, setLikes] = useState(3.7);
  const [reviews, setReviews] = useState(4.7);
  const [page, setPage] = useState(0);

  const generateRandomSeed = useCallback(() => {
    setSeed(faker.number.int({ min: 1000000, max: 9999999 }));
  }, []);

  const generateAndSetBooks = useCallback(
    (count) => {
      const newBooks = Array.from({ length: count }, (_, i) =>
        generateBook(page * BATCH_SIZE + i + 1, language, likes, reviews)
      );
      return newBooks;
    },
    [language, likes, reviews, page]
  );

  useEffect(() => {
    faker.seed(Number(seed));
    setPage(0);
    const initialBooks = Array.from({ length: INITIAL_BOOKS_COUNT }, (_, i) =>
      generateBook(i + 1, language, likes, reviews)
    );
    setBooks(initialBooks);
  }, [language, seed, likes, reviews]);

  const loadMoreBooks = useCallback(() => {
    faker.seed(Number(seed) + page + 1);
    const newBooks = Array.from({ length: BATCH_SIZE }, (_, i) =>
      generateBook(books.length + i + 1, language, likes, reviews)
    );
    setBooks((prevBooks) => [...prevBooks, ...newBooks]);
    setPage((prevPage) => prevPage + 1);
  }, [books.length, language, likes, reviews, seed, page]);

  return {
    books,
    language,
    setLanguage,
    seed,
    setSeed,
    generateRandomSeed,
    likes,
    setLikes,
    reviews,
    setReviews,
    loadMoreBooks,
  };
};
