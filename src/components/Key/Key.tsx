interface KeyProps {
  children: React.ReactNode;
  handleClick: React.MouseEventHandler<HTMLButtonElement>;
}

export default function Key({ children, handleClick }: KeyProps) {
  return (
    <button
      onClick={handleClick}
      className="bg-middle-purple w-12 h-12 md:w-14 md:h-14 rounded-sm text-2xl leading-8 cursor-pointer"
    >
      {children}
    </button>
  );
}
