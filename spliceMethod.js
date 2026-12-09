const hobbies = ['Sports', 'Cooking'];
hobbies.splice(1, 0, 'Good Food', 'Coding');
console.log(hobbies);

const removedFirst = hobbies.splice(0, 1);
console.log(hobbies);
console.log(removedFirst);

const removedLast = hobbies.splice(-1, 1);
console.log(hobbies);
console.log(removedLast);

hobbies.splice(-2, 1);
console.log(hobbies);