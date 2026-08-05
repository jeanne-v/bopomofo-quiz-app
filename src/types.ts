interface Character {
  symbol: string;
  value: string;
}

type Question =
  | {
      character: Character;
      answerStatus: "not answered";
    }
  | {
      character: Character;
      answerStatus: "correct answer";
    }
  | {
      character: Character;
      answerStatus: "incorrect answer";
      selectedAnswer: string;
    };

type AnswerStatus = "not answered" | "correct answer" | "incorrect answer";

export type { Character, Question, AnswerStatus };
