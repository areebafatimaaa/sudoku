import { fetchPuzzle } from "../fetching";

interface Props {
  puzzle: any[][];
  setSelected: React.Dispatch<React.SetStateAction<number[]>>;
  setBoard: React.Dispatch<React.SetStateAction<any[][]>>;
  setPuzzle: React.Dispatch<React.SetStateAction<any[][]>>;
  setSolution: React.Dispatch<React.SetStateAction<any[][]>>;
}

const Controls = ({
  puzzle,
  setSelected,
  setBoard,
  setPuzzle,
  setSolution,
}: Props) => {
  const handleReset = () => {
    setBoard(puzzle);
    setSelected([]);
  };

  const handeNew = () => {
    fetchPuzzle(setBoard, setPuzzle, setSolution);
    setSelected([]);
  };

  return (
    <div className="controls">
      <button
        className="controlBtn"
        onClick={() => {
          handleReset();
        }}
      >
        Reset
      </button>
      <button
        className="controlBtn"
        onClick={() => {
          handeNew();
        }}
      >
        New Puzzle
      </button>
    </div>
  );
};

export default Controls;
