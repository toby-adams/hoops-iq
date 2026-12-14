import { useState } from 'react';
import type { Scenario } from '../data/scenarios';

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