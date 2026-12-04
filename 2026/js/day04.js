import { runDay, sum } from "../../utils.js";

// https://adventofcode.com/2026/day/4

runDay(2026, 4)
  //
  .part(1, part1)
  .part(2, part2)
  .end();

function part1(inp) {
  return sum(
    inp.split("\n").map((line) => {
      out: for (let minSize = 1; minSize < line.length; minSize++) {
        for (let j = 0; j < minSize; j++) {
          let meet = null;
          let jj = 0;

          // check every j-sh symbol
          while (line[jj * minSize + j]) {
            if (line[jj * minSize + j] === "?") {
            } else {
              if (!meet) meet = line[jj * minSize + j];
              if (line[jj * minSize + j] !== meet) continue out;
            }
            jj++;
          }
        }

        return minSize;
      }

      return line.length;
    }),
  );
}

function part2(inp) {
  return part1(inp.replaceAll("\n", ""));
}
