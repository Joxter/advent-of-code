import { runDay, makeGrid, forEachInGrid } from "../../utils.js";

// https://adventofcode.com/2026/day/3

runDay(2026, 3, 1)
  //
  .part(1, part1)
  .part(2, part2)
  .part(2, part2faster, "part2faster") // x4 faster
  .end();

function part1(inp) {
  let grid = makeGrid(inp);
  let cnt = 0;

  for (let i = 0; i < grid.length - 1; i++) {
    for (let j = 0; j < grid[0].length - 1; j++) {
      if (grid[i][j] === "#") {
        for (let j1 = j + 1; j1 < grid[0].length; j1++) {
          let size = j1 - j;
          if (
            grid[i][j1] === "#" &&
            grid[i + size] &&
            grid[i + size][j] === "#" &&
            grid[i + size][j1] === "#"
          ) {
            cnt++;
          }
        }
      }
    }
  }

  return cnt;
}

function part2(inp) {
  let grid = makeGrid(inp);
  let cnt = 0;

  for (let i = 0; i < grid.length - 1; i++) {
    for (let j = 0; j < grid[0].length - 1; j++) {
      if (grid[i][j] === "#") {
        for (let i1 = i + 0; i1 < grid[0].length; i1++) {
          for (let j1 = j + 1; j1 < grid[0].length; j1++) {
            if (grid[i1][j1] === "#") {
              let di = i1 - i;
              let dj = j1 - j;

              let edge2 = grid[i1 + dj]?.[j1 - di];
              let edge3 = grid[i + dj]?.[j - di];

              if (edge2 === "#" && edge3 === "#") {
                cnt++;
              }
            }
          }
        }
      }
    }
  }

  return cnt;
}

function part2faster(inp) {
  let grid = makeGrid(inp);
  let cnt = 0;

  let trees = [];
  forEachInGrid(grid, (it, i, j) => {
    if (it === "#") {
      trees.push([i, j]);
    }
  });

  for (let i = 0; i < trees.length - 1; i++) {
    let a = trees[i];
    for (let j = i + 1; j < trees.length; j++) {
      let b = trees[j];

      if (b[0] >= a[0] && b[1] > a[1]) {
        let di = b[0] - a[0];
        let dj = b[1] - a[1];

        if (
          grid[b[0] + dj]?.[b[1] - di] === "#" &&
          grid[a[0] + dj]?.[a[1] - di] === "#"
        ) {
          cnt++;
        }
      }
    }
  }

  return cnt;
}
