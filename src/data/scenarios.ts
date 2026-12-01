export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Scenario {
  id: number;
  difficulty: Difficulty;
  situation: string;
  choices: string[];
  correctIndex: number;
  explanation: string;
  video?: { youtubeId: string; start: number; end: number };
}

export const scenarios: Scenario[] = [
  {
    id: 1,
    difficulty: 'easy',
    situation:
      'A player catches the ball while standing still, lifts his pivot foot, then sets it back down before starting his dribble.',
    choices: ['Legal play', 'Traveling', 'Double dribble', 'Carrying'],
    correctIndex: 1,
    explanation:
      'Once you lift your pivot foot, you have to pass or shoot before it comes back down. Putting it back down before dribbling is a travel.',
  },
  {
    id: 2,
    difficulty: 'easy',
    situation:
      'A player dribbles the ball with both hands at the same time, then continues dribbling with one hand.',
    choices: ['Legal play', 'Traveling', 'Double dribble', 'Carrying'],
    correctIndex: 2,
    explanation:
      'A dribble ends when both hands touch the ball at the same time. Starting to dribble again after that is a double dribble.',
  },
  {
    id: 3,
    difficulty: 'easy',
    situation:
      'While dribbling, a player turns his hand under the ball so it comes to rest in his palm for a moment, then keeps dribbling.',
    choices: ['Legal play', 'Traveling', 'Double dribble', 'Carrying'],
    correctIndex: 3,
    explanation:
      "Carrying (palming) is called when the dribbler's hand goes under the ball and the ball comes to rest in it before he continues dribbling.",
  },
  {
    id: 4,
    difficulty: 'easy',
    situation:
      'The offense has the ball. The 24-second shot clock runs out while a player is still dribbling, and no shot has been taken.',
    choices: ['Legal play', 'Shot clock violation', '8-second violation', 'Backcourt violation'],
    correctIndex: 1,
    explanation:
      'NBA teams have 24 seconds to shoot. If the clock expires before a shot is released, it is a shot clock violation and the other team gets the ball.',
  },
  {
    id: 5,
    difficulty: 'medium',
    situation:
      'While driving to the basket, a player catches a pass in midair, lands on his left foot, steps onto his right foot, and shoots.',
    choices: ['Legal play', 'Traveling', 'Double dribble', 'Carrying'],
    correctIndex: 0,
    explanation:
      'A player who gathers the ball while moving may take two steps before passing or shooting. Left foot, right foot, shot is legal.',
  },
  {
    id: 6,
    difficulty: 'medium',
    situation:
      'A player releases a shot with 1 second left on the shot clock. The buzzer sounds while the ball is in the air, then the ball hits the rim and bounces out.',
    choices: ['Legal play', 'Shot clock violation', 'Goaltending', 'Jump ball'],
    correctIndex: 0,
    explanation:
      'The shot was released before the shot clock expired and it hit the rim, so there is no violation. The ball is live and either team can get the rebound.',
  },
  {
    id: 7,
    difficulty: 'medium',
    situation:
      'A defender sets his feet outside the restricted area, squarely in front of a driving player, before the driver leaves the floor. The driver runs into his chest.',
    choices: ['Blocking foul on the defender', 'Offensive foul (charge)', 'Legal play, no call', 'Flagrant foul'],
    correctIndex: 1,
    explanation:
      'The defender established a legal guarding position outside the restricted area before the driver went up, so the contact is an offensive foul, also called a charge.',
  },
  {
    id: 8,
    difficulty: 'hard',
    situation:
      'In the second quarter, a player jumps from the frontcourt, catches an inbound pass in the air, and lands in the backcourt while holding the ball.',
    choices: ['Legal play', 'Traveling', 'Backcourt violation', 'Carrying'],
    correctIndex: 2,
    explanation:
      'He had frontcourt status before landing in the backcourt with the ball, so it is a backcourt violation. In the last two minutes of the fourth quarter or overtime, this same play would be legal.',
  },
  {
    id: 9,
    difficulty: 'hard',
    situation:
      'A defender stands in the paint for more than three seconds without actively guarding any offensive player.',
    choices: ['Legal play', 'Offensive 3 seconds', 'Defensive 3 seconds', 'Blocking foul'],
    correctIndex: 2,
    explanation:
      'The NBA does not allow a defender to stay in the lane for more than three seconds unless he is actively guarding an opponent. The penalty is a technical foul: one free throw, and the offense keeps the ball.',
  },
];