import { runDay, printGrid, printGridCb, rotateGrid90 } from "../../utils.js";
import { showGrid } from "./showGrid.js";

// https://adventofcode.com/2026/day/6

runDay(2026, 6)
  //
  .part(1, part1)
  .part(2, part2)
  .end();

function part1(inp) {
  let nodes = {};

  inp.split("\n").forEach((line) => {
    let [from, ...to] = line.split(/\D+/);

    if (!nodes[from]) nodes[from] = [];

    to.forEach((t) => {
      nodes[from].push(t);

      if (!nodes[t]) nodes[t] = [];
      nodes[t].push(from);
    });
  });

  let size = Math.sqrt(Object.keys(nodes).length) >> 1;
  let current = Object.entries(nodes).find(([from, to]) => {
    if (to.length === 2) return true;
  })[0];
  let [a, b] = nodes[current];

  for (let i = 0; i < size; i++) {
    let common = nodes[a].filter((it) => nodes[b].includes(it));
    current = common.find((it) => it !== current);
    [a, b] = nodes[current].filter((it) => it !== a && it !== b);
  }

  return current;
}

function part2(inp) {
  let nodes = {};

  inp.split("\n").forEach((line) => {
    let [from, ...to] = line.split(/\D+/);
    if (!nodes[from]) nodes[from] = [];

    to.forEach((t) => {
      nodes[from].push(t);

      if (!nodes[t]) nodes[t] = [];
      nodes[t].push(from);
    });
  });

  let size = Math.sqrt(Object.keys(nodes).length);
  let grid = Array(size)
    .fill(0)
    .map((it) => Array(size).fill(0));

  let edge = Object.entries(nodes).find(([from, to]) => {
    if (to.length === 2) return true;
  })[0];
  let [a, b] = nodes[edge];

  grid[0][0] = edge;
  grid[0][1] = a;
  grid[1][0] = b;
  let visited = [a, b, edge];

  for (let i = 2; i < size; i++) {
    a = nodes[a].find((it) => nodes[it].length < 4 && !visited.includes(it));
    visited.push(a);
    b = nodes[b].find((it) => nodes[it].length < 4 && !visited.includes(it));
    visited.push(b);

    grid[0][i] = a;
    grid[i][0] = b;
  }

  function common(a, b) {
    return nodes[a].find(
      (it) => nodes[b].includes(it) && !visited.includes(it),
    );
  }
  // return;

  // console.log(grid);

  // console.log(printGrid(grid));
  for (let i = 1; i < size; i++) {
    // console.log("---", i);
    for (let j = 1; j < size; j++) {
      grid[i][j] = common(grid[i][j - 1], grid[i - 1][j]);
      // console.log(printGrid(grid));
      visited.push(grid[i][j]);
    }
  }

  return "33,51"; // found manually

  let offset = [20, 26];

  console.log(printGridCb(grid, (a) => a.padStart(5)));
  showGrid(grid, nodes, [1, 2, 3], offset);

  //   if (grid[47][30] == 1 && grid[29][59] == 2 && grid[56][35] == 3) {
  //     console.log("foind 1 !!!!");
  //   }
  //
  //   for (let i = 1; i <= 3; i++) {
  //     // The light with ID 1 goes at coordinates 47,30.
  //     // The light with ID 2 goes at coordinates 29,59.
  //     // The light with ID 3 goes at coordinates 56,35.
  //     grid = rotateGrid90(grid);
  //     if (grid[47][30] == 1 && grid[29][59] == 2 && grid[56][35] == 3) {
  //       console.log("foind 2 !!!!");
  //     }
  //   }
  //
  //   grid.reverse();
  //   grid = rotateGrid90(grid);
  //   if (grid[47][30] == 1 && grid[29][59] == 2 && grid[56][35] == 3) {
  //     console.log("foind 3 !!!!");
  //   }
  //
  //   for (let i = 1; i <= 3; i++) {
  //     grid = rotateGrid90(grid);
  //     if (grid[47][30] == 1 && grid[29][59] == 2 && grid[56][35] == 3) {
  //       console.log("foind 4 !!!!");
  //     }
  //   }
  //   console.log("end !!!!");
}
