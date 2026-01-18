
// App.jsx
import React, { useState } from 'react';
import './App.css'; // Import the CSS file

const questions = [

  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Tool Markup Language",
      "Hyper Text Markup Language",
      "High Text Markup Language",
      "Hyperlinks Text Mark Language"
    ],
    correctAnswer: 1
  },
  {
    question: "What is the capital of France?",
    options: ["Paris", "London", "Berlin", "Madrid"],
    correctAnswer: 0
  },
  {
    question: "What is 2 + 2?",
    options: ["3", "4", "5", "6"],
    correctAnswer: 1
  },
  {
    question: "What is the largest planet in our solar system?",
    options: ["Earth", "Mars", "Jupiter", "Saturn"],
    correctAnswer: 2
  },
  {
    question: "Who wrote 'Romeo and Juliet'?",
    options: ["William Shakespeare", "Charles Dickens", "Jane Austen", "Mark Twain"],
    correctAnswer: 0
  }
];

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleOptionChange = (index) => {
    setSelectedOption(index);
  };

  const handleNext = () => {
    if (selectedOption === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
    setSelectedOption(null);
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setScore(0);
    setShowResult(false);
  };

  if (showResult) {
    return (
      <div className="result-container">
        <h2>Quiz Completed</h2>
        <p>Your score: {score} out of {questions.length}</p>
        <button className="restart-btn" onClick={handleRestart}>Restart Quiz</button>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
        ></div>
      </div>
      <h2 className="question-number">Question {currentQuestion + 1} of {questions.length}</h2>
      <p className="question-text">{questions[currentQuestion].question}</p>
      <form className="options-form">
        {questions[currentQuestion].options.map((option, index) => (
          <div key={index} className="option-item">
            <input
              type="radio"
              name="option"
              value={index}
              checked={selectedOption === index}
              onChange={() => handleOptionChange(index)}
              className="option-radio"
            />
            <label className="option-label">{option}</label>
          </div>
        ))}
      </form>
      <button
        className={`next-btn ${selectedOption !== null ? 'enabled' : ''}`}
        onClick={handleNext}
        disabled={selectedOption === null}
      >
        Next
      </button>
    </div>
  );
}

export default App;



