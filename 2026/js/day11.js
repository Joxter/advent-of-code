import { runDay } from "../../utils.js";

// https://adventofcode.com/2026/day/11

console.log(
  part2(`acc = acc + 48 if acc < 460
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
// console.log(
//   part2(
//     `
// acc = acc + 1 if acc > 2380
// acc = 4765 - acc if acc < 2382
// acc = acc + -1 if acc < 2384
// acc = 4769 - acc if acc < 2385
// acc = acc + -359`.trim(),
//   ),
// );

// acc = acc + 1 if acc > 2380      => 2381 = acc + 1    => 2381 - 1 = 2380 (> 2380) ERR
// acc = 4765 - acc if acc < 2382   => 2384 = 4765 - acc => 4765 - 2384 = 2381 (< 2382) OK
// acc = acc + -1 if acc < 2384     => 2384 = acc - 1    => 2384 + 1 = 2385 ( < 2384) ERR => 2384
// acc = 4769 - acc if acc < 2385   => 2385 = 4769 - acc => 4769-2385 = 2384 (< 2385) OK
// acc = acc + -359`),              => 2026 = acc-359    => 2026+359 = 2385    OK

//  2382 = 2381 + 1 if acc > 2380
//  acc = 4765 - acc if acc < 2382
//  2381 = 2382 + -1 if acc < 2384
//  2388 = 4769 - 2381 if acc < 2385
//  acc = 2388 - 359`),

// -- acc = 2380 + 1 if acc > 2380
// 2385 = 4765 - 2380 if acc < 2382
// -- acc = acc + -1 if acc < 2384
// -- acc = 4769 - acc if acc < 2385
// 2026 = 2385 + -359
//

// acc = acc + 1 if acc > 2380
// acc = 4765 - acc if acc < 2382
// acc = acc + -1 if acc < 2384
// acc = 4769 - acc if acc < 2385    2384, 2385
// 2026 = acc + -359                 2385

// = 2380, 2383, 2384

runDay(2026, 11)
  //
  // .part(1, part1)
  // .part(2, part2) // 132588039859987 low
  .end();

function part1(inp, start = 2026) {
  // acc = 2109 - acc if acc > 1055
  // acc = acc + 513
  // acc = acc + -8 if acc > 1554

  let current = start;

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
  // acc = 2109 - acc if acc > 1055
  // acc = acc + 513
  // acc = acc + -8 if acc > 1554

  let current = new Set();
  current.add(2026);

  let limit = 500;
  inp
    .split("\n")
    .reverse()
    .slice(0, limit)
    .forEach((line) => {
      // acc = acc + 513

      let test = line.match(
        /acc = (acc|-?\d+) ([+-]) (acc|-?\d+)( if acc (.) (-?\d+))?/,
      );
      let a = test[1];
      let act = test[2];
      let b = test[3];
      let cond = test[5] ? [test[5], +test[6]] : null;

      let newCurrent = new Set();

      function before(n) {
        if (a === "acc") {
          // acc = acc + 123  =>  acc = act - b
          // acc = acc - 123  =>  acc = b + act
          if (act === "+") {
            return n - +b;
          } else {
            return n + +b;
          }
        } else {
          // acc = 1368 + acc =>  acc = act - a
          // acc = 1368 - acc =>  acc = a - act
          if (act === "+") {
            return n - +a;
          } else {
            return +a - n;
          }
        }
      }

      current.forEach((n) => {
        let beforeAct = before(n);
        if (cond) {
          if (cond[0] === "<") {
            if (beforeAct < cond[1]) {
              newCurrent.add(beforeAct);
            }
            if (n >= cond[1]) {
              newCurrent.add(n);
            }
          } else {
            if (beforeAct > cond[1]) {
              newCurrent.add(beforeAct);
            }
            if (n <= cond[1]) {
              newCurrent.add(n);
            }
          }
        } else {
          newCurrent.add(beforeAct);
        }
      });

      // console.log('new: ', [...newCurrent])

      current = newCurrent;
      // console.log({ a, act, b }, cond, current.size);
      console.log(
        { a, act, b },
        cond,
        current.size,
        // [...current].sort().join(" "),
      );
    });

  let short = inp.split("\n").slice(-limit).join("\n");
  const invalid = [...current].filter((n) => {
    // console.log(part1(short, n), n);
    return part1(short, n) !== 2026;
  });

  // console.log(short);
  // console.log(invalid, current.size);
  // console.log({ invalid, short });

  return current.size;
}

// console.log("------");
// for (let i = -10000; i < 10000; i++) {
//   let res = part1(
//     `
// acc = acc + 1 if acc > 2380
// acc = 4765 - acc if acc < 2382
// acc = acc + -1 if acc < 2384
// acc = 4769 - acc if acc < 2385
// acc = acc + -359`.trim(),
//     i,
//   );
//   if (res === 2026) {
//     console.log(i, res);
//   }
// }
