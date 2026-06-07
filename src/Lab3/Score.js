import React from 'react';
import './Quiz.css';

const Score = ({ score, onReplay }) => {
  return (
    <div className="score-card">
      <h1 className="score-title">Quiz Ended</h1>
      <h2 className="score-text">Your Score: {score}</h2>
      <button className="replay-btn" onClick={onReplay}>Play Again</button>
    </div>
  );
};

export default Score;
