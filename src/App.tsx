import { useEffect, useState } from "react";
import Grid from "./Components/Grid";
import Controls from "./Components/Controls";
import { fetchPuzzle } from "./fetching";

const App = () => {
  const [board, setBoard] = useState(
    Array(9)
      .fill(null)
      .map(() => Array(9).fill(null)),
  );
  const [puzzle, setPuzzle] = useState(
    Array(9)
      .fill(null)
      .map(() => Array(9).fill(null)),
  );

  const [solution, setSolution] = useState(
    Array(9)
      .fill(null)
      .map(() => Array(9).fill(null)),
  );

  const [selected, setSelected] = useState<number[]>([]);
  useEffect(() => {
    fetchPuzzle(setBoard, setPuzzle, setSolution);
  }, []);

  const handleInput = (r: number, c: number, value: number | null) => {
    if (value === null || (value >= 1 && value <= 9)) {
      const newBoard = board.map((row, rIdx) =>
        row.map((cell, cIdx) => (cIdx === c && rIdx === r ? value : cell)),
      );
      setBoard(newBoard);
    }
  };

  return (
    <div>
      <h2>Sudoku</h2>
      <Grid
        board={board}
        puzzle={puzzle}
        solution={solution}
        inputHandler={handleInput}
        selected={selected}
        setSelected={setSelected}
      />
      <Controls
        puzzle={puzzle}
        setSelected={setSelected}
        setBoard={setBoard}
        setPuzzle={setPuzzle}
        setSolution={setSolution}
      />
    </div>
  );
};

export default App;
