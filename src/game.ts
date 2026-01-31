// game.ts

export type Grid = boolean[][];

export function createEmptyGrid(rows: number, cols: number): Grid {
  return Array(rows).fill(null).map(() => Array(cols).fill(false));
}

export function randomGrid(rows: number, cols: number): Grid {
  return Array(rows).fill(null).map(() =>
    Array(cols).fill(null).map(() => Math.random() > 0.7)
  );
}

export function countNeighbors(grid: Grid, x: number, y: number): number {
  let count = 0;
  const rows = grid.length;
  const cols = grid[0].length;
  for (let dx = -1; dx <= 1; dx++) {
    for (let dy = -1; dy <= 1; dy++) {
      if (dx === 0 && dy === 0) continue;
      const nx = x + dx;
      const ny = y + dy;
      if (nx >= 0 && nx < rows && ny >= 0 && ny < cols) {
        if (grid[nx][ny]) count++;
      }
    }
  }
  return count;
}

export function nextGeneration(grid: Grid): Grid {
  const rows = grid.length;
  const cols = grid[0].length;
  const newGrid: Grid = createEmptyGrid(rows, cols);

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      const neighbors = countNeighbors(grid, i, j);
      if (grid[i][j]) {
        newGrid[i][j] = neighbors === 2 || neighbors === 3;
      } else {
        newGrid[i][j] = neighbors === 3;
      }
    }
  }
  return newGrid;
}