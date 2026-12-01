import { useState } from 'react';
import { scenarios } from './data/scenarios';
import QuestionCard from './components/QuestionCard';
import './App.css';

export default function App() {
  const [index, setIndex] = useState(0);
  const scenario = scenarios[index];

  function handleNext() {
    setIndex((i) => (i + 1) % scenarios.length);
  }

  return (
    <main className="app">
      <h1>Hoops IQ</h1>
      <p className="progress">
        Play {index + 1} of {scenarios.length}
      </p>
      <QuestionCard key={scenario.id} scenario={scenario} onNext={handleNext} />
    </main>
  );
}