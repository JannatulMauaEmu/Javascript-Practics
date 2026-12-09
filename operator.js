const nameFragments = ['Max', 'Schwarz'];
const copiedNameFragments = [...nameFragments];
nameFragments.push('Mr');

console.log(nameFragments);     
console.log(copiedNameFragments); 

const prices = [10.99, 5.99, 3.99, 6.59];
console.log(Math.min(...prices)); 

const persons = [
  { name: 'Max', age: 30 },
  { name: 'Manuel', age: 31 },
];

const copiedPersons = [...persons];

const deepCopiedPersons = persons.map(person => ({
  name: person.name,
  age: person.age,
}));