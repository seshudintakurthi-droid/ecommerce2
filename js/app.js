// ===================================
// MODULE X: ES6 Modules
// Import reusable components
// ===================================

// MODULE X: Import from other modules
import { loadProducts } from './products.js';
import { Cart } from './cart.js';
import { Wishlist } from './wishlist.js';
import { getStarRatingHTML } from './reviews.js';
import {
    filterByCategory,
    searchProducts,
    formatCurrency,
    getUniqueCategories,
    createFilterButtons,
    debounce
} from './utils.js';

// ===================================
// STATE MANAGEMENT
// ===================================

// MODULE I: const for immutable references
const cart = new Cart();
const wishlist = new Wishlist();

// MODULE I: let for variables that will change
let allProducts = [];
let filteredProducts = [];
let activeCategory = 'All';

// Category icons mapping
const categoryIcons = {
    'Watches': '⌚',
    'Laptops': '💻',
    'Headphones': '🎧',
    'Phones': '📱',
    'Shoes': '👟',
    'Sunglasses': '🕶️',
    'Kitchen': '🍳',
    'Appliances': '🏠',
    'Cameras': '📷',
    'Tablets': '📱',
    'Gaming': '🎮',
    'Fitness': '🏋️'
};

// ===================================
// INITIALIZATION
// ===================================

/**
 * MODULE VIII: Async/await for initialization
 */
async function init() {
    try {
        // MODULE VIII: await for async operation
        allProducts = await loadProducts();
        filteredProducts = [...allProducts];

        // Update cart badge on page load
        cart.updateCartBadge();
        wishlist.updateWishlistBadge();

        // Setup Filters & Search (Dependent on allProducts)
        // Critical: Must run AFTER products are loaded
        // setupFilters();
        // populateNavbarCategories(); // Removed - function undefined and element missing

        setupFilters();
        setupNavFilters();
        setupSearch();

        // Render sections
        displayDealsSection();
        // displayCategoryShowcase(); // Removed
        displayBestsellersSection();

        // Display all products initially
        displayProducts(allProducts);

    } catch (error) {
        console.error('Error initializing app:', error);
        showNotification('Error loading products. Please refresh the page.');
    }
}

// ===================================
// AMAZON-STYLE SECTIONS
// ===================================

/**
 * Display Today's Deals (products with rating > 4.5)
 */
function displayDealsSection() {
    const dealsGrid = document.getElementById('deals-grid');
    if (!dealsGrid) return;

    const dealProducts = allProducts
        .filter(p => p.rating && p.rating >= 4.5)
        .slice(0, 4);

    dealsGrid.innerHTML = '';
    dealProducts.forEach(product => {
        const card = createProductCard(product);
        dealsGrid.appendChild(card);
    });
}

/**
 * Display Category Showcase
 */
function displayCategoryShowcase() {
    const showcase = document.getElementById('category-showcase');
    if (!showcase) return;

    const categories = getUniqueCategories(allProducts);

    showcase.innerHTML = categories.map(category => {
        const count = allProducts.filter(p => p.category === category).length;
        const icon = categoryIcons[category] || '📦';

        return `
            <div class="category-card" onclick="filterByShowcaseCategory('${category}')">
                <div class="category-icon">${icon}</div>
                <div class="category-name">${category}</div>
                <div class="category-count">${count} products</div>
            </div>
        `;
    }).join('');
}

/**
 * Display Bestsellers (highest rated products)
 */
function displayBestsellersSection() {
    const bestsellersGrid = document.getElementById('bestsellers-grid');
    if (!bestsellersGrid) return;

    const bestsellers = [...allProducts]
        .sort((a, b) => (b.rating || 0) - (a.rating || 0))
        .slice(0, 6);

    bestsellersGrid.innerHTML = '';
    bestsellers.forEach(product => {
        const card = createProductCard(product);
        bestsellersGrid.appendChild(card);
    });
}

/**
 * Filter by category from showcase
 */
window.filterByShowcaseCategory = function (category) {
    // 1. Scroll to products
    document.getElementById('products-grid').scrollIntoView({ behavior: 'smooth' });

    // 2. Update Navbar Dropdown State
    const navSelect = document.getElementById('nav-category-select');
    if (navSelect) {
        navSelect.value = category;
    }

    // 3. Clear Search Input (so we see ALL products in category)
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.value = '';
    }

    // 4. Update Filter State
    activeCategory = category;

    // 5. Perform Filtering
    filteredProducts = filterByCategory(allProducts, category);

    // 6. Display Results
    displayProducts(filteredProducts);

    // 7. Update Filter Buttons (if they exist)
    updateActiveFilterButton(category);

    showNotification(`Showing all ${category}`);
};

// ===================================
// PRODUCT DISPLAY
// ===================================

/**
 * MODULE II: Display products in grid
 */
function displayProducts(products) {
    const container = document.getElementById('products-grid');
    if (!container) return;

    container.innerHTML = '';

    if (products.length === 0) {
        container.innerHTML = '<p style="text-align: center; padding: 2rem; color: #718096;">No products found matching your criteria.</p>';
        return;
    }

    // MODULE II: forEach to iterate and create cards
    products.forEach(product => {
        const card = createProductCard(product);
        container.appendChild(card);
    });
}

/**
 * MODULE II & III: Create product card element
 * Demonstrates: DOM manipulation, object destructuring
 */
function createProductCard(product) {
    // MODULE III: Destructuring assignment
    const { id, name, price, category, image, description, rating = 0, reviewCount = 0 } = product;

    // MODULE II: Create elements
    const card = document.createElement('div');
    card.className = 'product-card';
    card.style.cursor = 'pointer';

    // Check if in wishlist
    const inWishlist = wishlist.hasProduct(id);
    const heartIcon = inWishlist ? '❤️' : '🤍';

    // MODULE III: Template literal for HTML
    // MODULE III: Template literal for HTML
    card.innerHTML = `
        <div class="product-image-container">
            <button class="wishlist-btn ${inWishlist ? 'in-wishlist' : ''}" data-product-id="${id}" title="${inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}">
                ${heartIcon}
            </button>
            <img src="${image}" alt="${name}" class="product-image" loading="lazy">
        </div>
        <div class="product-info">
            <div class="product-category">${category}</div>
            <h3 class="product-title">${name}</h3>
            <div class="product-rating">
                ${getStarRatingHTML(rating)} <span style="color: #a0aec0; font-size: 0.8em; margin-left: 5px;">(${reviewCount})</span>
            </div>
            
            <div class="product-footer">
                <span class="product-price">${formatCurrency(price)}</span>
                <button class="add-to-cart-btn" data-product-id="${id}">
                    Add to Cart
                </button>
            </div>
        </div>
    `;

    // Click card to view product details
    card.addEventListener('click', (e) => {
        // Don't navigate if clicking button
        if (!e.target.closest('.wishlist-btn') && !e.target.closest('.add-to-cart-btn')) {
            window.location.href = `product-detail.html?id=${id}`;
        }
    });

    // MODULE IV: Event listener on Add to Cart button
    const addButton = card.querySelector('.add-to-cart-btn');
    addButton.addEventListener('click', (e) => {
        e.stopPropagation();
        handleAddToCart(id);
    });

    // MODULE IV: Event listener on Wishlist button
    const wishlistBtn = card.querySelector('.wishlist-btn');
    wishlistBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent card click
        handleWishlistToggle(id);
    });

    return card;
}

// ===================================
// EVENT HANDLERS
// ===================================

/**
 * MODULE III: Arrow function for adding to cart
 * Demonstrates: Arrow function, callback
 */
const handleAddToCart = (productId) => {
    // MODULE II: findIndex to locate product
    const product = allProducts.find(p => p.id === productId);

    if (product) {
        // MODULE III: Spread operator - create copy before adding
        const productCopy = { ...product };
        cart.addItem(productCopy);

        // Visual feedback
        showNotification(`${product.name} added to cart!`);
    }
};

/**
 * Handle wishlist toggle
 */
const handleWishlistToggle = (productId) => {
    const product = allProducts.find(p => p.id === productId);

    if (product) {
        const added = wishlist.toggleItem(product);

        if (added) {
            showNotification(`${product.name} added to wishlist! ❤️`);
        } else {
            showNotification(`${product.name} removed from wishlist`);
        }

        // Re-render to update heart icon
        displayProducts(filteredProducts);
        // Re-render deals and bestsellers if they exist
        displayDealsSection();
        displayBestsellersSection();
    }
};

/**
 * MODULE III: Function expression for category filtering
 * Demonstrates: Function expression
 */
const handleCategoryFilter = function (category) {
    activeCategory = category;

    // MODULE II: Filter products
    filteredProducts = filterByCategory(allProducts, category);

    // Re-display products
    displayProducts(filteredProducts);

    // Update active button state
    updateActiveFilterButton(category);
};

/**
 * Update active filter button styling
 */
function updateActiveFilterButton(category) {
    // MODULE II: querySelectorAll to get all buttons
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
        if (btn.textContent === category) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

/**
 * Setup category filters
 */
function setupFilters() {
    const container = document.getElementById('category-filters');
    if (!container) return;

    // MODULE II: Get unique categories
    const categories = getUniqueCategories(allProducts);

    // Create filter buttons
    container.innerHTML = createFilterButtons(categories);

    // Add event listeners
    const buttons = container.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
        // MODULE IV: addEventListener
        btn.addEventListener('click', () => {
            const category = btn.textContent;
            handleCategoryFilter(category);
        });
    });
}

/**
 * MODULE VII: Setup search with debounce
 */
/**
 * MODULE VII: Setup search with debounce and Enter key
 */
function setupSearch() {
    const searchInput = document.getElementById('search-input');
    if (!searchInput) return;

    // 1. Debounced search for real-time filtering
    const debouncedSearch = debounce((query) => {
        performSearch(query);
    }, 300);

    // 2. Input event (typing)
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value;
        debouncedSearch(query);
    });

    // 3. Enter key event (immediate search + scroll)
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            const query = searchInput.value;
            performSearch(query);
            // Scroll to results
            document.getElementById('products-grid').scrollIntoView({ behavior: 'smooth' });
        }
    });
}

/**
 * Execute search logic
 */
function performSearch(query = '') {
    const searchInput = document.getElementById('search-input');
    const navCategorySelect = document.getElementById('nav-category-select');

    // Get values if not provided
    if (!query && searchInput) query = searchInput.value;
    const category = navCategorySelect ? navCategorySelect.value : 'All';

    // 1. Filter by Category first
    let results = allProducts;
    if (category !== 'All') {
        results = filterByCategory(allProducts, category);
    }

    // 2. Filter by Search Query
    if (query) {
        results = searchProducts(results, query);
    }

    // 3. Update State & UI
    filteredProducts = results;
    displayProducts(filteredProducts);

    // Show notification if needed
    if (query && results.length > 0) {
        // Optional: showNotification(`Found ${results.length} results`);
    }
}

/**
 * Setup Navigation Category Filter
 */
function setupNavFilters() {
    const navCategorySelect = document.getElementById('nav-category-select');
    if (!navCategorySelect) return;

    navCategorySelect.addEventListener('change', () => {
        performSearch();
    });
}

// Expose to window for button click
window.performSearch = () => {
    const searchInput = document.getElementById('search-input');
    performSearch(searchInput ? searchInput.value : '');
    document.getElementById('products-grid').scrollIntoView({ behavior: 'smooth' });
};

// ===================================
// UTILITY FUNCTIONS
// ===================================

/**
 * MODULE VII: Show notification with setTimeout
 */
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 1rem 2rem;
        border-radius: 50px;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    // MODULE VII: setTimeout to auto-remove
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 2000);
}

// ===================================
// EXPOSE FUNCTIONS GLOBALLY
// ===================================

/**
 * Expose functions to window for HTML onclick handlers
 */
window.handleAddToCart = handleAddToCart;
window.handleCategoryFilter = handleCategoryFilter;
window.handleWishlistToggle = handleWishlistToggle;

// ===================================
// ANIMATION KEYFRAMES (CSS-in-JS for notification)
// ===================================

const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize app when DOM is ready
init();
