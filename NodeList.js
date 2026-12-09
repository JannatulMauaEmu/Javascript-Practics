const list = document.querySelector('ul');
const listItems = document.querySelectorAll('li');

const listItems2 = list.getElementsByTagName('li');
const newli = document.createElement('li');
newli.textContent = 'Item 4';
list.append(newli);

console.log(listItems);
console.log(listItems2);

listItems[0].textContent = 'Item 1!';

