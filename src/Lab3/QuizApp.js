import React, { useState } from 'react';
import Question from './Question';
import Score from './Score';
import './Quiz.css';

const QuizApp = () => {
  const [questions] = useState([
    {
      id: 1,
      question: "What is the capital of France?",
      options: ["Paris", "London", "Berlin", "Madrid"],
      answer: "Paris"
    },
    {
      id: 2,
      question: "What is the largest planet in our solar system?",
      options: ["Jupiter", "Saturn", "Mars", "Earth"],
      answer: "Jupiter"
    }
  ]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [quizEnd, setQuizEnd] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState([]);

  const handleAnswerOptionClick = (selectedOption) => {
    // Store selected answer
    setSelectedAnswers([...selectedAnswers, { questionId: questions[currentQuestion].id, answer: selectedOption }]);

    // Check if the answer is correct
    if (selectedOption === questions[currentQuestion].answer) {
      setScore(prevScore => prevScore + 1);
    }

    // Move to next question or end quiz
    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setQuizEnd(true);
    }
  };

  const handleReplay = () => {
    setCurrentQuestion(0);
    setScore(0);
    setQuizEnd(false);
    setSelectedAnswers([]);
  };

  return (
    <div className="quiz-container">
      {quizEnd ? (
        <Score score={score} onReplay={handleReplay} />
      ) : (
        <Question 
          questionNumber={currentQuestion + 1}
          question={questions[currentQuestion].question}
          options={questions[currentQuestion].options}
          onSelectAnswer={handleAnswerOptionClick}
        />
      )}
    </div>
  );
};

export default QuizApp;
