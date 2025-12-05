function calculateMean(list) {
  let total = 0;
  for (const item of list) {
    total += item;
  }
  return Number((total / list.length).toFixed(2));
}

module.exports = calculateMean;
