import App from "./App";
import { render, screen } from "@testing-library/react";
import userEvent, { type UserEvent } from "@testing-library/user-event";

vi.mock(import("./utils.ts"), async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    shuffleArray: vi.fn((arr) => arr),
  };
});

async function answerQuestions(user: UserEvent, answers: string[]) {
  for (const answer of answers) {
    await user.click(screen.getByRole("button", { name: answer }));

    if (screen.queryByRole("button", { name: "Next question" })) {
      await user.click(screen.getByRole("button", { name: "Next question" }));
    }
  }
}

describe("Quiz app integration tests", () => {
  it("should render start UI", () => {
    render(<App />);

    expect(screen.getByText("Test your Bopomofo knowledge")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Start quiz" })).toBeInTheDocument();
  });

  it("should show first question on start quiz btn click", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: "Start quiz" }));

    expect(screen.getByText("Question 1/41")).toBeInTheDocument();
    // because shuffleArray func is mocked, the array is not shuffled and the first question is "B"
    expect(screen.getByRole("heading", { name: "b" })).toBeInTheDocument();
  });

  it("should switch to next question if selected answer is correct", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: "Start quiz" }));
    // selects correct answer for first question
    await user.click(screen.getByRole("button", { name: "ㄅ" }));

    expect(screen.getByText("Question 2/41")).toBeInTheDocument();
    // next question in unshuffled array
    expect(screen.getByRole("heading", { name: "d" })).toBeInTheDocument();
  });

  it("should not switch to next question and show incorrect answer UI if selected answer is incorrect", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: "Start quiz" }));
    // selects incorrect answer for first question
    await user.click(screen.getByRole("button", { name: "ㄓ" }));

    // still on first question with wrong answer UI
    expect(screen.getByText("Question 1/41")).toBeInTheDocument();
    expect(screen.getByText("Wrong answer selected...")).toBeInTheDocument();

    // wrong answer styles for the incorrectly selected answer
    expect(screen.getByRole("button", { name: "ㄓ" })).toHaveClass("bg-light-red");
    expect(screen.getByRole("button", { name: "ㄓ" })).toHaveClass("text-dark-red");
    // correct styles for the actual correct answer
    expect(screen.getByRole("button", { name: "ㄅ" })).toHaveClass("bg-light-green");
    expect(screen.getByRole("button", { name: "ㄅ" })).toHaveClass("text-dark-green");
  });

  it("should switch to next question on incorrect answer UI next question btn click", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: "Start quiz" }));
    // selects incorrect answer for first question
    await user.click(screen.getByRole("button", { name: "ㄓ" }));

    // it renders wrong answer UI
    expect(screen.getByText("Wrong answer selected...")).toBeInTheDocument();
    // switch to next question
    await user.click(screen.getByRole("button", { name: "Next question" }));

    // switched to second question !
    expect(screen.getByText("Question 2/41")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "d" })).toBeInTheDocument();
    // wrong answer selected msg is not visible anymore
    expect(screen.queryByText("Wrong answer selected...")).not.toBeInTheDocument();
  });

  it("should show results UI with score and characters to review after all questions have been anwered", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: "Start quiz" }));
    await answerQuestions(user, [
      "ㄅ",
      "ㄉ",
      "ˇ",
      "ˋ",
      "ㄓ",
      "ˊ",
      "˙",
      "ㄚ",
      "ㄞ",
      "ㄢ",
      "ㄦ",
      "ㄆ",
      "ㄊ",
      "ㄍ",
      "ㄐ",
      "ㄔ",
      "ㄗ",
      "ㄧ",
      "ㄛ",
      "ㄟ",
      "ㄣ",
      "ㄇ",
      "ㄋ",
      "ㄎ",
      "ㄑ",
      "ㄕ",
      "ㄘ",
      "ㄨ",
      "ㄜ",
      "ㄠ",
      "ㄤ",
      "ㄈ",
      "ㄖ", // incorrect answer for L question (correct answer : ㄌ)
      "ㄏ",
      "ㄒ",
      "ㄌ", // incorrect answer for R question (correct answer : ㄖ)
      "ㄙ",
      "ㄩ",
      "ㄝ",
      "ㄡ",
      "ㄥ",
    ]);

    expect(screen.getByText("39/41")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Start new quiz" })).toBeInTheDocument();
    expect(screen.getByText("ㄌ")).toBeInTheDocument();
    expect(screen.getByText("ㄖ")).toBeInTheDocument();
  }, 10_000);

  it("should show see results btn instead on next question btn if last question is answered incorrectly", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: "Start quiz" }));
    await answerQuestions(user, [
      "ㄅ",
      "ㄉ",
      "ˇ",
      "ˋ",
      "ㄓ",
      "ˊ",
      "˙",
      "ㄚ",
      "ㄞ",
      "ㄢ",
      "ㄦ",
      "ㄆ",
      "ㄊ",
      "ㄍ",
      "ㄐ",
      "ㄔ",
      "ㄗ",
      "ㄧ",
      "ㄛ",
      "ㄟ",
      "ㄣ",
      "ㄇ",
      "ㄋ",
      "ㄎ",
      "ㄑ",
      "ㄕ",
      "ㄘ",
      "ㄨ",
      "ㄜ",
      "ㄠ",
      "ㄤ",
      "ㄈ",
      "ㄌ",
      "ㄏ",
      "ㄒ",
      "ㄖ",
      "ㄙ",
      "ㄩ",
      "ㄝ",
      "ㄡ",
    ]);
    //selects incorrect answer for last question (correct answer : ㄥ)
    await user.click(screen.getByRole("button", { name: "ㄦ" }));

    expect(screen.getByRole("button", { name: "See results" })).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Next question" }),
    ).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "See results" }));

    // shows results UI
    expect(screen.getByText("40/41")).toBeInTheDocument();
  }, 10_000);

  it("should restart quiz on start new quiz btn click", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: "Start quiz" }));
    // answer all questions
    await answerQuestions(user, [
      "ㄅ",
      "ㄉ",
      "ˇ",
      "ˋ",
      "ㄓ",
      "ˊ",
      "˙",
      "ㄚ",
      "ㄞ",
      "ㄢ",
      "ㄦ",
      "ㄆ",
      "ㄊ",
      "ㄍ",
      "ㄐ",
      "ㄔ",
      "ㄗ",
      "ㄧ",
      "ㄛ",
      "ㄟ",
      "ㄣ",
      "ㄇ",
      "ㄋ",
      "ㄎ",
      "ㄑ",
      "ㄕ",
      "ㄘ",
      "ㄨ",
      "ㄜ",
      "ㄠ",
      "ㄤ",
      "ㄈ",
      "ㄌ",
      "ㄏ",
      "ㄒ",
      "ㄖ",
      "ㄙ",
      "ㄩ",
      "ㄝ",
      "ㄡ",
      "ㄥ",
    ]);
    await user.click(screen.getByRole("button", { name: "Start new quiz" }));

    expect(screen.getByText("Question 1/41")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "b" })).toBeInTheDocument();
  }, 10_000);
});
