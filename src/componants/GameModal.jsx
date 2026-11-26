function GameModal({ gameStatus, solutionWord, onRestart }) {
  const won = gameStatus === "WON";

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>{won ? "Congratulations!" : "Game Over!"}</h2>

        <p>
          {won
            ? "You are a genius! 😎!"
            : "Oops! Try again!"}
        </p>

        <p>
          The correct word was: <strong>{solutionWord}</strong>
        </p>

        <button onClick={onRestart}>
          Play Again
        </button>
      </div>
    </div>
  );
}

export default GameModal;
