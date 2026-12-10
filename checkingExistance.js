if ( 'info' in movie) {
    //info property exists on movie
}

if (!('info' in movie)) {
    // info property does not exist on movie
}

if(movie.info === undefined) {
    // info does not exist , was deleted, or was set to undefined
}