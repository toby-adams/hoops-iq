import type { Difficulty } from '../data/scenarios';
import { PASS_RATE } from '../game/levels';

interface LevelSummaryProps {
	level: Difficulty;
	correct: number;
	total: number;
	passed: boolean;
	isLastLevel: boolean;
	onContinue: () => void;
}

export default function LevelSummary({
	level,
	correct,
	total,
	passed,
	isLastLevel,
	onContinue,
}: LevelSummaryProps) {
	const formattedLevel = level.charAt(0).toUpperCase() + level.slice(1);
	const buttonText = !passed
		? "Try again"
		: isLastLevel
			? "See final results"
			: "Next level →";

	return (
		<section className="card">
			<h2>{formattedLevel} level complete</h2>
			<p>{correct} of {total} correct</p>
			<p>
				{passed
					? "Great job! Keep up the good work."
					: `You need ${Math.round(PASS_RATE * 100)}% to move on`}
			</p>
			<button className="next" onClick={onContinue}>
				{buttonText}
			</button>
		</section>
	);
}
