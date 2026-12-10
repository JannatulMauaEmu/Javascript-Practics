const person = {
    'user-name': 'Max'
};

const propKey = 'field 12';
const personDynamic = {
    [propKey]: 'Max'
};

console.log(personDynamic['field 12']);

delete someObject.someProp;