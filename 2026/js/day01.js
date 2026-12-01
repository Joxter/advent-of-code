import { runDay, ints, sortNum, prod, uniq } from "../../utils.js";

// https://adventofcode.com/2026/day/1

runDay(2026, 1)
  //
  .part(1, part1)
  .part(2, part2)
  .end();

function part1(inp) {
  let obj = {};

  ints(inp).forEach((n) => {
    if (!obj[n]) obj[n] = 0;
    obj[n]++;
  });

  let keys = Object.entries(obj)
    .toSorted(([, a], [, b]) => a - b)
    .slice(-3)
    .map(([k]) => +k);

  return prod(keys);
}

function part2(inp) {
  let obj = {};

  ints(inp).forEach((n) => {
    if (!obj[n]) obj[n] = 0;
    obj[n]++;
  });

  let keys = Object.entries(obj)
    .toSorted(([, a], [, b]) => b - a)
    .slice(-3)
    .map(([k]) => +k);

  return prod(keys);
}
