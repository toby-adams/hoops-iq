import { useState } from 'react';
import type { Scenario } from '../data/scenarios';
import Court from './Court';

interface QuestionCardProps {
  scenario: Scenario;
  onAnswer: (isCorrect: boolean) => void;
  onNext: () => void;
}

export default function QuestionCard({ scenario, onAnswer, onNext }: QuestionCardProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const answered = selected !== null;
  const isCorrect = selected === scenario.correctIndex;

  return (
    <div className="card">
      <p className="difficulty">{scenario.difficulty.toUpperCase()}</p>
      <Court>
        <circle cx="25" cy="19" r="1" fill="#1d4ed8" />
        <circle cx="25" cy="17" r="1" fill="#d21900" />
      </Court>
      <p className="situation">{scenario.situation}</p>

      <div className="choices">
        {scenario.choices.map((choice, i) => {
          let className = 'choice';
          if (answered && i === scenario.correctIndex) className += ' correct';
          else if (answered && i === selected) className += ' wrong';

          return (
            <button
              key={choice}
              className={className}
              disabled={answered}
              onClick={() => {
                setSelected(i);
                onAnswer(i === scenario.correctIndex);
              }}
            >
              {choice}
            </button>
          );
        })}
      </div>

      {answered && (
        <div className="feedback">
          <h3>{isCorrect ? 'Good call!' : 'Not quite.'}</h3>
          <p>{scenario.explanation}</p>
          <button className="next" onClick={onNext}>
            Next play →
          </button>
        </div>
      )}
    </div>
  );
}