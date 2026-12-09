const prices = [10.99, 5.99, 3.99, 6.59];

const  filteredArray = prices.filter((price, index, prices) => {
    return price > 6;
});
 
console.log(filteredArray);
