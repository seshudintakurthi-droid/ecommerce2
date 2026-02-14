/**
 * Reviews rendering utilities
 */

/**
 * Generate star rating HTML with count
 */
export function getStarRatingHTML(rating, reviewCount = 0) {
    const stars = generateStarRating(rating);
    const reviewText = reviewCount > 0 ? `(${reviewCount} reviews)` : '';

    return `
        <div class="rating-stars">
            <span class="stars">${stars}</span>
            <span class="rating-number">${rating.toFixed(1)}</span>
            ${reviewCount > 0 ? `<span class="review-count">${reviewText}</span>` : ''}
        </div>
    `;
}

/**
 * Generate star rating string based on rating number
 */
function generateStarRating(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    return '★'.repeat(fullStars) +
        (hasHalfStar ? '⯨' : '') +
        '☆'.repeat(emptyStars);
}

/**
 * Render reviews list
 */
export function renderReviews(reviews) {
    if (!reviews || reviews.length === 0) {
        return '<p>No reviews yet. Be the first to review this product!</p>';
    }

    return reviews.map(review => `
        <div class="review-card">
            <div class="review-header">
                <strong>${review.reviewer}</strong>
                <span class="stars">${generateStarRating(review.rating)}</span>
            </div>
            <p class="review-comment">${review.comment}</p>
            <span class="review-date">${new Date(review.date).toLocaleDateString()}</span>
        </div>
    `).join('');
}
