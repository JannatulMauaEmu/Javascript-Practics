const numbers = [1,2,3];
console.log(numbers);

const emptyArray = new Array();
console.log(emptyArray);

const stringItems = new Array('Hi', 'Welcome');
console.log(stringItems);

const twoNumbers = new Array(5);
console.log(fixedLengthLengthArray);

const arrayWithoutNew = Array(1, 5);
console.log(arrayWithoutNew);

const yetMoreNumbers = Array.of(1, 2);
console.log(yetMoreNumbers);

const fromString = Array.from('Hi');
console.log(fromString);

const listItems = document.querySelectorAll('li');
console.log(listItems);

const arrayListItems = Array.from(listItems);
console.log(arrayListItems);