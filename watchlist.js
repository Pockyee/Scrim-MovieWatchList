
const movieContainer = document.getElementById('movie-container')

document.addEventListener('click',e=>{
    if (e.target.dataset.rmwatchlist) {
        rmFromList(e.target.dataset.rmwatchlist)
    }
})


let movieList = JSON.parse(localStorage.getItem("movieList")) || [];

console.log(movieList)
async function renderMovie(movieList) {
    let html = ''
    for (let movie of movieList) {
        movieData = await getMovie(movie)
        html += `
                <div class="movie">
                <img src="${movieData.Poster}" onerror="this.onerror=null; this.src='https://www.content.numetro.co.za/ui_images/no_poster.png';">
                <div>
                    <div>
                        <h2>${movieData.Title}</h2>
                        <h3>⭐ ${movieData.imdbRating}</h3>
                    </div>
                    <div>
                        <h3>${movieData.Runtime}</h3>
                        <h3>${movieData.Genre}</h3>
                        <h3 class='watch' data-rmwatchlist=${movieData.imdbID}>➖ Watchlist</h3>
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

function rmFromList(movieID){
    let movieList = JSON.parse(localStorage.getItem("movieList")) || [];
    if (movieList.includes(movieID)) {
        movieList = movieList.filter(item => item !== movieID)
    }
    console.log(movieList)
    localStorage.setItem("movieList", JSON.stringify(movieList));
    renderMovie(movieList)
}

renderMovie(movieList)
