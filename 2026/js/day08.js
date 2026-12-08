import { runDay } from "../../utils.js";

// https://adventofcode.com/2026/day/8

runDay(2026, 8)
  //
  .part(1, part1)
  .part(2, part2) // not a general solution :(
  .end(1);

function part1(inp, overflow) {
  let parts = inp.split(/\s+/);
  let seed = parts[1];
  let start = overflow || +parts[4];
  let len = +parts[7];

  let str = seed;
  let n = 0;
  while (str.length < start + len) {
    n++;

    str += str
      .slice(n - 1, n + n - 1)
      .split("")
      .reverse()
      .join("");
  }

  return str.slice(start - 1, start + len - 1);
}

function part2(inp) {
  let parts = inp.split(/\s+/);
  let seed = parts[1];
  let start = +parts[4] + 100000000000000;

  return part1(inp, maxLenFor(maxLenFor(start)));

  function maxLenFor(len) {
    let strLen = seed.length;
    let n = 0;
    while (true) {
      n++;
      strLen += n;
      if (strLen > len) {
        return n + strLen - len - seed.length;
      }
    }
  }
}
