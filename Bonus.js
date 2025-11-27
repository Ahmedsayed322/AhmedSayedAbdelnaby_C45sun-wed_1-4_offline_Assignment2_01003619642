var findKthPositive = function (arr, k) {
  let missingValue = 1;
  let index = 0;
  while (k > 0) {
    if (index < arr.length && arr[index] === missingValue) {
      index++;
    } else {
      k--;
    }
    if (k !== 0) missingValue++;
  }
  return missingValue;
};
console.log(findKthPositive([1, 2], 1));
