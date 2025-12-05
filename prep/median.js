function calculateMedian(list) {
  const middleIndex = Math.floor(list.length / 2);

  if (list.length % 2 === 0) {
    const lowerMiddle = list[middleIndex - 1];
    const upperMiddle = list[middleIndex];
    return (lowerMiddle + upperMiddle) / 2;
  } else {
    return list[middleIndex];
  }
}

module.exports = calculateMedian;
