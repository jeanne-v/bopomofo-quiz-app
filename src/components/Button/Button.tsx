interface ButtonProps {
  children: React.ReactNode;
  handleClick: React.MouseEventHandler<HTMLButtonElement>;
}

export default function Button({ children, handleClick }: ButtonProps) {
  return (
    <button
      onClick={handleClick}
      className="bg-light-purple min-w-60 sm:min-w-70 py-4 px-6 rounded-sm cursor-pointer text-2xl leading-8"
    >
      {children}
    </button>
  );
}
