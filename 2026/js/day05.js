import { runDay, ints, sum, uniq, sortNum } from "../../utils.js";

// https://adventofcode.com/2026/day/5

runDay(2026, 5, 1)
  //
  .part(1, part1)
  .part(2, part2) // best 0.064
  .part(2, part2second) // best 0.004
  .part(2, part2bfs, "claude 1 (bfs with seen + queue)") // best 0.003
  .part(2, part2fast, "claude 2 (with better `parse` and `process`)") // best ~0.6ms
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

// BFS: each number is expanded exactly once, no full-array rescans per level
function part2bfs(inp) {
  const MAX = 9999;
  const buttons = parse(inp);
  const seen = new Uint8Array(MAX + 1);
  const queue = new Uint16Array(MAX + 1);
  let head = 0;
  let tail = 0;
  let total = 0;

  seen[0] = 1;
  queue[tail++] = 0;

  while (head < tail) {
    const num = queue[head++];
    for (let j = 0; j < buttons.length; j++) {
      const n = process(num, buttons[j]);
      if (n <= MAX && !seen[n]) {
        seen[n] = 1;
        queue[tail++] = n;
        total += n;
      }
    }
  }

  return total;
}

function pow10(x) {
  return x < 10 ? 10 : 10 ** String(x).length;
}

// flat Int32Array: [op, a, b, pow] per button
// op: 0 rep, 1 prod, 2 div, 3 oct, 4 bksp, 5 num (literals: runDay runs before top-level consts init)
function parseFast(str) {
  const items = str.slice(1, -1).split("] [");
  const ops = new Int32Array(items.length * 4);
  items.forEach((it, i) => {
    const o = i * 4;
    if (it.includes("->")) {
      const [a, b] = ints(it);
      ops.set([0, a, b, pow10(b)], o);
    } else if (it[0] === "*") ops.set([1, +it.slice(1), 0, 0], o);
    else if (it[0] === "/") ops.set([2, +it.slice(1), 0, 0], o);
    else if (it === "oct") ops[o] = 3;
    else if (it === "bksp") ops[o] = 4;
    else ops.set([5, +it, 0, pow10(+it)], o);
  });
  return ops;
}

function processFast(n, op, a, b, p) {
  switch (op) {
    case 1: // prod
      return n * a;
    case 2: // div
      return Math.floor(n / a);
    case 4: // bksp
      return (n / 10) | 0;
    case 5: // num
      return n * p + a;
    case 3: {
      // oct
      let res = 0;
      for (let mul = 1; n > 0; n >>= 3, mul *= 10) res += (n & 7) * mul;
      return res;
    }
    case 0: {
      // rep
      // ponytail: multi-digit pattern falls back to strings
      if (a > 9) return +String(n).replaceAll(a, b);
      if (n === 0) return a === 0 ? b : 0;
      let res = 0;
      let mul = 1;
      while (n > 0) {
        const d = n % 10;
        n = (n - d) / 10;
        if (d === a) {
          res += b * mul;
          mul *= p;
        } else {
          res += d * mul;
          mul *= 10;
        }
      }
      return res;
    }
  }
}

function part2fast(inp) {
  const MAX = 9999;
  const ops = parseFast(inp);
  const len = ops.length;
  const seen = new Uint8Array(MAX + 1);
  const queue = new Uint16Array(MAX + 1);
  let head = 0;
  let tail = 1; // queue[0] = 0
  let total = 0;
  seen[0] = 1;

  while (head < tail) {
    const num = queue[head++];
    for (let j = 0; j < len; j += 4) {
      const n = processFast(num, ops[j], ops[j + 1], ops[j + 2], ops[j + 3]);
      if (n <= MAX && !seen[n]) {
        seen[n] = 1;
        queue[tail++] = n;
        total += n;
      }
    }
  }

  return total;
}

// self-check: processFast must match process on every 0..MAX input
{
  const inp =
    "[0->3] [/2] [9] [bksp] [oct] [*5] [1->9] [4] [*7] [2->45] [12] [12->7] [3->0]";
  const slow = parse(inp);
  const fast = parseFast(inp);
  for (let n = 0; n <= 9999; n++)
    slow.forEach((btn, i) => {
      const o = i * 4;
      const got = processFast(
        n,
        fast[o],
        fast[o + 1],
        fast[o + 2],
        fast[o + 3],
      );
      if (got !== process(n, btn))
        throw new Error(`${btn} on ${n}: ${got} != ${process(n, btn)}`);
    });
}
