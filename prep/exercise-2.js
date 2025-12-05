// Write a function which takes an array as a parameter
//   and swaps the first element with the last element

function swapFirstAndLast(arr) {
  const newArr = [...arr];

  const firstEle = newArr.shift();
  const lastEle = newArr.pop();

  newArr.push(firstEle);
  newArr.unshift(lastEle);

  return newArr;
}

const myArray = [5, 2, 3, 4, 1];
const newArray = swapFirstAndLast(myArray);
console.log(myArray, newArray);
