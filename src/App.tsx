import { useState } from "react";
import characters from "./data/characters";
import type { Question } from "./types";
import Button from "./components/Button/Button";
import Keyboard from "./components/Keyboard/Keyboard";
import arrowRightIcon from "./assets/right-arrow.png";
import { shuffleArray } from "./utils";

export default function App() {
  const [questions, setQuestions] = useState<Question[] | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isQuizDone, setIsQuizDone] = useState(false);

  let isInIncorrectAnswerMode = false;

  if (questions && questions[currentQuestionIndex].answerStatus === "incorrect answer") {
    isInIncorrectAnswerMode = true;
  }

  const isOnLastQuestion =
    questions && currentQuestionIndex === questions.length - 1 ? true : false;

  function startNewQuiz() {
    const questions = characters.map(
      (character): Question => ({ character, answerStatus: "not answered" }),
    );

    shuffleArray(questions);

    setQuestions(questions);
    setCurrentQuestionIndex(0);
    setIsQuizDone(false);
  }

  function handleCharacterClick(characterSymbol: string) {
    if (!questions) return;
    const currentQuestion = questions[currentQuestionIndex];
    const correctAnswer = currentQuestion.character.symbol;

    const answerStatus =
      correctAnswer === characterSymbol ? "correct answer" : "incorrect answer";

    setQuestions((prevQuestions) => {
      if (!prevQuestions) return null;

      return prevQuestions.map((question, index): Question => {
        if (index !== currentQuestionIndex) {
          return question;
        }

        if (answerStatus === "incorrect answer") {
          return {
            ...question,
            answerStatus: "incorrect answer",
            selectedAnswer: characterSymbol,
          };
        } else {
          return { ...question, answerStatus: "correct answer" };
        }
      });
    });

    if (answerStatus === "correct answer") {
      if (!isOnLastQuestion) {
        setCurrentQuestionIndex((prevIndex) => prevIndex + 1);
      } else {
        setIsQuizDone(true);
      }
    }
  }

  function handleNextQuestionClick() {
    setCurrentQuestionIndex((prevIndex) => prevIndex + 1);
  }

  function handleSeeResultsBtnClick() {
    setIsQuizDone(true);
  }

  if (isQuizDone && questions) {
    const wronglyAnsweredCharacters: string[] = [];
    let correctAnsweredQuestionNb = 0;

    questions.forEach((question) => {
      if (question.answerStatus === "incorrect answer") {
        wronglyAnsweredCharacters.push(question.character.symbol);
      } else if (question.answerStatus === "correct answer") {
        correctAnsweredQuestionNb++;
      }
    });

    const hasPerfectScore = correctAnsweredQuestionNb === questions.length;

    return (
      <div className="bg-dark-purple min-h-screen p-4 md:p-6 flex justify-center items-center text-center text-white font-main">
        <main className="max-w-5xl flex flex-col gap-12 items-center">
          <h1 className="text-5xl leading-none md:text-7xl">
            {correctAnsweredQuestionNb}/{questions.length}
          </h1>
          {hasPerfectScore && <h2 className="text-sec">Perfect score !</h2>}
          <Button handleClick={startNewQuiz}>Start new quiz</Button>
          {!hasPerfectScore && (
            <div>
              <h2 className="text-sec">Review list :</h2>
              <div className="flex flex-wrap justify-center gap-4 mt-4">
                {wronglyAnsweredCharacters.map((char) => {
                  return (
                    <span className="text-sec" key={char}>
                      {char}
                    </span>
                  );
                })}
              </div>
            </div>
          )}
        </main>
      </div>
    );
  }

  if (questions) {
    const currentQuestion = questions[currentQuestionIndex];

    const isToneMarkQuestion = currentQuestion.character.value.includes("tone");

    return (
      <div className="bg-dark-purple min-h-screen p-4 flex justify-center items-center text-center text-white font-main">
        <main className="max-w-5xl flex flex-col gap-8 md:gap-10 items-center">
          <div className="flex flex-col gap-10 md:gap-12">
            <div className="flex flex-col items-center gap-8 md:gap-10">
              {isInIncorrectAnswerMode && (
                <p className="bg-light-red h-10 px-3 flex items-center text-dark-red rounded-sm">
                  Wrong answer selected...
                </p>
              )}

              <p className="text-2xl leading-8 md:text-sec md:leading-10">
                Question {currentQuestionIndex + 1}/{questions.length}
              </p>

              <h1
                className={`text-6xl md:text-7xl leading-none ${isToneMarkQuestion ? "" : "uppercase"}`}
              >
                {currentQuestion.character.value}
              </h1>
            </div>

            <Keyboard
              handleKeyClick={handleCharacterClick}
              currentQuestion={currentQuestion}
            />
          </div>
          {isInIncorrectAnswerMode && (
            <button
              onClick={
                isOnLastQuestion ? handleSeeResultsBtnClick : handleNextQuestionClick
              }
              className="h-10 pt-2 cursor-pointer flex gap-1 items-center text-2xl leading-8"
            >
              <span>{isOnLastQuestion ? "See results" : "Next question"}</span>
              <img className="h-8" src={arrowRightIcon} alt="" />
            </button>
          )}
        </main>
      </div>
    );
  }

  return (
    <div className="bg-dark-purple min-h-screen p-4 md:p-6 flex justify-center items-center text-center text-white font-main">
      <main className="max-w-5xl flex flex-col gap-12 items-center">
        <h1 className="text-5xl leading-none md:text-7xl">注音符號練習</h1>
        <h2 className="text-sec">Test your Bopomofo knowledge</h2>
        <Button handleClick={startNewQuiz}>Start quiz</Button>
      </main>
    </div>
  );
}
