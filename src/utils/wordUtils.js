export function evaluateGuess(guess, solution) {
  const statuses = Array(5).fill("absent");
  const solutionLetters = solution.split("");

  for (let i = 0; i < 5; i++) {
    if (guess[i] === solution[i]) {
      statuses[i] = "correct";
      solutionLetters[i] = null;
    }
  }

  for (let i = 0; i < 5; i++) {
    if (statuses[i] !== "correct") {
      const index = solutionLetters.indexOf(guess[i]);

      if (index !== -1) {
        statuses[i] = "present";
        solutionLetters[index] = null;
      }
    }
  }

  return statuses;
}
