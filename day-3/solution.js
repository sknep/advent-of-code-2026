
// map is 141 characters wide and same height in rows
const fs = require("node:fs");
const path = require("node:path");

try {
  const input = fs.readFileSync(path.join(__dirname, "input.txt"), "utf8");
  const map = input.trim().split("\n");

  // map is now an array of strings, each representing a row of the map

  // A...B
  // .....
  // C...D

  // A is top left, B is top right, C is bottom left, D is bottom right
  // we're only looking for perfect squares

  // Y is the row index (vertical position), keep it first
  // X is the column index (horizontal position), comes after Y


  // go through each row, 
  // then each character LTR, 
  // and if a tree is found, save its row and position (Y, X) -- it is corner A
  // see if you find another tree on any following row (Y) in the same position (X)
  // if you do, it is corner C, save that distance (CY - AY) = d, and check for trees in the original row (AY) + that distance (AX + d) for corner B
  // and then check for trees at the position (AY + d, AX + d) for corner D


  const maxLength = map[0].length; // its square

  function isTree(y, x, end = map.length) {
    if (x >= end || y >= end) return false; // if the column or row index exceeds the map width, return 
    return map[y] && map[y][x] === "#";
  }

  function searchColumns(y, x, end = map.length) {
    if (x >= end || y >= end) return []; // if the column or row index exceeds the map width, return empty matches
    const matches = [];
    for (let i = y + 1; i < end; i++) {
      if (isTree(i, x)) {
        matches.push(i);
      }
    }
    return matches; // returns all matching row indices (y values) for the given column (x) _AFTER_ the provided row index (y)
  }

  let perfectSquares = 0;
  map.forEach((row, y) => {
    //row.forEach((cell, x) => {
    for (let x = 0; x < row.length; x++) {
      if (isTree(y, x)) {

        const sameYs = searchColumns(y, x, map.length);
        sameYs.forEach(bottomLeftY => {
          // store the distance between the top left and bottom left corners (vertical distance)
          const d = bottomLeftY - y;
          // check if the top right corner exists at the same distance horizontally
          const topRightX = x + d;
          const bottomRightY = bottomLeftY;
          const bottomRightX = topRightX;
          if (isTree(y, topRightX) && isTree(bottomRightY, bottomRightX)) {
            perfectSquares++;
            console.log("Perfect square found with corners at:", {
              topLeft: { y, x },
              topRight: { y, x: topRightX },
              bottomLeft: { y: bottomLeftY, x },
              bottomRight: { y: bottomRightY, x: bottomRightX },
              sideLength: d,
            });
          }
        });
        
      }

    };
  })
  console.log("Total perfect squares found:", perfectSquares);

} catch (error) {
  console.error("Could not read puzzle input:", error.message);
  process.exitCode = 1;
}