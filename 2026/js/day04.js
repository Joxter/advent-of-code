import { runDay, sum } from "../../utils.js";

// https://adventofcode.com/2026/day/4

runDay(2026, 4)
  //
  .part(1, part1)
  .part(2, part2)
  .end();

function part1(inp) {
  return sum(inp.split("\n").map(patternLen));
}

function part2(inp) {
  return patternLen(inp.replaceAll("\n", ""));
}

function patternLen(line) {
  out: for (let minSize = 1; minSize < line.length; minSize++) {
    for (let i = 0; i < minSize; i++) {
      let meet = null;

      for (let j = 0; line[i + j * minSize]; j++) {
        let ch = line[i + j * minSize];

        if (ch !== "?") {
          if (meet && ch !== meet) continue out;
          meet = ch;
        }
      }
    }

    return minSize;
  }

  return line.length;
}
