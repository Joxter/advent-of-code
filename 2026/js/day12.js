import { runDay, makeGrid, printGrid } from "../../utils.js";

// https://adventofcode.com/2026/day/12

console.log(
  part1(`Room "T":

92tt9
2929t
TTt2T
ttt29
99t9t

##.##
##..#
..#..
#...#
##.##


Room "t":

t9tt9
9t2tt
t9t9t
tt22t
9tt29

##.##
##..#
..#..
#..##
##.##


Room "9":

92229
ttt9t
t2ttt
t9t29
9tt9t

##.##
###.#
..#..
#.###
##.##


Room "2":

92299
222t2
222t2
9t222
29229

##.##
#..##
..#..
##..#
##.##`),
);

runDay(2026, 12)
  //
  .part(1, part1)
  .end();

function part1(inp) {
  let grids = {
    // name: {
    //   map: {
    //     //
    //   },
    //   pattern: {
    //     //
    //   },
    // },
  };

  console.log("----");

  inp
    .split("\n\n\n")
    .map((it) => {
      let [name, pattern, grid] = it.split("\n\n");
      return { name: name[6], pattern, grid: makeGrid(grid) };
    })
    .forEach(({ name, pattern, grid }) => {
      // console.log("");
      let produce = [...new Set(pattern.split(""))];
      // all rooms (36) produce each other room (exept q,w,j,T,C,2)  = 36 - (produce.length - 1),
      // console.log(
      //   name,
      //   // Object.keys(findAllPath(grid)).length / 2,
      //   Object.values(findAllPath(grid)),
      // );
      // console.log({ name, pattern, grid });
      grids[name] = {
        pattern,
        grid,
        level0: findAllPath(grid),
      };
    });

  Object.keys(grids).forEach((name) => {
    grids[name].level1 = findAllPath(buildRecur(name));
  });

  Object.keys(grids).forEach((name) => {
    console.log(name, grids[name].level0, grids[name].level1);
  });

  let bigGridT = buildRecur("9");

  // console.log(printGrid(bigGridT));
  // console.log(findAllPath(bigGridT));

  function buildRecur(name) {
    let size = grids[name].grid.length;

    let bigGrid = Array(size * size)
      .fill(0)
      .map(() => Array(size * size).fill(0));

    grids[name].pattern.split("\n").forEach((row, rowI) => {
      row.split("").forEach((smallName, rowJ) => {
        for (let i = 0; i < size; i++) {
          for (let j = 0; j < size; j++) {
            bigGrid[size * rowI + i][size * rowJ + j] =
              grids[smallName].grid[i][j];
          }
        }
      });
    });

    return bigGrid;
  }

  function findAllPath(grid) {
    let half = grid.length >> 1;

    let coords = {
      l: [half, 0],
      r: [half, grid.length - 1],
      u: [0, half],
      d: [grid.length - 1, half],
    };

    let map = {
      lu: findPath(coords.l, coords.u),
      lr: findPath(coords.l, coords.r),
      ld: findPath(coords.l, coords.d),
      rd: findPath(coords.r, coords.d),
      ru: findPath(coords.r, coords.u),
      ud: findPath(coords.u, coords.d),
    };

    return Object.fromEntries(
      Object.entries(map).flatMap(([key, path]) => {
        return path
          ? [
              [key, path],
              // [key[1] + key[0], path],
            ]
          : [];
      }),
    );

    function findPath(start, end) {
      let q = [[start, 0]];
      let visited = {};

      while (q.length > 0) {
        let [[i, j], step] = q.shift();

        if (!grid[i]?.[j]) continue;
        if (grid[i][j] === "#") continue;
        if (visited[[i, j].join(",")]) continue;
        if ([i, j].join(",") === end.join(",")) return step;

        visited[[i, j].join(",")] = true;

        q.push([[i + 1, j], step + 1]);
        q.push([[i - 1, j], step + 1]);
        q.push([[i, j + 1], step + 1]);
        q.push([[i, j - 1], step + 1]);
      }

      return 0;
    }
  }

  return 123;
}
