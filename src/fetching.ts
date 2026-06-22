const SUDOKU_API = "https://sudoku-api.vercel.app/api/dosuku?query={newboard(limit:1){grids{value, solution}}}";

export const fetchPuzzle = async(setBoard:React.Dispatch<React.SetStateAction<any[][]>>, setPuzzle:React.Dispatch<React.SetStateAction<any[][]>>,setSolution:React.Dispatch<React.SetStateAction<any[][]>>)=>{
    const res = await fetch(SUDOKU_API)
    const data = await res.json()  
    
    const grids = data.newboard.grids[0]
    const puzzle = grids.value.map((row:(number|null)[])=>(row.map((cell)=>(cell===0?null:cell))))
    const solution = grids.solution

    setBoard(puzzle)
    setPuzzle(puzzle)
    setSolution(solution)
}