import { runDay } from "../../utils.js";

// https://adventofcode.com/2026/day/11

console.log(
  part1(`acc = acc + 48 if acc < 460
acc = 1538 - acc
acc = 2109 - acc if acc > 1055
acc = acc + 513
acc = acc + -8 if acc > 1554
acc = 3937 - acc
acc = 4773 - acc if acc > 2385
acc = acc + 1 if acc > 2380
acc = 4765 - acc if acc < 2382
acc = acc + -1 if acc < 2384
acc = 4769 - acc if acc < 2385
acc = acc + -359`),
);

runDay(2026, 11)
  //
  .part(1, part1)
  .part(2, part2)
  .end(1);

function part1(inp) {
  // acc = 2109 - acc if acc > 1055
  // acc = acc + 513
  // acc = acc + -8 if acc > 1554

  let current = 2026;

  inp.split("\n").forEach((line) => {
    let [action, cond] = line.split(" if ");
    let [_1, _2, a, act, b] = action.split(" "); // acc = acc + -8
    let [_4, sign, target] = (cond || "").split(" ");

    // console.log({ action, cond }, { act, b, sign, target });
    if (
      !sign ||
      (sign === "<" && current < +target) ||
      (sign === ">" && current > +target)
    ) {
      if (a === "acc") {
        if (act === "+") {
          current += +b;
        } else {
          current -= b;
        }
      } else {
        if (act === "+") {
          current = +a + current;
        } else {
          current = +a - current;
        }
      }
    }
  });

  return current;
}

function part2(inp) {
  return;
}
