import { runDay, makeGrid } from "../../utils.js";

// https://adventofcode.com/2026/day/10

runDay(2026, 10)
  //
  .part(1, part1)
  .part(2, part2)
  .end();

function part1(inp) {
  let grids = inp.split("\n\n").map((str) => makeGrid(str));

  function process(grid, i, j) {
    let q = [[i, j, 0]];

    while (q.length > 0) {
      let [i, j, step] = q.shift();
      let cell = grid[i][j];
      if (cell === "S") return step;
      if (typeof cell === "number") continue;

      grid[i][j] = step;
      if (cell === ".") {
        q.push([i + 1, j, step + 1]);
        q.push([i - 1, j, step + 1]);
        q.push([i, j + 1, step + 1]);
        q.push([i, j - 1, step + 1]);
      }
    }
  }

  let result = 1;

  grids.forEach((gr) => findPath(gr));

  function findPath(grid) {
    let res = 0;
    for (let i = 0; i < grid[0].length; i++) {
      if (grid[1][i] === "@") {
        grid[1][i] = ".";
        res += process(grid, 1, i);
      }
    }
    result *= res;
  }

  return result;
}

function part2(inp) {
  return 123;
}
