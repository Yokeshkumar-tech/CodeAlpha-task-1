import React, { useState } from "react";
import "./App.css";

function FlashcardForm({ addFlashcard }) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!question || !answer) return;
    addFlashcard({ question, answer });
    setQuestion("");
    setAnswer("");
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        type="text"
        placeholder="Enter Question"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        className="input-box"
      />
      <textarea
        placeholder="Enter Answer"
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        className="textarea-box"
        rows="3"
      />
      <button type="submit" className="add-btn">➕ Add</button>
    </form>
  );
}

export default FlashcardForm;
