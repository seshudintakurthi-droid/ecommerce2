// ===================================
// MODULE VIII: ES6 Class - Cart Management System
// Demonstrates: Class, constructor, this keyword, methods
// ===================================

/**
 * Cart Class - Manages shopping cart operations
 * MODULE VIII: ES6 Class with constructor and methods
 * MODULE VI: Demonstrates use of 'this' keyword
 */
class Cart {
    constructor() {
        // MODULE I: let declaration for mutable data
        this.items = [];
        this.loadFromLocalStorage();
    }

    /**
     * MODULE II & III: Add item to cart
     * Demonstrates: Array methods (push, findIndex), object manipulation
     */
    addItem(product) {
        // MODULE II: findIndex() to check if product already exists
        const existingIndex = this.items.findIndex(item => item.id === product.id);

        if (existingIndex !== -1) {
            // MODULE VI: Mutable operation - directly modifying object
            this.items[existingIndex].quantity += 1;
        } else {
            // MODULE III: Spread operator to create new object
            const cartItem = {
                ...product,
                quantity: 1
            };
            // MODULE II: push() to add to array
            this.items.push(cartItem);
        }

        this.saveToLocalStorage();
        this.updateCartBadge();
        
        // MODULE VII: setTimeout to demonstrate event loop
        setTimeout(() => {
            console.log('Item added to cart (async message after 100ms)');
        }, 100);
    }

    /**
     * MODULE II: Update quantity of cart item
     * Demonstrates: findIndex, conditional logic
     */
    updateQuantity(productId, newQuantity) {
        // MODULE I: const for immutable reference
        const index = this.items.findIndex(item => item.id === productId);

        if (index !== -1) {
            // MODULE I: Conditional statement
            if (newQuantity <= 0) {
                // MODULE II: splice() to remove item
                this.items.splice(index, 1);
            } else {
                // MODULE VI: Mutable update
                this.items[index].quantity = newQuantity;
            }
            
            this.saveToLocalStorage();
            return true;
        }
        return false;
    }

    /**
     * MODULE II: Remove item from cart
     * Demonstrates: splice(), findIndex()
     */
    removeItem(productId) {
        const index = this.items.findIndex(item => item.id === productId);
        
        if (index !== -1) {
            // MODULE II: splice() to remove element
            this.items.splice(index, 1);
            this.saveToLocalStorage();
            return true;
        }
        return false;
    }

    /**
     * MODULE IX: Calculate total using reduce()
     * Demonstrates: reduce() array method for aggregation
     */
    getTotal() {
        // MODULE IX: reduce() to calculate sum
        return this.items.reduce((total, item) => {
            return total + (item.price * item.quantity);
        }, 0);
    }

    /**
     * MODULE IX: Calculate subtotal (same as total for this simple cart)
     */
    getSubtotal() {
        return this.getTotal();
    }

    /**
     * Calculate tax (18% GST)
     */
    getTax() {
        return Math.round(this.getSubtotal() * 0.18);
    }

    /**
     * Get grand total including tax
     */
    getGrandTotal() {
        return this.getSubtotal() + this.getTax();
    }

    /**
     * MODULE IX: Get total item count for cart badge
     * Demonstrates: reduce() for counting
     */
    getItemCount() {
        // MODULE IX: reduce() to sum quantities
        return this.items.reduce((count, item) => count + item.quantity, 0);
    }

    /**
     * MODULE IX: Get all items (immutable copy)
     * Demonstrates: Spread operator for immutability
     */
    getItems() {
        // MODULE III: Spread operator to return copy (immutable)
        return [...this.items];
    }

    /**
     * MODULE II: Check if cart contains a specific product
     * Demonstrates: includes() - but we use findIndex for objects
     */
    hasProduct(productId) {
        return this.items.findIndex(item => item.id === productId) !== -1;
    }

    /**
     * Clear all items from cart
     */
    clear() {
        this.items = [];
        this.saveToLocalStorage();
        this.updateCartBadge();
    }

    /**
     * Save cart to localStorage for persistence
     */
    saveToLocalStorage() {
        // MODULE I: var deprecated, using const
        const cartData = JSON.stringify(this.items);
        localStorage.setItem('cart', cartData);
    }

    /**
     * Load cart from localStorage
     */
    loadFromLocalStorage() {
        // MODULE I: const for immutable reference
        const cartData = localStorage.getItem('cart');
        
        // MODULE I: Conditional statement
        if (cartData) {
            try {
                this.items = JSON.parse(cartData);
            } catch (error) {
                console.error('Error loading cart:', error);
                this.items = [];
            }
        }
    }

    /**
     * Update cart badge in navigation
     */
    updateCartBadge() {
        // MODULE I: DOM method
        const badge = document.getElementById('cart-badge');
        
        if (badge) {
            // MODULE I: DOM manipulation
            badge.textContent = this.getItemCount();
            
            // MODULE I: Conditional - hide badge if empty
            if (this.getItemCount() === 0) {
                badge.style.display = 'none';
            } else {
                badge.style.display = 'inline-block';
            }
        }
    }
}

// MODULE X: Export Cart class
export { Cart };
