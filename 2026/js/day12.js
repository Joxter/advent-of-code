import { runDay, makeGrid, printGrid } from "../../utils.js";

// https://adventofcode.com/2026/day/12

runDay(2026, 12)
  //
  .part(1, part1)
  .end();

function part1(inp) {
  let grids = {};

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
    grids[name].level1rec = buildRecur2(name, "level0");
  });

  for (let i = 1; i < 10; i++) {
    Object.keys(grids).forEach((name) => {
      grids[name][`level${i}`] = buildRecur2(name, `level${i - 1}`);
    });
  }

  return grids["T"].level9.lr;

  function buildRecur2(name, level) {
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
        if ([i, j].join(",") === endCoods.join(","))
          return step + grids[smallGrid][level][direction.at(-1) + end];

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
}
