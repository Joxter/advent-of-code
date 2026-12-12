import { runDay, makeGrid, printGrid } from "../../utils.js";

// https://adventofcode.com/2026/day/12

// console.log(
//   part1(`Room "T":
//
// 92tt9
// 2929t
// TTt2T
// ttt29
// 99t9t
//
// ##.##
// ##..#
// ..#..
// #...#
// ##.##
//
//
// Room "t":
//
// t9tt9
// 9t2tt
// t9t9t
// tt22t
// 9tt29
//
// ##.##
// ##..#
// ..#..
// #..##
// ##.##
//
//
// Room "9":
//
// 92229
// ttt9t
// t2ttt
// t9t29
// 9tt9t
//
// ##.##
// ###.#
// ..#..
// #.###
// ##.##
//
//
// Room "2":
//
// 92299
// 222t2
// 222t2
// 9t222
// 29229
//
// ##.##
// #..##
// ..#..
// ##..#
// ##.##`),
// );

runDay(2026, 12)
  //
  .part(1, part1) // 22470878184962, 659014727930558 low
  .end();

function part1(inp) {
  let grids = {};

  console.log("----");

  inp
    .split("\n\n\n")
    .map((it) => {
      let [name, pattern, grid] = it.split("\n\n");
      return { name: name[6], pattern, grid: makeGrid(grid) };
    })
    .forEach(({ name, pattern, grid }) => {
      grids[name] = {
        pattern,
        grid,
        level0: findAllPath(grid),
      };
    });

  Object.keys(grids).forEach((name) => {
    grids[name].level1 = findAllPath(buildRecur(name));
    grids[name].level1rec = buildRecur2(name, "level0");

    console.log(name, "level1rec");
  });

  Object.keys(grids).forEach((name) => {
    grids[name].level2rec = buildRecur2(name, "level1rec");
  });

  //   Object.keys(grids).forEach((name) => {
  //     grids[name].level3rec = buildRecur2(name, "level2rec");
  //   });
  //
  //   Object.keys(grids).forEach((name) => {
  //     grids[name].level4rec = buildRecur2(name, "level3rec");
  //   });
  //
  //   Object.keys(grids).forEach((name) => {
  //     grids[name].level5rec = buildRecur2(name, "level4rec");
  //   });
  //
  //   Object.keys(grids).forEach((name) => {
  //     grids[name].level6rec = buildRecur2(name, "level5rec");
  //   });
  //
  //   Object.keys(grids).forEach((name) => {
  //     grids[name].level7rec = buildRecur2(name, "level6rec");
  //   });
  //
  //   Object.keys(grids).forEach((name) => {
  //     grids[name].level8rec = buildRecur2(name, "level7rec");
  //   });
  //
  //   Object.keys(grids).forEach((name) => {
  //     grids[name].level9rec = buildRecur2(name, "level8rec");
  //   });

  Object.keys(grids).forEach((name) => {
    console.log(name);
    console.log("level 0", JSON.stringify(grids[name].level0));
    console.log("level 1", JSON.stringify(grids[name].level1));
    console.log("level 1", JSON.stringify(grids[name].level1rec));
    // console.log("level 2", JSON.stringify(grids[name].level2rec));
    // console.log("level 3", JSON.stringify(grids[name].level3rec));
    // console.log("level 4", JSON.stringify(grids[name].level4rec));
    // console.log("level 5", JSON.stringify(grids[name].level5rec));
    // console.log("level 6", JSON.stringify(grids[name].level6rec));
    // console.log("level 7", JSON.stringify(grids[name].level7rec));
    // console.log("level 8", JSON.stringify(grids[name].level8rec));
    // console.log("level 9", JSON.stringify(grids[name].level9rec));
    // console.log(grids[name].level1);
    // console.log(grids[name].level1rec);
  });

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

  function buildRecur2(name, level = "level0") {
    let size = grids[name].grid.length;
    let half = size >> 1;

    let coords = {
      l: [half, 0],
      r: [half, size - 1],
      u: [0, half],
      d: [size - 1, half],
    };

    let map = {
      lu: findPathLevel("l", "u"),
      lr: findPathLevel("l", "r"),
      ld: findPathLevel("l", "d"),
      rd: findPathLevel("r", "d"),
      ru: findPathLevel("r", "u"),
      ud: findPathLevel("u", "d"),
    };

    return Object.fromEntries(
      Object.entries(map).flatMap(([key, path]) => {
        return path
          ? [
              [key, path],
              [key[1] + key[0], path],
            ]
          : [];
      }),
    );

    function findPathLevel(start, end) {
      let endCoods = coords[end];

      let q = [[coords[start], start, 0]];
      let visited = {};

      while (q.length > 0) {
        let [[i, j], direction, step] = q.shift();

        if (i < 0 || i >= size || j < 0 || j >= size) continue;

        let smallGrid = grids[name].pattern[i * (size + 1) + j];

        if (visited[[i, j].join(",")]) continue;
        if ([i, j].join(",") === endCoods.join(",")) return step;

        visited[[i, j].join(",")] = true;

        Object.keys(grids[smallGrid][level])
          //
          .forEach((k) => {
            if (k[0] === direction.at(-1)) {
              let newStep = step + grids[smallGrid][level][k] + 1;

              if (k[1] === "u") q.push([[i - 1, j], direction + "d", newStep]);
              if (k[1] === "d") q.push([[i + 1, j], direction + "u", newStep]);
              if (k[1] === "l") q.push([[i, j - 1], direction + "r", newStep]);
              if (k[1] === "r") q.push([[i, j + 1], direction + "l", newStep]);
            }
          });
      }

      return 0;
    }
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
              [key[1] + key[0], path],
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
