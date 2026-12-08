import { runDay } from "../../utils.js";

// https://adventofcode.com/2026/day/7

runDay(2026, 7)
  //
  .part(1, part1)
  // .part(2, part2)
  .end();

function part1(inp) {
  let nodes = {};

  inp.split("\n").forEach((line) => {
    if (line.includes(" from ")) {
      let [name, _is, x, y, _from, anchor] = line.split(/\s|,/);
      nodes[name] = ["from", +x, +y, anchor];
    } else if (line.includes(" between ")) {
      let [name, _is, _between, a, _and, b] = line.split(" ");
      nodes[name] = ["between", a, b];
    } else if (line.includes(" is at ")) {
      let [name, _is, _at, x, y] = line.split(/\s|,/);
      nodes[name] = ["at", +x, +y];
    }
  });

  return process("SHOVEL");

  function process(nodeName) {
    if (nodes[nodeName][0] === "at")
      return [nodes[nodeName][1], nodes[nodeName][2]];

    if (nodes[nodeName][0] === "between") {
      let a = process(nodes[nodeName][1]);
      let b = process(nodes[nodeName][2]);
      return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    }

    if (nodes[nodeName][0] === "from") {
      let a = process(nodes[nodeName][3]);
      return [a[0] + nodes[nodeName][1], a[1] + +nodes[nodeName][2]];
    }
  }
}

function part2(inp) {
  return 123;
}
