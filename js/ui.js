export function renderMovieCard(movie) {
    const div = document.createElement('div');
    div.classList.add('card');
    div.innerHTML = `
        <img src="${movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/150'}" alt="${movie.Title}">
        <h3>${movie.Title} (${movie.Year})</h3>
        <a href="details.html?id=${movie.imdbID}">View Details</a>
    `;
    return div;
}

export function renderReview(review) {
    const div = document.createElement('div');
    div.classList.add('reviewCard');
    div.innerHTML = `
        <strong>Rating: ${review.rating} ★</strong>
        <p>${review.text}</p>
        <button class="deleteReviewBtn">Delete</button>
    `;
    return div;
}