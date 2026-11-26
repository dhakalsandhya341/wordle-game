import { useState, useEffect } from "react";
import GameBoard from "./componants/GameBoard";
import Keyboard from "./componants/Keyboard";
import GameModal from "./componants/GameModal";
import { evaluateGuess } from "./utils/wordUtils";
import "./App.css";

function App() {
  const [solutionWord] = useState("SANDY");
  const [currentGuess, setCurrentGuess] = useState("");
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState("IN_PROGRESS");
  const [letterStatuses, setLetterStatuses] = useState({});

  function updateKeyboardColors(guess, statuses) {
    setLetterStatuses((previousStatuses) => {
      const updatedStatuses = { ...previousStatuses };

      const priority = {
        absent: 1,
        present: 2,
        correct: 3,
      };

      for (let i = 0; i < guess.length; i++) {
        const letter = guess[i];
        const newStatus = statuses[i];
        const oldStatus = updatedStatuses[letter];

        if (!oldStatus || priority[newStatus] > priority[oldStatus]) {
          updatedStatuses[letter] = newStatus;
        }
      }

      return updatedStatuses;
    });
  }

  function submitGuess() {
    if (gameStatus !== "IN_PROGRESS") return;
    if (currentGuess.length !== 5) return;

    const statuses = evaluateGuess(currentGuess, solutionWord);

    const newGuess = {
      word: currentGuess,
      statuses: statuses,
    };

    const updatedGuesses = [...pastGuesses, newGuess];

    setPastGuesses(updatedGuesses);
    updateKeyboardColors(currentGuess, statuses);

    if (currentGuess === solutionWord) {
      setGameStatus("WON");
    } else if (updatedGuesses.length === 6) {
      setGameStatus("LOST");
    }

    setCurrentGuess("");
  }

  function handleKeyPress(key) {
    if (gameStatus !== "IN_PROGRESS") return;

    if (key === "ENTER") {
      submitGuess();
      return;
    }

    if (key === "BACKSPACE") {
      setCurrentGuess((previousGuess) =>
        previousGuess.slice(0, -1)
      );
      return;
    }

    if (/^[A-Z]$/.test(key)) {
      setCurrentGuess((previousGuess) =>
        previousGuess.length < 5
          ? previousGuess + key
          : previousGuess
      );
    }
  }

  useEffect(() => {
    function handleKeyDown(event) {
      const key = event.key.toUpperCase();

      if (key === "ENTER") {
        handleKeyPress("ENTER");
      } else if (key === "BACKSPACE") {
        handleKeyPress("BACKSPACE");
      } else if (/^[A-Z]$/.test(key)) {
        handleKeyPress(key);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [currentGuess, pastGuesses, gameStatus]);

  function restartGame() {
    setCurrentGuess("");
    setPastGuesses([]);
    setLetterStatuses({});
    setGameStatus("IN_PROGRESS");
  }

  return (
    <div className="app">
      <header className="header">
        <h1>WORDLE</h1>
        <p>Guess the hidden 5-letter word</p>
      </header>

      <main>
        <GameBoard
          pastGuesses={pastGuesses}
          currentGuess={currentGuess}
        />

        <Keyboard
          letterStatuses={letterStatuses}
          onKeyPress={handleKeyPress}
        />
      </main>

      {gameStatus !== "IN_PROGRESS" && (
        <GameModal
          gameStatus={gameStatus}
          solutionWord={solutionWord}
          onRestart={restartGame}
        />
      )}
    </div>
  );
}

export default App;
