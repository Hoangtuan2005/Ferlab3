import React from 'react';
import './Quiz.css';

const Question = ({ questionNumber, question, options, onSelectAnswer }) => {
  return (
    <div className="question-card">
      <h2 className="question-title">Question {questionNumber}</h2>
      <p className="question-text">{question}</p>
      <div className="options-container">
        {options.map((option, index) => (
          <button 
            key={index} 
            className="option-btn"
            onClick={() => onSelectAnswer(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Question;
