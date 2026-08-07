import { type Question, type AnswerStatus } from "../../types";
import characters from "../../data/characters";
import Key from "../Key/Key";

interface KeyboardProps {
  handleKeyClick: (keyValue: string) => void;
  currentQuestion: Question;
}

export default function Keyboard({ handleKeyClick, currentQuestion }: KeyboardProps) {
  const isInIncorrectAnswerMode = currentQuestion.answerStatus === "incorrect answer";

  return (
    <div className="max-w-87 md:max-w-184 flex flex-wrap justify-center gap-3">
      {characters.map((character, index) => {
        let classes = "";
        if (index === 11 || index === 21 || index === 31) {
          classes = "md:ml-7";
        } else if (index === 20 || index === 30 || index === 40) {
          classes = "md:mr-7";
        }

        let variant: AnswerStatus = "not answered";

        if (
          isInIncorrectAnswerMode &&
          character.symbol === currentQuestion.character.symbol
        ) {
          variant = "correct answer";
        }

        if (
          isInIncorrectAnswerMode &&
          character.symbol === currentQuestion.selectedAnswer
        ) {
          variant = "incorrect answer";
        }

        return (
          <div key={character.symbol} className={classes}>
            <Key
              disabled={isInIncorrectAnswerMode}
              handleClick={() => handleKeyClick(character.symbol)}
              variant={variant}
            >
              {character.symbol}
            </Key>
          </div>
        );
      })}
    </div>
  );
}
