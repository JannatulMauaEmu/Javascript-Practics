const nameData = ['Max', 'Schwarz'];

const [firstName, lastName] = nameData;
console.log(firstName, lastName); 

const fullNameData = ['Max', 'Schwarz', 'Mr', 30];
const [fName, lName, ...otherInformation] = fullNameData;

console.log(fName, lName);      
console.log(otherInformation);   