// ========================================
// Moroccan Restaurant - JavaScript
// Cart Management, Filtering, and Interactions
// ========================================

// Menu Data
const menuData = [
    {
        id: 1,
        name: 'Beef Tagine with Prunes',
        category: 'tagine',
        price: 18.99,
        image: 'https://images.unsplash.com/photo-1585521537862-1f725ac2f0ba?w=400&h=300&fit=crop',
        description: 'Tender beef slow-cooked with dried prunes, almonds, and warm Moroccan spices'
    },
    {
        id: 2,
        name: 'Chicken Tagine with Lemon',
        category: 'tagine',
        price: 16.99,
        image: 'https://images.unsplash.com/photo-1626287897332-c52cc00b1a2f?w=400&h=300&fit=crop',
        description: 'Succulent chicken with preserved lemons, green olives, and fresh herbs'
    },
    {
        id: 3,
        name: 'Lamb Tagine with Almonds',
        category: 'tagine',
        price: 19.99,
        image: 'https://images.unsplash.com/photo-1585521537862-1f725ac2f0ba?w=400&h=300&fit=crop',
        description: 'Premium lamb slow-cooked with toasted almonds and apricots'
    },
    {
        id: 4,
        name: 'Seven Vegetables Couscous',
        category: 'couscous',
        price: 15.99,
        image: 'https://images.unsplash.com/photo-1504674900947-ab9a2f6c4e03?w=400&h=300&fit=crop',
        description: 'Fluffy couscous with seasonal vegetables, chickpeas, and raisins'
    },
    {
        id: 5,
        name: 'Chicken Couscous with Vegetables',
        category: 'couscous',
        price: 17.99,
        image: 'https://images.unsplash.com/photo-1504674900947-ab9a2f6c4e03?w=400&h=300&fit=crop',
        description: 'Tender chicken with fluffy couscous and caramelized vegetables'
    },
    {
        id: 6,
        name: 'Royal Couscous Supreme',
        category: 'couscous',
        price: 22.99,
        image: 'https://images.unsplash.com/photo-1504674900947-ab9a2f6c4e03?w=400&h=300&fit=crop',
        description: 'Premium blend of lamb, chicken, and vegetables with traditional spices'
    },
    {
        id: 7,
        name: 'Chicken Pastilla',
        category: 'appetizers',
        price: 16.99,
        image: 'https://images.unsplash.com/photo-1585307614271-e32814baf7d7?w=400&h=300&fit=crop',
        description: 'Crispy phyllo pastry with spiced chicken, almonds, and honey'
    },
    {
        id: 8,
        name: 'Beef Kibbeh',
        category: 'appetizers',
        price: 9.99,
        image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd37e4b?w=400&h=300&fit=crop',
        description: 'Ground beef meatballs with pine nuts and herbs'
    },
    {
        id: 9,
        name: 'Hummus with Za\'atar',
        category: 'appetizers',
        price: 7.99,
        image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=400&h=300&fit=crop',
        description: 'Creamy chickpea dip with traditional Middle Eastern spices'
    },
    {
        id: 10,
        name: 'Moroccan Mint Tea',
        category: 'drinks',
        price: 4.99,
        image: 'https://images.unsplash.com/photo-1597318155403-dbb05cdc1e42?w=400&h=300&fit=crop',
        description: 'Refreshing green tea with fresh mint and herbs'
    },
    {
        id: 11,
        name: 'Maghrebi Coffee',
        category: 'drinks',
        price: 5.99,
        image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b3f4?w=400&h=300&fit=crop',
        description: 'Strong, aromatic coffee infused with cardamom and spices'
    },
    {
        id: 12,
        name: 'Almond Milk Shake',
        category: 'drinks',
        price: 6.99,
        image: 'https://images.unsplash.com/photo-1577003833010-e66359b84e1d?w=400&h=300&fit=crop',
        description: 'Creamy almond milk shake with dates and honey'
    }
];

// Cart Data
let cart = [];

// ========================================
// DOM Elements
// ========================================

const menuGrid = document.getElementById('menuGrid');
const filterBtns = document.querySelectorAll('.filter-btn');
const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const closeCartBtn = document.getElementById('closeCart');
const modalOverlay = document.getElementById('modalOverlay');
const cartCountBadge = document.getElementById('cartCount');
const cartItemsContainer = document.getElementById('cartItems');
const cartEmpty = document.getElementById('cartEmpty');
const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-menu');
const contactForm = document.getElementById('contactForm');

// ========================================
// Initialize App
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    loadCart();
    renderMenuItems('all');
    setupEventListeners();
});

// ========================================
// Event Listeners
// ========================================

function setupEventListeners() {
    // Filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            renderMenuItems(e.target.dataset.filter);
        });
    });

    // Cart modal
    cartBtn.addEventListener('click', openCart);
    closeCartBtn.addEventListener('click', closeCart);
    modalOverlay.addEventListener('click', closeCart);

    // Menu items - delegated event listeners
    menuGrid.addEventListener('click', handleMenuItemClick);

    // Mobile menu toggle
    hamburger.addEventListener('click', toggleMobileMenu);

    // Close mobile menu on link click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Contact form
    contactForm.addEventListener('submit', handleContactForm);
}

// ========================================
// Menu Rendering and Filtering
// ========================================

/**
 * Renders menu items based on selected filter
 * @param {string} filter - Category filter ('all' or specific category)
 */
function renderMenuItems(filter) {
    menuGrid.innerHTML = '';

    const filteredItems = filter === 'all'
        ? menuData
        : menuData.filter(item => item.category === filter);

    filteredItems.forEach(item => {
        const menuItem = createMenuItemElement(item);
        menuGrid.appendChild(menuItem);
    });
}

/**
 * Creates a menu item DOM element
 * @param {object} item - Menu item data
 * @returns {HTMLElement} Menu item element
 */
function createMenuItemElement(item) {
    const div = document.createElement('div');
    div.className = 'menu-item';
    div.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div class="menu-item-content">
            <p class="menu-item-category">${capitalizeFirstLetter(item.category)}</p>
            <h3 class="menu-item-title">${item.name}</h3>
            <p class="menu-item-description">${item.description}</p>
            <div class="menu-item-footer">
                <span class="menu-item-price">$${item.price.toFixed(2)}</span>
                <button class="add-btn" data-id="${item.id}" aria-label="Add ${item.name} to cart">
                    Add to Cart
                </button>
            </div>
        </div>
    `;
    return div;
}

// ========================================
// Cart Management
// ========================================

/**
 * Handles menu item click (Add to Cart button)
 */
function handleMenuItemClick(e) {
    if (e.target.classList.contains('add-btn')) {
        const itemId = parseInt(e.target.dataset.id);
        addToCart(itemId);
    }
}

/**
 * Adds item to cart
 * @param {number} itemId - ID of item to add
 */
function addToCart(itemId) {
    const item = menuData.find(i => i.id === itemId);
    if (!item) return;

    const existingItem = cart.find(i => i.id === itemId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...item,
            quantity: 1
        });
    }

    saveCart();
    updateCartUI();
    showAddToCartNotification(item.name);
}

/**
 * Removes item from cart
 */
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    saveCart();
    updateCartUI();
}

/**
 * Updates item quantity in cart
 */
function updateQuantity(itemId, quantity) {
    const item = cart.find(i => i.id === itemId);
    if (item) {
        item.quantity = Math.max(1, quantity);
        saveCart();
        updateCartUI();
    }
}

/**
 * Updates the shopping cart UI
 */
function updateCartUI() {
    // Update cart count badge
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountBadge.textContent = totalItems;

    // Update cart items display
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '';
        cartEmpty.style.display = 'flex';
        document.querySelector('.checkout-btn').disabled = true;
    } else {
        cartEmpty.style.display = 'none';
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn" data-id="${item.id}" data-action="decrease">−</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" data-id="${item.id}" data-action="increase">+</button>
                        <button class="cart-item-remove" data-id="${item.id}">Remove</button>
                    </div>
                </div>
            </div>
        `).join('');

        document.querySelector('.checkout-btn').disabled = false;

        // Add event listeners to cart item buttons
        cartItemsContainer.addEventListener('click', (e) => {
            const itemId = parseInt(e.target.dataset.id);
            const action = e.target.dataset.action;

            if (action === 'increase') {
                updateQuantity(itemId, cart.find(i => i.id === itemId).quantity + 1);
            } else if (action === 'decrease') {
                updateQuantity(itemId, cart.find(i => i.id === itemId).quantity - 1);
            } else if (e.target.classList.contains('cart-item-remove')) {
                removeFromCart(itemId);
            }
        });
    }

    // Update cart summary
    updateCartSummary();
}

/**
 * Updates cart total, tax, and subtotal
 */
function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1; // 10% tax
    const total = subtotal + tax;

    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

// ========================================
// Cart Modal Management
// ========================================

/**
 * Opens the shopping cart modal
 */
function openCart() {
    cartModal.classList.add('active');
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

/**
 * Closes the shopping cart modal
 */
function closeCart() {
    cartModal.classList.remove('active');
    modalOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// ========================================
// Local Storage
// ========================================

/**
 * Saves cart to local storage
 */
function saveCart() {
    localStorage.setItem('moroccan_cart', JSON.stringify(cart));
}

/**
 * Loads cart from local storage
 */
function loadCart() {
    const savedCart = localStorage.getItem('moroccan_cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartUI();
    }
}

// ========================================
// Mobile Navigation
// ========================================

/**
 * Toggles mobile menu visibility
 */
function toggleMobileMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
}

// ========================================
// Contact Form
// ========================================

/**
 * Handles contact form submission
 */
function handleContactForm(e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    if (!name || !email || !message) {
        alert('Please fill in all fields');
        return;
    }

    // Simulate form submission
    console.log('Contact form submitted:', { name, email, message });

    // Show success message
    alert('Thank you for your message! We\'ll get back to you soon.');

    // Reset form
    contactForm.reset();
}

// ========================================
// Utility Functions
// ========================================

/**
 * Capitalizes the first letter of a string
 * @param {string} str - String to capitalize
 * @returns {string} Capitalized string
 */
function capitalizeFirstLetter(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Shows a notification when item is added to cart
 */
function showAddToCartNotification(itemName) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #c85a17, #d4a574);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
        z-index: 2000;
        animation: slideInRight 0.3s ease-out;
        font-weight: 600;
    `;
    notification.textContent = `✓ ${itemName} added to cart!`;
    document.body.appendChild(notification);

    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ========================================
// Smooth Scroll Behavior for Anchor Links
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========================================
// Checkout Button Handler
// ========================================

document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = total * 0.1;
    const finalTotal = total + tax;

    alert(`Order Summary:\n\nItems: ${cart.length}\nSubtotal: $${total.toFixed(2)}\nTax: $${tax.toFixed(2)}\n\nTotal: $${finalTotal.toFixed(2)}\n\nThank you for your order!`);

    // Clear cart after checkout
    cart = [];
    saveCart();
    updateCartUI();
    closeCart();
});

// ========================================
// Keyboard Navigation
// ========================================

document.addEventListener('keydown', (e) => {
    // Close cart modal with Escape key
    if (e.key === 'Escape' && cartModal.classList.contains('active')) {
        closeCart();
    }
});

// ========================================
// Intersection Observer for Lazy Loading Animation
// ========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all menu items for animation
setTimeout(() => {
    document.querySelectorAll('.menu-item').forEach(item => {
        observer.observe(item);
    });
}, 100);
