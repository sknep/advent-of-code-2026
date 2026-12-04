const fs = require("node:fs");
const path = require("node:path");

try {
  // load input
  const input = fs.readFileSync(path.join(__dirname, "input.txt"), "utf8");

  const ORDER = "roygbv";
              // 123456
  // starting at "r", moving to "r" requries ORDER.length distance units (it cannot count the current stop)

  const stops = input.trim().split("");

  // save as an ordered route, though we don't have distances yet
  const routeWithDistances = new Array();

  // calculate distances between consecutive stops according to ORDER
  stops.forEach((stopLetter, i, arr) => {
    // distance since last stop, following the ORDER

    let sinceLastStop = 0
    const prevStopLetter = (arr[i - 1])|| "r";
    // program starts at "r" so add that first, i guess?

    // find distance from previous stop to current stop within ORDER
    const prevStopOrderIndex = ORDER.indexOf(prevStopLetter);
    const currentStopOrderIndex = ORDER.indexOf(stopLetter);

    sinceLastStop =
      currentStopOrderIndex - prevStopOrderIndex +
      // if previous is equal or larger than current, we need to wrap around the ORDER array
      (prevStopOrderIndex >= currentStopOrderIndex ? ORDER.length : 0);

    routeWithDistances.push({ stopLetter, sinceLastStop });
  });

  let totalDistance = 0;

  routeWithDistances.forEach(({ stopLetter, sinceLastStop }) => {
    totalDistance += sinceLastStop;
  });


  // ok now we want to measure the distance of the least efficient route ever. 
  
  // how often each letter shows up
  const stopCounts = new Map(ORDER.split("").map(letter => [letter, 0]));

  for (const letter of stops) {
    stopCounts.set(letter, (stopCounts.get(letter) || 0) + 1);
  }

  const longestPossibleRoute = [];

    // make sure r is first, not last
  const longestOrder = ORDER.split("").reverse();
  longestOrder.unshift(longestOrder.pop());

  // for each letter, go get stop counts and concatenate the stops according to the count
  longestOrder.forEach((letter) => {
    longestPossibleRoute.push(...Array(stopCounts.get(letter)).fill(letter));
  });

  const longestPossibleRouteWithDistances = new Array();

  // calculate distances between consecutive stops according to ORDER
  longestPossibleRoute.forEach((stopLetter, i, arr) => {
    // distance since last stop, following the ORDER

    let sinceLastStop = 0
    const prevStopLetter = (arr[i - 1])|| "r";
    // program starts at "r" so add that first, i guess?

    // find distance from previous stop to current stop within original ORDER
    const prevStopOrderIndex = ORDER.indexOf(prevStopLetter);
    const currentStopOrderIndex = ORDER.indexOf(stopLetter);

    sinceLastStop =
      currentStopOrderIndex - prevStopOrderIndex +
      // if previous is equal or larger than current, we need to wrap around the ORDER array
      (prevStopOrderIndex >= currentStopOrderIndex ? ORDER.length : 0);

    longestPossibleRouteWithDistances.push({ stopLetter, sinceLastStop });
  });

  let longestTotalDistance = 0;

  longestPossibleRouteWithDistances.forEach(({ stopLetter, sinceLastStop }) => {
    longestTotalDistance += sinceLastStop;
  });


  

  console.log("Puzzle 2 solution:");
  console.log('total distance first route:', totalDistance);
  console.log('longest route total distance:', longestTotalDistance);



} catch (error) {
  console.error("Could not read puzzle input:", error.message);
  process.exitCode = 1;
}
