const list = document.querySelector('ul');
const newli = document.createElement('li');
newli.textContent = 'Item 4';

const newli2 = newli.cloneNode(true);
list.append(newli, newli2);