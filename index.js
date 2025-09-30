const search = document.getElementById('search')
const searchBtn = document.getElementById('search-btn')
const movieContainer = document.getElementById('movie-container')

document.addEventListener('click',e=>{
    if (e.target.dataset.watchlist) {
        addToList(e.target.dataset.watchlist)
    }
})

searchBtn.addEventListener('click',searchMovie)

async function searchMovie() {
    const res = await fetch(`https://www.omdbapi.com/?apikey=cd283ba2&s=${search.value}`)
    const data = await res.json()
    console.log(data)
    await renderMovie(data.Search)
}

async function renderMovie(movieList) {
    let html = ''
    for (let movie of movieList) {
        movieData = await getMovie(movie.imdbID)
        html += `
                <div class="movie">
                <img src="${movie.Poster}" onerror="this.onerror=null; this.src='https://www.content.numetro.co.za/ui_images/no_poster.png';">
                <div>
                    <div>
                        <h2>${movie.Title}</h2>
                        <h3>⭐ ${movieData.imdbRating}</h3>
                    </div>
                    <div>
                        <h3>${movieData.Runtime}</h3>
                        <h3>${movieData.Genre}</h3>
                        <h3 class='watch' data-watchlist=${movie.imdbID}>➕ Watchlist</h3>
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

function addToList(movieID){
    let movieList = JSON.parse(localStorage.getItem("movieList")) || [];
    if (!movieList.includes(movieID)) {
        movieList.push(movieID)
    }
    console.log(movieList)
    localStorage.setItem("movieList", JSON.stringify(movieList));
}
