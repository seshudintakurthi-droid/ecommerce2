// ===================================
// MODULE VIII: Wishlist Management System
// ES6 Class for wishlist with localStorage
// ===================================

/**
 * Wishlist Class - Manages user's saved/favorite products
 * MODULE VIII: ES6 Class demonstration
 * MODULE VI: use of 'this' keyword
 */
class Wishlist {
    constructor() {
        // MODULE I: let declaration
        this.items = [];
        this.loadFromLocalStorage();
    }

    /**
     * MODULE II: Add item to wishlist
     * Demonstrates: Array methods, conditional logic
     */
    addItem(product) {
        // Check if already in wishlist
        const exists = this.items.findIndex(item => item.id === product.id) !== -1;

        if (!exists) {
            // MODULE III: Spread operator for immutable copy
            const wishlistItem = { ...product };
            // MODULE II: push() to add
            this.items.push(wishlistItem);
            this.saveToLocalStorage();
            this.updateWishlistBadge();
            return true;
        }
        return false;
    }

    /**
     * MODULE II: Remove item from wishlist
     */
    removeItem(productId) {
        const index = this.items.findIndex(item => item.id === productId);

        if (index !== -1) {
            // MODULE II: splice() to remove
            this.items.splice(index, 1);
            this.saveToLocalStorage();
            this.updateWishlistBadge();
            return true;
        }
        return false;
    }

    /**
     * Toggle item in wishlist (add if not present, remove if present)
     */
    toggleItem(product) {
        if (this.hasProduct(product.id)) {
            this.removeItem(product.id);
            return false; // removed
        } else {
            this.addItem(product);
            return true; // added
        }
    }

    /**
     * Check if product is in wishlist
     */
    hasProduct(productId) {
        return this.items.findIndex(item => item.id === productId) !== -1;
    }

    /**
     * MODULE IX: Get all wishlist items (immutable)
     */
    getItems() {
        // MODULE III: Spread operator for immutable copy
        return [...this.items];
    }

    /**
     * Get wishlist item count
     */
    getItemCount() {
        return this.items.length;
    }

    /**
     * Clear all wishlist items
     */
    clear() {
        this.items = [];
        this.saveToLocalStorage();
        this.updateWishlistBadge();
    }

    /**
     * Move item from wishlist to cart
     */
    moveToCart(productId, cart) {
        const product = this.items.find(item => item.id === productId);

        if (product) {
            // Add to cart
            cart.addItem(product);
            // Remove from wishlist
            this.removeItem(productId);
            return true;
        }
        return false;
    }

    /**
     * Save wishlist to localStorage
     */
    saveToLocalStorage() {
        const wishlistData = JSON.stringify(this.items);
        localStorage.setItem('wishlist', wishlistData);
    }

    /**
     * Load wishlist from localStorage
     */
    loadFromLocalStorage() {
        const wishlistData = localStorage.getItem('wishlist');

        if (wishlistData) {
            try {
                this.items = JSON.parse(wishlistData);
            } catch (error) {
                console.error('Error loading wishlist:', error);
                this.items = [];
            }
        }
    }

    /**
     * Update wishlist badge in navigation
     */
    updateWishlistBadge() {
        const badge = document.getElementById('wishlist-badge');

        if (badge) {
            badge.textContent = this.getItemCount();

            if (this.getItemCount() === 0) {
                badge.style.display = 'none';
            } else {
                badge.style.display = 'inline-block';
            }
        }
    }
}

// MODULE X: Export Wishlist class
export { Wishlist };
