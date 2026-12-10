const person = {
    name: 'Max',
    hobbies: ['Sports', 'Cooking']
};

const person2 = { ...person };
person.age = 30;
person.hobbies.push('Coding');

console.log(person, person2);

const person3 = {
    ...person,
    age: 29,
    hobbies: [...person.hobbies]
};

console.log(person3);