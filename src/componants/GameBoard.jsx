import Row from "./Row";
function GameBoard({ pastGuesses, currentGuess }) {
  return (
    <div className="game-board">
      {Array.from({ length: 6 }).map((_, index) => {
        let guess = "";
        let statuses = [];

        if (pastGuesses[index]) {
          guess = pastGuesses[index].word;
          statuses = pastGuesses[index].statuses;
        } else if (index === pastGuesses.length) {
          guess = currentGuess;
        }

        return (
          <Row
            key={index}
            guess={guess}
            statuses={statuses}
          />
        );
      })}
    </div>
  );
}

export default GameBoard;
