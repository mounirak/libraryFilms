const inputMovie = document.getElementById('inputt'); // Fixed variable name
const btnSearch = document.getElementById('bntS'); // Fixed variable name
const contentMovie = document.getElementById('Movie'); // Fixed variable name
const key = '319d4471' // Your API key

btnSearch.addEventListener('click', displayContent); 

async function displayContent() { // Fixed function name
    let nameMovie = inputMovie.value.trim(); 
    if (!nameMovie) return; // Fixed variable name
    
    try {
        contentMovie.innerHTML = '<div class="loading">Searching movies...</div>'; // Fixed content
        
        const url = `http://www.omdbapi.com/?apikey=${key}&t=${nameMovie}`; // Fixed URL parameter
        const response = await fetch(url);
        if (!response.ok) throw new Error(`API request failed: ${response.status}`);
        
        const data = await response.json();
        contentMovie.innerHTML = '';
        
        if (data.Response === "False") {
            contentMovie.innerHTML = '<div class="no-movies">Movie not found ˙◠˙</div>';
            return;
        }

        const newMovi = document.createElement('div');
        newMovi.classList.add('pmovi');

        const newImg = document.createElement('img');
        newImg.src = data.Poster; // OMDb uses 'Poster' property
        newImg.classList.add('movie-poster');
        newImg.alt = `${data.Title} poster`; // Added alt text

        const movieInfo = document.createElement('div');
        movieInfo.classList.add('movie-info');

        movieInfo.innerHTML = `
            <h2 class="movie-title">${data.Title}</h2>
            <div class="movie-meta">
                <span class="movie-rating"><i class="fas fa-star"></i> ${data.imdbRating}/10 (IMDb)</span>
                <span class="movie-runtime">${data.Runtime}</span>
                <span class="movie-type">${data.Type}</span>
            </div>
            <div class="movie-genre">${data.Genre}</div>
            <p class="movie-plot">${data.Plot}</p>
            <div class="movie-details">
                <p><strong>Director:</strong> ${data.Director}</p>
                <p><strong>Actors:</strong> ${data.Actors}</p>
                <p><strong>Year:</strong> ${data.Year}</p>
            </div>
            <div class="movie-ratings">
                <span class="rating-badge imdb">IMDb: ${data.imdbRating}/10</span>
                ${data.Ratings && data.Ratings.length > 0 ? 
                    `<span class="rating-badge rotten">${data.Ratings[0].Source}: ${data.Ratings[0].Value}</span>` : ''}
            </div>
        `;

        newMovi.appendChild(newImg);
        newMovi.appendChild(movieInfo);
    
        contentMovie.appendChild(newMovi); // Append to container, not body
        
    } catch (error) {
        console.error("API Error:", error);
        contentMovie.innerHTML = `<div class="error">Error fetching movie data. Please try again.</div>`;
    }
}

// [Previous code remains the same until popularMedia array]

const popularMedia = [
    // Anime Series
    { title: "Death Note", type: "anime" },
    { title: "Attack on Titan", type: "anime" },
    { title: "Demon Slayer", type: "anime" },
    { title: "Persona", type: "anime" }, // Added Persona series
    { title: "My Hero Academia", type: "anime" },
    { title: "Alice in Borderland", type: "anime" }, // Added Alice in Borderland
    { title: "Jujutsu Kaisen", type: "anime" },
    { title: "Fullmetal Alchemist: Brotherhood", type: "anime" },
    { title: "Black Butler", type: "anime" }, // Added Black Butler
    { title: "Steins;Gate", type: "anime" },
    
    // Anime Films
    { title: "Spirited Away", type: "anime" },
    { title: "Your Name", type: "anime" },
    { title: "A Silent Voice", type: "anime" },
    { title: "Princess Mononoke", type: "anime" },
    { title: "Howl's Moving Castle", type: "anime" },
    { title: "Grave of the Fireflies", type: "anime" },
    
    // Popular Films
    { title: "Interstellar", type: "film" },
    { title: "Oldboy", type: "film" },
    { title: "Parasite", type: "film" },
    { title: "The Dark Knight", type: "film" },
    { title: "Pulp Fiction", type: "film" },
    { title: "Inception", type: "film" },
    { title: "The Shawshank Redemption", type: "film" },
    { title: "The Godfather", type: "film" },
    { title: "Fight Club", type: "film" },
    { title: "The Matrix", type: "film" },
    { title: "Se7en", type: "film" },
    { title: "Goodfellas", type: "film" },
    
    // Additional Series
    { title: "Breaking Bad", type: "series" }, // Added Breaking Bad
    { title: "Alice in Borderland", type: "series" }, // Live action version
    { title: "Black Mirror", type: "series" },
    { title: "Stranger Things", type: "series" },
    { title: "The Witcher", type: "series" }
];

async function fetchMovieData(title) {
    try {
        const url = `http://www.omdbapi.com/?apikey=${key}&t=${encodeURIComponent(title)}`;
        const response = await fetch(url);
        if (!response.ok) throw new Error(`API request failed: ${response.status}`);
        const data = await response.json();
        return data.Response === "True" ? data : null;
    } catch (error) {
        console.error(`Error fetching data for ${title}:`, error);
        return null;
    }
}

function createSmallCard(data) {
    const card = document.createElement('div');
    card.className = 'small-card';
    
    const posterUrl = data.Poster !== "N/A" ? data.Poster : 'https://via.placeholder.com/150x225?text=No+Poster';
    const isAnime = data.Genre?.includes('Animation') || data.Genre?.includes('Anime');
    
    card.innerHTML = `
        <div class="card-poster">
            <img src="${posterUrl}" alt="${data.Title}">
            <div class="card-badge">${isAnime ? 'Anime' : 'Film'}</div>
        </div>
        <div class="card-info">
            <h3 class="card-title">${data.Title}</h3>
            <div class="card-meta">
                <span class="card-year">${data.Year}</span>
                <span class="card-rating"><i class="fas fa-star"></i> ${data.imdbRating || 'N/A'}</span>
            </div>
        </div>
    `;
    
    // Add click event to show details
    card.addEventListener('click', () => {
        showMovieDetails(data);
    });
    
    return card;
}

function showMovieDetails(data) {
    contentMovie.innerHTML = '';
    
    const detailView = document.createElement('div');
    detailView.className = 'movie-detail';
    
    const posterUrl = data.Poster !== "N/A" ? data.Poster : 'https://via.placeholder.com/300x450?text=No+Poster';
    const isAnime = data.Genre?.includes('Animation') || data.Genre?.includes('Anime');
    
    detailView.innerHTML = `
        <div class="detail-poster">
            <img src="${posterUrl}" alt="${data.Title}">
            <button class="back-btn" onclick="displayPopularMedia()"><i class="fas fa-arrow-left"></i> Back</button>
        </div>
        <div class="detail-content">
            <div class="detail-header">
                <h2>${data.Title} <span>(${data.Year})</span></h2>
                <div class="detail-badge">${isAnime ? 'Anime' : 'Film'}</div>
            </div>
            
            <div class="detail-meta">
                <span class="rating"><i class="fas fa-star"></i> ${data.imdbRating || 'N/A'}/10</span>
                <span>${data.Runtime || 'N/A'}</span>
                <span>${data.Rated || 'N/A'}</span>
            </div>
            
            <div class="genre-tags">${data.Genre?.split(',').map(g => `<span>${g.trim()}</span>`).join('')}</div>
            
            <div class="detail-plot">
                <h3>Plot</h3>
                <p>${data.Plot || 'No plot available.'}</p>
            </div>
            
            <div class="detail-info">
                <p><strong>Director:</strong> ${data.Director || 'N/A'}</p>
                <p><strong>Cast:</strong> ${data.Actors || 'N/A'}</p>
            </div>
        </div>
    `;
    
    contentMovie.appendChild(detailView);
}

async function displayPopularMedia() {
    contentMovie.innerHTML = '<div class="loading"><i class="fas fa-spinner fa-spin"></i> Loading...</div>';
    
    // Fetch data for all media
    const mediaData = await Promise.all(
        popularMedia.map(item => fetchMovieData(item.title))
    );
    
    // Clear loading message
    contentMovie.innerHTML = '';
    
    // Create grid container
    const gridContainer = document.createElement('div');
    gridContainer.className = 'media-grid';
    
    // Add cards for each media item
    mediaData.forEach(data => {
        if (data) {
            const card = createSmallCard(data);
            gridContainer.appendChild(card);
        }
    });
    
    contentMovie.appendChild(gridContainer);
}


window.displayPopularMedia = displayPopularMedia;

// Display popular media when page loads
window.addEventListener('DOMContentLoaded', displayPopularMedia);
