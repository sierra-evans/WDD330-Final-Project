import { getAllReviews, deleteReview } from './storage.js';
import { renderMovieCard } from './ui.js';

const API_KEY = '96878195';
const archiveList = document.getElementById('archiveList');

async function fetchMovieDetails(id) {
    const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`);
    const data = await res.json();
    if (data.Response === "False") {
        console.error("OMDb error:", data.Error);
        return {};
    }
    return data;
}

export async function displayArchive() {
    archiveList.innerHTML = '';
    const allReviews = getAllReviews();

    for (const movieID in allReviews) {
        const reviews = allReviews[movieID];
        if (!reviews || reviews.length === 0) continue;

        const movie = await fetchMovieDetails(movieID);

        const movieContainer = document.createElement('div');
        movieContainer.classList.add('movie-archive-container');

        const movieCard = renderMovieCard(movie);
        movieContainer.appendChild(movieCard);

        const reviewsContainer = document.createElement('div');
        reviewsContainer.classList.add('reviews-container');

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
                displayArchive();
            });
            reviewEl.appendChild(deleteBtn);

            reviewsContainer.appendChild(reviewEl);
        });

        movieContainer.appendChild(reviewsContainer);
        archiveList.appendChild(movieContainer);
    }
}

displayArchive();
