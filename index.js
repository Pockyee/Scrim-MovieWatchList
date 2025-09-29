const search = document.getElementById('search')
const searchBtn = document.getElementById('search-btn')
const movieContainer = document.getElementById('movie-container')

// document.addEventListener('click',e=>{
//     if (e.target.dataset.watchlist)
// })

searchBtn.addEventListener('click',searchMovie)

async function searchMovie() {
    const res = await fetch(`https://www.omdbapi.com/?apikey=cd283ba2&s=${search.value}`)
    const data = await res.json()
    console.log(data)
    let html = ''
    for (let movie of data.Search) {
        movieData = await getMovie(movie.imdbID)
        html += `
                <div class="movie">
                <img src="${movie.Poster}">
                <div>
                    <div>
                        <h2>${movie.Title}</h2>
                        <h3>⭐ ${movieData.imdbRating}</h3>
                    </div>
                    <div>
                        <h3>${movieData.Runtime}</h3>
                        <h3>${movieData.Genre}</h3>
                        <h3 data-watchlist=${movie.imdbID}>➕ Watchlist</h3>
                    </div>
                    <p>${movieData.Plot}</p>
                </div>
            </div>`
    }
    movieContainer.innerHTML = html
}

async function getMovie(id) {
    const res = await fetch(`https://www.omdbapi.com/?apikey=cd283ba2&i=${id}`)
    const data = await res.json()
    return data
}

