import {
  runDay,
  makeGridWithBorder,
  forEachInGrid,
  printGrid,
} from "../../utils.js";

// https://adventofcode.com/2026/day/9

console.log(
  part1(`...#..
......
F...F.
L..7..
......
...#..`),
);
console.log(
  part1(`..........
.|.F..|...
..|....-..
...L.F-..J
L...#...-.
.....-...|
..7#L..|..
|.........
..||..-.-.
..........`),
);

runDay(2026, 9)
  //
  .part(1, part1)
  // .part(2, part2)
  .end();

function part1(inp) {
  let grid = makeGridWithBorder(inp, "#");

  let map = {
    "|": { blocked: ["left", "right"] },
    "-": { blocked: ["top", "bottom"] },
    F: { blocked: ["left", "top"] },
    7: { blocked: ["top", "right"] },
    L: { blocked: ["bottom", "left"] },
    J: { blocked: ["right", "bottom"] },
    // F 7 L J
  };
  // | -    F 7 L J
  let blockedCells = {
    left: "|7J#",
    right: "|FL#",
    top: "-LJ#",
    bottom: "-7F#",
  };
  let openCells = {
    left: "-FL",
    right: "-J7",
    top: "|F7",
    bottom: "|LJ",
  };

  function noBlock(its) {
    return ["left", "right", "top", "bottom"].filter((it) => {
      return !its.includes(it);
    });
  }

  forEachInGrid(grid, (_, i, j) => {
    process(i, j);
  });

  function process(i, j) {
    let cell = grid[i]?.[j];
    if (!cell || cell !== ".") return;

    let logs = i === 1 && j === 2;

    let d = {
      top: grid[i - 1][j],
      bottom: grid[i + 1][j],
      left: grid[i][j - 1],
      right: grid[i][j + 1],
    };

    if (logs) {
      // console.log(cell, d);
    }

    Object.entries(map).forEach(([c, { blocked }]) => {
      if (
        blocked.filter((dir) => {
          return blockedCells[dir].includes(d[dir]);
        }).length === 2 ||
        noBlock(blocked).filter((dir) => {
          return openCells[dir].includes(d[dir]);
        }).length === 2
      ) {
        grid[i][j] = c;

        process(i - 1, j);
        process(i + 1, j);
        process(i, j - 1);
        process(i, j + 1);
      }
    });
  }

  let cost = {
    "|": 2,
    "-": 3,
    F: 5,
    7: 7,
    L: 11,
    J: 13,
  };

  let totalCost = 0;

  forEachInGrid(grid, (cell, i, j) => {
    if (cost[cell]) {
      totalCost += cost[cell] * (1 + i - 1 + (j - 1) * 1000);
    }
  });

  return totalCost;
}

function part2(inp) {
  return 123;
}
