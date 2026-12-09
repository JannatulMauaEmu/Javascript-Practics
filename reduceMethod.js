const prices = [10.99, 5.99, 3.99, 6.59];

const sum = prices.reduce((prevValue, curValue, curIndex, prices) =>{
    return prevValue + curValue;
}, 0);

console.log(sum);