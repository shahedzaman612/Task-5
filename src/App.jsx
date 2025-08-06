import React, { useState } from "react";
import { useBookGenerator } from "./hooks/useBookGenerator";
import Controls from "./components/Controls";
import BookTable from "./components/BookTable";
import GalleryView from "./components/GalleryView";
import "./index.css";

function App() {
  const {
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
  } = useBookGenerator();

  const [view, setView] = useState("table");

  return (
    <div className="app-container">
      <Controls
        language={language}
        onLanguageChange={setLanguage}
        seed={seed}
        onSeedChange={setSeed}
        onRandomSeed={generateRandomSeed}
        likes={likes}
        onLikesChange={setLikes}
        reviews={reviews}
        onReviewsChange={setReviews}
        view={view}
        onViewChange={setView}
        books={books}
      />

      {view === "table" ? (
        <BookTable books={books} loadMoreBooks={loadMoreBooks} />
      ) : (
        <GalleryView books={books} loadMoreBooks={loadMoreBooks} />
      )}
    </div>
  );
}

export default App;
