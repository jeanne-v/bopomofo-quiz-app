import type { AnswerStatus } from "../../types";

interface KeyProps {
  children: React.ReactNode;
  handleClick: React.MouseEventHandler<HTMLButtonElement>;
  variant?: AnswerStatus;
  disabled?: boolean;
}

export default function Key({
  children,
  handleClick,
  disabled = false,
  variant = "not answered",
}: KeyProps) {
  let variantStyles = "bg-middle-purple text-white";

  if (variant === "incorrect answer") {
    variantStyles = "bg-light-red text-dark-red";
  } else if (variant === "correct answer") {
    variantStyles = "bg-light-green text-dark-green";
  }

  return (
    <button
      onClick={handleClick}
      disabled={disabled}
      className={`${variantStyles} w-12 h-12 md:w-14 md:h-14 rounded-sm text-2xl leading-8 cursor-pointer`}
    >
      {children}
    </button>
  );
}
