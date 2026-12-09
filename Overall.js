const root = document.getElementById('root-el');
root.innerHTML = `<div
> 
<h2>Welcome!</h2>
<p>This is all create & rendered automatically!</p>
</div>
`;

root.insertAdjacentHTML('afterbegin', `
  <div>
  <h2>Welcome!</h2>
<p>This is all create & rendered automatically!</p>
</div>
    `);

const someParagraph = document.createElement('p');
root.append(someParagraph);

const clonedElement = someElement.cloneNode(true);

someElement.innerHTML = '';
someElement.remove();
someElement.parentNode.removeChild(someElement);

someElement.textContent = 'Hi there!';
someElement.textContent = someElement.textContent + 'More text!';