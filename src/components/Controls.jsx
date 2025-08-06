import React from "react";
import { VscRefresh, VscTable, VscGist } from "react-icons/vsc";
import { exportToCsv } from "../utils/csvExporter";

const Controls = ({
  language,
  onLanguageChange,
  seed,
  onSeedChange,
  onRandomSeed,
  likes,
  onLikesChange,
  reviews,
  onReviewsChange,
  view,
  onViewChange,
  books,
}) => {
  return (
    <div className="controls-panel">
      <div className="control-group">
        <label>Language:</label>
        <select
          value={language}
          onChange={(e) => onLanguageChange(e.target.value)}
        >
          <option value="en_US">English (US)</option>
          <option value="de_DE">German (Germany)</option>
          <option value="ja_JP">Japanese (Japan)</option>
        </select>
      </div>
      <div className="control-group seed-input">
        <label>Seed:</label>
        <input
          type="number"
          value={seed}
          onChange={(e) => onSeedChange(e.target.value)}
        />
        <button onClick={onRandomSeed} className="icon-button">
          <VscRefresh />
        </button>
      </div>
      <div className="control-group">
        <label>Likes:</label>
        <input
          type="range"
          min="0"
          max="10"
          step="0.1"
          value={likes}
          onChange={(e) => onLikesChange(Number(e.target.value))}
        />
        <span>{likes}</span>
      </div>
      <div className="control-group">
        <label>Reviews:</label>
        <input
          type="number"
          min="0"
          step="0.1"
          value={reviews}
          onChange={(e) => onReviewsChange(Number(e.target.value))}
        />
      </div>
      <div className="control-group view-toggle">
        <button
          onClick={() => onViewChange("table")}
          className={view === "table" ? "icon-button active" : "icon-button"}
        >
          <VscTable />
        </button>
        <button
          onClick={() => onViewChange("gallery")}
          className={view === "gallery" ? "icon-button active" : "icon-button"}
        >
          <VscGist />
        </button>
      </div>
      <button onClick={() => exportToCsv(books)} className="export-button">
        Export CSV
      </button>
    </div>
  );
};

export default Controls;
