import { getReviews, saveReview, deleteReview } from './storage.js';

const API_KEY = '96878195';

const movieDetailsContainer = document.getElementById('movieDetails');
const savedReviewsContainer = document.getElementById('savedReviews');
const reviewText = document.getElementById('reviewText');
const reviewRating = document.getElementById('reviewRating');
const saveReviewBtn = document.getElementById('saveReviewBtn');

const params = new URLSearchParams(window.location.search);
const movieID = params.get('id');

async function fetchMovieDetails(id) {
    const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`);
    const data = await res.json();
    if (data.Response === "False") {
        console.error("OMDb error:", data.Error);
        return {};
    }
    return data;
}

async function displayMovieDetails() {
    if (!movieID) return;

    const movie = await fetchMovieDetails(movieID);
    if (!movie.Title) return;

    movieDetailsContainer.innerHTML = `
        <img src="${movie.Poster}" alt="${movie.Title}">
        <div>
            <h2>${movie.Title} (${movie.Year})</h2>
            <p><strong>Genre:</strong> ${movie.Genre}</p>
            <p><strong>IMDb Rating:</strong> ${movie.imdbRating}</p>
            <p><strong>Plot:</strong> ${movie.Plot}</p>
        </div>
    `;

    displayReviews();
}

function displayReviews() {
    savedReviewsContainer.innerHTML = '';
    const reviews = getReviews(movieID);

    reviews.forEach((review, index) => {
        const reviewEl = document.createElement('div');
        reviewEl.classList.add('review-item');

        const reviewContent = document.createElement('div');
        reviewContent.classList.add('review-content');
        reviewContent.textContent = `${review.text} (${review.rating} ★)`;
        reviewEl.appendChild(reviewContent);

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.addEventListener('click', () => {
            deleteReview(movieID, index);
            displayReviews();
        });
        reviewEl.appendChild(deleteBtn);

        savedReviewsContainer.appendChild(reviewEl);
    });
}

saveReviewBtn.addEventListener('click', () => {
    const text = reviewText.value.trim();
    const rating = parseInt(reviewRating.value);
    if (!text) return alert('Review cannot be empty.');

    saveReview(movieID, {
        text,
        rating,
        title: movieDetailsContainer.querySelector('h2')?.textContent || '',
        poster: movieDetailsContainer.querySelector('img')?.src || ''
    });

    reviewText.value = '';
    reviewRating.value = '1';
    displayReviews();
});

displayMovieDetails();
