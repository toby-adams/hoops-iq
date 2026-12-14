import { useState } from 'react';
import { scenarios } from './data/scenarios';
import QuestionCard from './components/QuestionCard';
import Scoreboard from './components/Scoreboard';
import { applyAnswer, initialState } from './game/scoring';
import './App.css';

export default function App() {
  const [index, setIndex] = useState(0);
  const [game, setGame] = useState(initialState);
  const scenario = scenarios[index];

  function handleAnswer(isCorrect: boolean) {
    setGame((g) => applyAnswer(g, scenario.difficulty, isCorrect));
  }

  function handleNext() {
    setIndex((i) => (i + 1) % scenarios.length);
  }

  return (
    <main className="app">
      <h1>Hoops IQ</h1>
      <p className="progress">
        Play {index + 1} of {scenarios.length}
      </p>
      <Scoreboard game={game} />
      <QuestionCard
        key={scenario.id}
        scenario={scenario}
        onAnswer={handleAnswer}
        onNext={handleNext}
      />
    </main>
  );
}