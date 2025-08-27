import React, { useState } from "react";
import Flashcard from "./Flashcard";
import FlashcardForm from "./FlashcardForm";
import "./App.css";

function App() {
  const initialFlashcards = [
    { question: "What is React?", answer: "A JavaScript library for building UIs" },
    { question: "What is JSX?", answer: "A syntax extension for JavaScript that looks like HTML" },
    { question: "What is a component?", answer: "A reusable piece of UI in React" },
    { question: "What is state in React?", answer: "An object that determines how a component renders and behaves" },
    { question: "What are props?", answer: "Inputs passed to components to configure them" },
    { question: "What is useState?", answer: "A React hook to manage state in functional components" },
    { question: "What is useEffect?", answer: "A React hook for handling side effects like fetching data" },
    { question: "What is virtual DOM?", answer: "A lightweight copy of the DOM used to optimize updates" },
    { question: "What is SPA?", answer: "Single Page Application - loads one page dynamically" },
    { question: "What is npm?", answer: "Node Package Manager for JavaScript libraries" }
  ];

  const [flashcards, setFlashcards] = useState(initialFlashcards);

  const addFlashcard = (card) => {
    setFlashcards([...flashcards, card]);
  };

  return (
    <div className="app-background">
      <div className="app-container">
        <h1 className="title">📚 Flashcard App</h1>
        <FlashcardForm addFlashcard={addFlashcard} />

        <div className="flashcards-container">
          {flashcards.map((card, index) => (
            <Flashcard
              key={index}
              question={card.question}
              answer={card.answer}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
