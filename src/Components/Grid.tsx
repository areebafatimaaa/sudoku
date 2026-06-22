import classNames from "classnames";

interface Props {
  board: (number | null)[][];
  puzzle: (number | null)[][];
  solution: (number | null)[][];
  inputHandler: (r: number, c: number, value: number | null) => void;
  selected: number[];
  setSelected: React.Dispatch<React.SetStateAction<number[]>>;
}

const Grid = ({
  board,
  puzzle,
  solution,
  inputHandler,
  selected,
  setSelected,
}: Props) => {
  return (
    <div>
      <div className="container">
        <table className="table">
          <tbody>
            {board.map((row, rIdx) => {
              return (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => {
                    const prefilled = puzzle[rIdx][cIdx] != null;
                    const cellNames = classNames("cell", {
                      sameRow: selected && selected[0] === rIdx,
                      sameCol: selected && selected[1] === cIdx,
                      sameBox:
                        selected &&
                        Math.floor(rIdx / 3) === Math.floor(selected[0] / 3) &&
                        Math.floor(cIdx / 3) === Math.floor(selected[1] / 3),
                      selected:
                        selected &&
                        selected[0] === rIdx &&
                        selected[1] === cIdx,
                      sameNum:
                        selected.length != 0 &&
                        cell != null &&
                        cell === board[selected[0]][selected[1]],
                    });

                    const inputNames = classNames({
                      correct: solution[rIdx][cIdx] === cell && !prefilled,
                      incorrect: solution[rIdx][cIdx] != cell,
                    });
                    return (
                      <td key={cIdx} className={cellNames}>
                        <input
                          type="text"
                          maxLength={1}
                          value={cell === null ? "" : cell.toString()}
                          readOnly={prefilled}
                          className={inputNames}
                          onChange={(e) => {
                            setSelected([rIdx, cIdx]);
                            inputHandler(
                              rIdx,
                              cIdx,
                              e.target.value === ""
                                ? null
                                : parseInt(e.target.value),
                            );
                          }}
                          onFocus={() => {
                            setSelected([rIdx, cIdx]);
                          }}
                        />
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Grid;
