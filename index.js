import { readFileSync } from "fs";

const test = readFileSync("test.txt", "utf8");
const final = readFileSync("final.txt", "utf8");

const part1 = (data) => {
  const DAYS = 80;
  const fishes = data.split(",").map(Number);

  for (let i = 0; i < DAYS; i++) {
    const saveLength = fishes.length;
    for (let j = 0; j < saveLength; j++) {
      if (fishes[j] === 0) {
        fishes[j] = 6;
        fishes.push(8);
      } else {
        fishes[j]--;
      }
    }
  }

  return {
    fishes,
    length: fishes.length,
  };
};

const part2 = (data) => {
  const DAYS = 256;
  const fishes = data.split(",").reduce((acc, curr) => {
    acc[curr] = acc[curr] + 1;
    return acc;
  }, new Array(9).fill(0));

  for (let i = 1; i <= DAYS; i++) {
    const fish0 = fishes.shift();
    fishes.push(fish0);
    fishes[6] += fish0;
  }

  return fishes.reduce((acc, curr) => acc + curr, 0);
};

console.log({ part1: part1(final) });
console.log({ part2: part2(final) });
