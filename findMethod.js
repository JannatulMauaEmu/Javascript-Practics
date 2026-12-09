const personalData = [{ name: 'Max' },{name: 'Manuel'}];
const manuel = personData.find((person, index, persons) => {
    return person.name === 'Manuel';
});

manuel.name = 'Anna';
console.log(manuel, personData);

 const maxIndex = personData.findIndex((person, index, persons) =>{
    return person.name === 'Max';
 });

 console.log(maxIndex);