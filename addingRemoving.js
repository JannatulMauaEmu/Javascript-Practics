const hobbies = ['Sports', 'Cooking'];
hobbies.push('Reading');
hobbies.unshift('Coding');

const poppedHobby = hobbies.pop();
const shiftedHobby = hobbies.shift();
console.log(hobbies);

hobbies[1] = 'Coding';
console.log(hobbies);

hobbies[5] = 'Reading';
console.log(hobbies);
console.log(hobbies[4]);