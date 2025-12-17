const STORAGE_KEY = 'movieReviews';

export function getAllReviews() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : {};
}

export function getReviews(movieID) {
    const allReviews = getAllReviews();
    return allReviews[movieID] || [];
}

export function saveReview(movieID, review) {
    const allReviews = getAllReviews();
    if (!allReviews[movieID]) allReviews[movieID] = [];
    allReviews[movieID].push(review);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(allReviews));
}

export function deleteReview(movieID, index) {
    const allReviews = getAllReviews();
    if (!allReviews[movieID]) return;

    allReviews[movieID].splice(index, 1);

    if (allReviews[movieID].length === 0) {
        delete allReviews[movieID];
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(allReviews));
}