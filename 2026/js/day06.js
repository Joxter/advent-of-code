import { runDay, ints } from "../../utils.js";

// https://adventofcode.com/2026/day/6

console.log(
  part1(`7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`),
);

runDay(2026, 6)
  //
  .part(1, part1)
  // .part(2, part2)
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
  return 123;
}
