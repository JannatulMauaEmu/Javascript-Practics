const testResults = [1,5.3, 1.5, 10.99, -5,10];
const copiedResults = testResults.slice();

testResults.push(5.91);
console.log(testResults, copiedResults);

const rangeResults = testResults.slice(0, 2);
console.log(rangeResults);

const negativeRange = testResults.slice(-3, -1);
console.log(negativeRange);

const fromIndexTwo = testResults.slice(2);
console.log(fromIndexTwo);
