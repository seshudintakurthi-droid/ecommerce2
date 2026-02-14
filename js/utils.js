// ===================================
// MODULE IX: Utility Functions
// Demonstrates: Array methods (map, filter, reduce), clean code practices
// ===================================

/**
 * MODULE IX: Filter products by category
 * Demonstrates: filter() method
 */
function filterByCategory(products, category) {
    // MODULE I: Conditional statement
    if (category === 'All') {
        // MODULE III: Spread operator for immutable copy
        return [...products];
    }

    // MODULE IX: filter() to get matching products
    return products.filter(product => product.category === category);
}

/**
 * MODULE IX: Search products by name
 * Demonstrates: filter() with string methods
 */
function searchProducts(products, searchTerm) {
    // MODULE I: const declaration
    const term = searchTerm.toLowerCase().trim();

    // MODULE I: Conditional - return all if search is empty
    if (term === '') {
        return products;
    }

    // MODULE IX: filter() with string includes()
    return products.filter(product => {
        // MODULE II: String method - toLowerCase() and includes()
        return product.name.toLowerCase().includes(term) ||
            product.description.toLowerCase().includes(term) ||
            product.category.toLowerCase().includes(term);
    });
}

/**
 * MODULE IX: Format currency in Indian Rupees
 * Demonstrates: String formatting, template literals
 */
function formatCurrency(amount) {
    // MODULE III: Template literal for string formatting
    return `₹${amount.toLocaleString('en-IN')}`;
}

/**
 * MODULE IX: Calculate total price of items
 * Demonstrates: reduce() method
 */
function calculateTotal(items) {
    // MODULE IX: reduce() to sum prices
    return items.reduce((total, item) => {
        return total + (item.price * item.quantity);
    }, 0);
}

/**
 * MODULE IX: Map products to HTML cards
 * Demonstrates: map() method, template literals
 */
function mapProductsToHTML(products, addToCartCallback) {
    // MODULE IX: map() to transform array to HTML strings
    return products.map(product => {
        // MODULE III: Template literal for HTML string
        return `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div class="product-info">
                    <div class="product-category">${product.category}</div>
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <div class="product-footer">
                        <span class="product-price">${formatCurrency(product.price)}</span>
                        <button class="add-to-cart-btn" onclick="handleAddToCart(${product.id})">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

/**
 * MODULE IX: Get unique categories from products
 * Demonstrates: map(), Set for unique values
 */
function getUniqueCategories(products) {
    // MODULE IX: map() to extract categories
    const categories = products.map(product => product.category);

    // Use Set to get unique values, then spread to array
    return ['All', ...new Set(categories)];
}

/**
 * MODULE III: Create filter buttons dynamically
 * Demonstrates: Arrow function, callback
 */
const createFilterButtons = (categories, onFilterClick) => {
    // MODULE IX: map() to create button HTML
    return categories.map((category, index) => {
        // MODULE I: Conditional operator for active class
        const activeClass = index === 0 ? 'active' : '';

        return `
            <button class="filter-btn ${activeClass}" 
                    onclick="handleCategoryFilter('${category}')" 
                    data-category="${category}">
                ${category}
            </button>
        `;
    }).join('');
};

/**
 * MODULE VII: Debounce function for search input
 * Demonstrates: setTimeout, closures, event loop
 */
function debounce(func, delay) {
    // MODULE I: let for mutable variable
    let timeoutId;

    // MODULE III: Return function (closure)
    return function (...args) {
        // MODULE VII: Clear previous timeout
        clearTimeout(timeoutId);

        // MODULE VII: setTimeout demonstrates async behavior
        timeoutId = setTimeout(() => {
            // MODULE III: Callback function execution
            func.apply(this, args);
        }, delay);
    };
}

/**
 * MODULE VI: Validate email format
 * Demonstrates: Regular expressions, string methods
 */
function validateEmail(email) {
    // Regular expression for email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * MODULE VI: Validate phone number (10 digits)
 * Demonstrates: Regular expressions
 */
function validatePhone(phone) {
    const phoneRegex = /^[0-9]{10}$/;
    return phoneRegex.test(phone);
}

/**
 * MODULE II: Show/hide elements
 * Demonstrates: DOM manipulation
 */
function toggleElement(elementId, show) {
    const element = document.getElementById(elementId);
    if (element) {
        element.style.display = show ? 'block' : 'none';
    }
}

/**
 * MODULE VII: Simulate async operation with Promise
 * Demonstrates: Promise creation, async behavior
 */
function simulateAsyncOperation(data, delay = 1000) {
    return new Promise((resolve, reject) => {
        // MODULE VII: setTimeout to simulate async operation
        setTimeout(() => {
            if (data) {
                resolve(data);
            } else {
                reject(new Error('No data provided'));
            }
        }, delay);
    });
}

// MODULE X: Export utility functions
export {
    filterByCategory,
    searchProducts,
    formatCurrency,
    calculateTotal,
    mapProductsToHTML,
    getUniqueCategories,
    createFilterButtons,
    debounce,
    validateEmail,
    validatePhone,
    toggleElement,
    simulateAsyncOperation
};
