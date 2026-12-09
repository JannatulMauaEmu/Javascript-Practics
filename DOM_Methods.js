const list = document.querySelector('ul');
const newli = document.createElement('li');
newli.textContent = 'Item 4';

list.append(newli);
list.append(newli, 'Some text');

list.prepend(newli);

list.lastElementChild.before(newli);
list.lastElementChild.after(newli);

list.firstElementChild.replaceWith(newli);