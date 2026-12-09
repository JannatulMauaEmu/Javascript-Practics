const originalArray = [{ price: 10.99 }, { price: 5.99 }, { price: 29.99 }];

const transformedArray = originalArray.map(obj => obj.price);
const sumWithoutChaining = transformedArray.reduce((sumVal, curVal) => sumVal + curVal, 0);

const sumSingleReduce = originalArray.reduce((sumVal, curVal) => sumVal + curVal.price, 0);

const sum = originalArray
  .map(obj => obj.price)
  .reduce((sumVal, curVal) => sumVal + curVal, 0);

console.log(sum);