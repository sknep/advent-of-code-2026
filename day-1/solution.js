const fs = require('node:fs');
const path = require('node:path');





try {
  // load input
  const input = fs.readFileSync(path.join(__dirname, 'input.txt'), 'utf8');

  const inventory = input.trim().split(/\r?\n/).map(Number);

  const counts = new Map();

  for (const value of inventory) {
    counts.set(value, (counts.get(value) || 0) + 1);
  }

  const sortedCounts = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);

  // won't work if there are ties
  const topThree = sortedCounts.slice(0, 3);
  const bottomThree = sortedCounts.slice(-3);

  const topThreeValues = topThree.map(([value]) => value);
  const bottomThreeValues = bottomThree.map(([value]) => value);

  const topThreeProduct = topThreeValues.reduce((product, value) => product * value, 1);
  const bottomThreeProduct = bottomThreeValues.reduce((product, value) => product * value, 1);

  console.log(topThreeValues.join(', '));
  console.log('Puzzle 1 solution:');
  console.log(topThreeProduct + '\n');
  console.log(bottomThreeValues.join(', '));
  console.log('Puzzle 2 solution:');
  process.stdout.write(bottomThreeProduct + '\n');
  
} catch (error) {
  console.error('Could not read puzzle input:', error.message);
  process.exitCode = 1;
}