const person = {
    name: 'Max'
};

const person2 = Object.assign({}, person);

person.name = 'Max a million';

console.log(person);
console.log(person2);