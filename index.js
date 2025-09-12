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

console.log({ part1: part1(final) });
