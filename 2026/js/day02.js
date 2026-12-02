import { runDay } from "../../utils.js";

// https://adventofcode.com/2026/day/2

runDay(2026, 2)
  //
  .part(1, part1)
  .part(2, part2)
  .end();

function part1(inp) {
  let map = {};

  for (let a of "roygbv") {
    let from = "roygbv".indexOf(a);
    for (let b of "roygbv") {
      let to = "roygbvroygbv".indexOf(b, from + 1);
      map[a + b] = to - from;
    }
  }

  let current = "r";
  let steps = 0;

  for (let a of inp) {
    steps += map[current + a];
    current = a;
  }

  return steps;
}

function part2(inp) {
  let map = {};

  for (let a of "roygbv") {
    let from = "roygbv".indexOf(a);
    for (let b of "roygbv") {
      let to = "roygbvroygbv".indexOf(b, from + 1);
      map[a + b] = to - from;
    }
  }

  let worstInp = "";

  worstInp += "r".repeat(inp.replace(/[^r]/g, "").length);
  worstInp += "v".repeat(inp.replace(/[^v]/g, "").length);
  worstInp += "b".repeat(inp.replace(/[^b]/g, "").length);
  worstInp += "g".repeat(inp.replace(/[^g]/g, "").length);
  worstInp += "y".repeat(inp.replace(/[^y]/g, "").length);
  worstInp += "o".repeat(inp.replace(/[^o]/g, "").length);

  return part1(worstInp);
}
