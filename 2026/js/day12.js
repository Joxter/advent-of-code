import { runDay, makeGrid, printGrid } from "../../utils.js";

// https://adventofcode.com/2026/day/12

runDay(2026, 12)
  //
  .part(1, part1)
  .part(1, part1topaz, "best from reddit")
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

// JS port of a Python solution (https://www.reddit.com/r/adventofcode/s/hgW82a9LEw) https://www.reddit.com/user/4HbQ/
function part1topaz(inp) {
  // position = col + row * 1000, a direction is just an offset
  const [L, R, U, D] = [-1, 1, -1000, 1000];
  const DIRS = [L, R, U, D];

  const parse = (lines) => {
    const res = new Map();
    lines.forEach((l, r) =>
      [...l].forEach((x, c) => x !== "#" && res.set(c + r * D, x)),
    );
    return res;
  };

  const recs = {},
    muns = {};
  let N;
  for (const chunk of inp.split('Room "').slice(1)) {
    const [name, ...lines] = chunk.trim().split(/\s+/);
    N = lines[0].length;
    recs[name[0]] = parse(lines.slice(0, N));
    muns[name[0]] = parse(lines.slice(N));
  }

  // door cell on each side, e.g. doors[L] is the middle of the left column
  const doors = Object.fromEntries(
    DIRS.map((d) => [d, (N >> 1) * (R + D + d)]),
  );

  // steps[room][in][out]: cost to enter through side `in` and step out through side `out`
  // a single floor cell costs 1 to cross in any direction
  let steps = {
    ".": Object.fromEntries(
      DIRS.map((d) => [
        d,
        Object.fromEntries(DIRS.filter((e) => e !== d).map((e) => [e, 1])),
      ]),
    ),
  };

  function flatten(room, dir) {
    const dist = new Map();
    const todo = [[doors[dir], dir, 0]];

    // array iterator sees items pushed during the loop, like python's list
    for (const [pos, dir, cost] of todo) {
      const key = pos + "," + dir;
      if (dist.has(key)) continue;
      dist.set(key, cost);

      if (room.has(pos)) {
        for (const [e, c] of Object.entries(steps[room.get(pos)][dir])) {
          todo.push([pos + +e, -e, cost + c]);
        }
      }
    }

    const res = {};
    for (const e of DIRS) {
      const key = doors[e] + e + "," + -e;
      if (dist.has(key)) res[e] = dist.get(key);
    }
    return res;
  }

  for (const rooms of [muns, ...Array(9).fill(recs)]) {
    const next = {};
    for (const name in rooms) {
      next[name] = Object.fromEntries(
        DIRS.map((dir) => [dir, flatten(rooms[name], dir)]),
      );
    }
    steps = next;
  }

  return steps["T"][L][R] - 1;
}
