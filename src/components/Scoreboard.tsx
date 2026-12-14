import type { GameState } from '../game/scoring';
import { streakMultiplier } from '../game/scoring';

interface ScoreboardProps {
  game: GameState;
}

export default function Scoreboard({ game }: ScoreboardProps) {
  const multiplier = streakMultiplier(game.streak);
  const accuracy =
    game.answered === 0
      ? 0
      : Math.round((game.correct / game.answered) * 100);

  return (
    <section className="scoreboard" aria-label="Scoreboard">
      <div className="stat">
        <span>Score</span>
        <strong>{game.score}</strong>
      </div>
      <div className="stat">
        <span>Streak</span>
        <strong>
          {game.streak}
          {multiplier > 1 && ` ×${multiplier}`}
        </strong>
      </div>
      <div className="stat">
        <span>Best streak</span>
        <strong>{game.bestStreak}</strong>
      </div>
      <div className="stat">
        <span>Accuracy</span>
        <strong>
          {game.correct}/{game.answered} ({accuracy}%)
        </strong>
      </div>
    </section>
  );
}