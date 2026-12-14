import { useState } from 'react';
import { scenarios } from './data/scenarios';
import type { Difficulty } from './data/scenarios';
import QuestionCard from './components/QuestionCard';
import Scoreboard from './components/Scoreboard';
import LevelSummary from './components/LevelSummary';
import { applyAnswer, initialState } from './game/scoring';
import { scenariosForLevel, passedLevel, nextLevel } from './game/levels';
import './App.css';

type Phase = 'playing' | 'levelComplete' | 'finished';

export default function App() {
  const [level, setLevel] = useState<Difficulty>('easy');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [levelCorrect, setLevelCorrect] = useState(0);
  const [phase, setPhase] = useState<Phase>('playing');
  const [game, setGame] = useState(initialState);

  const levelScenarios = scenariosForLevel(scenarios, level);
  const scenario = levelScenarios[questionIndex];
  const passed = passedLevel(levelCorrect, levelScenarios.length);

  function handleAnswer(isCorrect: boolean) {
    setGame((g) => applyAnswer(g, scenario.difficulty, isCorrect));
    if (isCorrect) setLevelCorrect((c) => c + 1);
  }

  function handleNext() {
    if (questionIndex + 1 < levelScenarios.length) {
      setQuestionIndex((i) => i + 1);
    } else {
      setPhase('levelComplete');
    }
  }

  function handleContinue() {
    if (passed) {
      const next = nextLevel(level);
      if (next === null) {
        setPhase('finished');
        return;
      }
      setLevel(next);
    }
    // passed → start the next level; failed → retry the same level
    setQuestionIndex(0);
    setLevelCorrect(0);
    setPhase('playing');
  }

  function handleRestart() {
    setLevel('easy');
    setQuestionIndex(0);
    setLevelCorrect(0);
    setGame(initialState);
    setPhase('playing');
  }

  return (
    <main className="app">
      <h1>Hoops IQ</h1>
      <Scoreboard game={game} />

      {phase === 'playing' && (
        <>
          <p className="progress">
            Level: {level.toUpperCase()} · Play {questionIndex + 1} of {levelScenarios.length}
          </p>
          <QuestionCard
            key={scenario.id}
            scenario={scenario}
            onAnswer={handleAnswer}
            onNext={handleNext}
          />
        </>
      )}

      {phase === 'levelComplete' && (
        <LevelSummary
          level={level}
          correct={levelCorrect}
          total={levelScenarios.length}
          passed={passed}
          isLastLevel={nextLevel(level) === null}
          onContinue={handleContinue}
        />
      )}

      {phase === 'finished' && (
        <div className="card">
          <h2>You finished Hoops IQ! 🏀</h2>
          <p>Final score: {game.score} · Best streak: {game.bestStreak}</p>
          <button className="next" onClick={handleRestart}>Play again</button>
        </div>
      )}
    </main>
  );
}