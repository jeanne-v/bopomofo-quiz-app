import { useState } from "react";
import characters from "./data/characters";
import type { Character } from "./data/characters";
import Button from "./components/Button/Button";
import Keyboard from "./components/Keyboard/Keyboard";

interface Question {
  character: Character;
  answerStatus: "not answered" | "correct answer" | "incorrect answer";
}

export default function App() {
  const [questions, setQuestions] = useState<Question[] | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  function startNewQuiz() {
    const questions = characters.map(
      (character): Question => ({ character, answerStatus: "not answered" }),
    );

    setQuestions(questions);
    setCurrentQuestionIndex(0);
  }

  if (questions) {
    const currentQuestion = questions[currentQuestionIndex];

    return (
      <div className="bg-dark-purple min-h-screen p-4 flex justify-center items-center text-center text-white font-main">
        <main className="max-w-5xl flex flex-col gap-12 items-center">
          <div className="flex flex-col gap-12 md:gap-16">
            <div className="flex flex-col gap-8 md:gap-10">
              <p className="text-sec">
                Question {currentQuestionIndex + 1}/{questions.length}
              </p>
              <h1 className="text-7xl leading-none uppercase">
                {currentQuestion.character.value}
              </h1>
            </div>

            <Keyboard />
          </div>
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
