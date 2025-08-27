import React, { useState } from "react";
import "./App.css";

function Flashcard({ question, answer }) {
  const [showAnswer, setShowAnswer] = useState(false);

  return (
    <div className="flashcard">
      <h3 className="flashcard-question">{question}</h3>
      
      {showAnswer && <p className="flashcard-answer">{answer}</p>}
      
      <button 
        onClick={() => setShowAnswer(!showAnswer)} 
        className="check-btn"
      >
        {showAnswer ? "🙈 Hide Answer" : "✅ Check Answer"}
      </button>
    </div>
  );
}

export default Flashcard;
