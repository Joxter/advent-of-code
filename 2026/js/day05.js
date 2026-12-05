import { runDay, ints, sum, uniq, sortNum } from "../../utils.js";

// https://adventofcode.com/2026/day/5

runDay(2026, 5, 1)
  //
  .part(1, part1)
  .part(2, part2) // best 0.064
  .part(2, part2second) // best 0.004
  .end();

function parse(str) {
  return str
    .slice(1, -1)
    .split("] [")
    .map((it) => {
      if (it.includes("->")) return ["rep", ...ints(it)];
      if (it.includes("*")) return ["prod", +it.slice(1)];
      if (it.includes("/")) return ["div", +it.slice(1)];
      if (it === "oct") return ["oct"];
      if (it === "bksp") return ["bksp"];
      return ["num", +it];
    });
}

function process(n, [act, a, b]) {
  if (act === "rep") return +n.toString().replaceAll(a, b);
  if (act === "prod") return n * a;
  if (act === "div") return Math.floor(n / a);
  if (act === "oct") return +n.toString(8);
  if (act === "bksp") return n ? +n.toString().slice(0, -1) : 0;
  if (act === "num") return +(n.toString() + a);
}

function part1(inp) {
  let buttons = parse(inp);
  let numbers = [0];

  for (let i = 1; i <= 3; i++) {
    numbers.forEach((num) => {
      buttons.forEach((b) => {
        numbers.push(process(num, b));
      });
    });
    numbers = uniq(numbers);
  }

  return sum(numbers);
}

function part2(inp) {
  let buttons = parse(inp);
  let numbers = [0];

  for (let i = 1; i <= 20; i++) {
    numbers.forEach((num) => {
      buttons.forEach((b) => {
        let n = process(num, b);
        if (n <= 9999) numbers.push(n);
      });
    });
    numbers = uniq(numbers);
  }

  return sum(numbers);
}

function part2second(inp) {
  let buttons = parse(inp);
  let numbers = Array(9999).fill(0);
  numbers[0] = 1;

  for (let i = 2; ; i++) {
    let br = true;

    numbers.forEach((cnt, num) => {
      if (cnt !== i - 1) return;

      buttons.forEach((b) => {
        let n = process(num, b);
        if (n <= 9999 && !numbers[n]) {
          br = false;
          numbers[n] = i;
        }
      });
    });

    if (br) break;
  }

  return sum(numbers.map((cnt, num) => (cnt ? num : 0)));
}
