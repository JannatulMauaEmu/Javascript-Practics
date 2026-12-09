const  entryTextSection = document.getElementById('entry-text');
const listRoot = document.getElementById('movie-list');

const updateUI = () => {
    if(movies.length === 0){
        entryTextSection.style.display = 'block';
    }
    else{
        entryTextSection.style.display = 'none';
    }
};

const renderNewMovieElement = (title,imageUrl,rating) => {
    const newMovieElement = document.createElement('li');
    newMovieElement.className = 'movie-element';
    newMovieElement.innerHTML = `
    <div class=movie-element__image">
    <img src="${imageUrl}" alt="${title}">
    </div>
    <div class="movie-element__info">
    <h2>${title}</h2>
    <p>${rating}/5 stars</p>
    </div>
    `;

    listRoot.append(newMovieElement);
};

addMovieModal = () =>{
    const titleValue = userInputs[0].value;
    const imageUrlValue = useInputs[1].value;
    const ratingValue = useInputs[2].value;

    if(
        titleValue.trim() === '' ||
        imageUrlValue.trim() === '' ||
        ratingValue.trim() === ''||
        +ratingValue < 1 ||
        +ratingValue > 5

    )
    {
        alert('Please enter valid values (rating between 1 and 5).');
        return;
    }

    const newMovie = {
        title: titleValue,
        image: imageUrlValue,
        rating: ratingValue
    };

movies.push(newMovie);
console.log(movies);
toggleMovieModal();
clearMovieInput();
updateUI();
renderNewMovieElement(newMovie.title,newMovie.image, newMovie.rating);
};

