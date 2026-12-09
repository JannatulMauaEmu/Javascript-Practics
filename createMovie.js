const clearMovieInput = () => {
    for (const userInput of userInputs) {
        userInput.value = '';
    }
};

const cancelAddMovieHandler = () => {
    toggleMovieModal();
    clearMovieInput();
};

const addMovieModal = () =>{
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
};
