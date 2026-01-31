import { COLS, ROWS } from "@/constants";
import { Cell, Grid } from "@/types";

class World {
    private rows: number
    private cols: number
    private running: boolean
    private generation: number
    private grid: Cell[][];
    constructor(rows = ROWS, cols = COLS) {
        this.running = false
        this.generation = 0
        this.grid = this.createEmptyGrid()
        this.rows = rows
        this.cols = cols
    }

    /* ------------------ 状态 ------------------ */
    isRunning() {
        return this.running
    }

    getGeneration() {
        return this.generation
    }
    getGrid(): Cell[][] {
        return this.grid;
    }
    /* ------------------ 控制 ------------------ */
    start() {
        this.running = true
    }

    stop() {
        this.running = false
    }

    reset() {
        this.grid = this.createEmptyGrid()
        this.generation = 0
        this.running = false
    }

    toggleRunning() {
        this.running = !this.running
    }

    randomize() {
        this.grid = this.randomGrid()
        this.generation = 0
    }
    /* ------------------ 演化 ------------------ */
    step() {
        const next = this.createEmptyGrid()
        for (let r = 0; r < this.rows; r++) {
            for (let c = 0; c < this.cols; c++) {
                const alive = this.grid[r][c]
                const neighbors = this.countNeighbors(r, c)

                if (alive && (neighbors === 2 || neighbors === 3)) {
                    next[r][c] = 1
                } else if (!alive && neighbors === 3) {
                    next[r][c] = 1
                }
            }
        }
        this.grid = next
        this.generation++
    }
    /* ------------------ 编辑 ------------------ */
    toggleCell(row: number, col: number) {
        if (!this.inBounds(row, col)) return
        this.grid[row][col] = this.grid[row][col] ? 0 : 1
    }

    setCell(row: number, col: number, value: Cell) {
        if (!this.inBounds(row, col)) return
        this.grid[row][col] = value
    }

    /* ------------------ 内部工具 ------------------ */
    private createEmptyGrid(rows: number = ROWS, cols: number = COLS): Grid {
        return Array(rows).fill(null).map(() => Array(cols).fill(0));
    }

    private countNeighbors(row: number, col: number): number {
        let count = 0

        for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
                if (dr === 0 && dc === 0) continue
                const r = row + dr
                const c = col + dc
                if (this.inBounds(r, c) && this.grid[r][c]) {
                    count++
                }
            }
        }

        return count
    }

    private randomGrid(rows: number = ROWS, cols: number = COLS): Grid {
        return Array(rows).fill(null).map(() =>
            Array(cols).fill(null).map(() => Number(Math.random() > 0.7) as Cell)
        );
    }

    private inBounds(row: number, col: number) {
        return row >= 0 && row < this.rows && col >= 0 && col < this.cols
    }

}

export default World