import { renderMovieCard } from './ui.js';

const API_KEY = '96878195';
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const resultsDiv = document.getElementById('results');

async function searchMovies(query) {
    const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(query)}&type=movie`);
    const data = await res.json();
    return data.Search || [];
}

searchBtn.addEventListener('click', async () => {
    resultsDiv.innerHTML = '';
    const query = searchInput.value.trim();
    if (!query) return alert('Please enter a search term.');
    const movies = await searchMovies(query);
    if (movies.length === 0) resultsDiv.innerHTML = '<p>No movies found.</p>';
    movies.forEach(movie => {
        resultsDiv.appendChild(renderMovieCard(movie));
    });
});
