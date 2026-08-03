import Button from "./components/Button/Button";

export default function App() {
  return (
    <div className="bg-dark-purple min-h-screen p-4 sm:p-6 flex justify-center items-center text-center text-white font-main">
      <main className="max-w-5xl flex flex-col gap-12 items-center">
        <h1>注音符號練習</h1>
        <h2>Test your Bopomofo knowledge</h2>
        <Button handleClick={() => {}}>Start quiz</Button>
      </main>
    </div>
  );
}
