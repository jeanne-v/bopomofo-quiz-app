import characters from "../../data/characters";
import Key from "../Key/Key";

export default function Keyboard() {
  return (
    <div className="max-w-87 md:max-w-184 flex flex-wrap justify-center gap-3">
      {characters.map((character, index) => {
        let classes = "";
        if (index === 11 || index === 21 || index === 31) {
          classes = "md:ml-7";
        } else if (index === 20 || index === 30 || index === 40) {
          classes = "md:mr-7";
        }

        return (
          <div key={character.symbol} className={classes}>
            <Key handleClick={() => {}}>{character.symbol}</Key>
          </div>
        );
      })}
    </div>
  );
}
