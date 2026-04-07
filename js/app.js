// =====================================================
// MAGIC MILLET COOKIES - APPLICATION LOGIC
// =====================================================

// Global State Management
let products = [];
let cart = [];
let currentPage = 'shop'; // shop, checkout, confirmation

// =====================================================
// INITIALIZATION
// =====================================================

document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    setupEventListeners();
    loadCartFromStorage();
    updateCartUI();
    renderProducts();
});

// =====================================================
// DATA MANAGEMENT
// =====================================================

// Load products from JSON file
async function loadProducts() {
    try {
        const response = await fetch('products.json');
        const data = await response.json();
        products = data.products;
    } catch (error) {
        console.error('Error loading products:', error);
        // Fallback to demo data if JSON fails to load
        products = getDemoProducts();
    }
}

// Demo products for fallback
function getDemoProducts() {
    return [
        {
            id: 1,
            name: "Ragi Cookies",
            variantType: "Finger Millet",
            price: 120,
            originalPrice: 135,
            description: "Delicious finger millet cookies rich in calcium and iron",
            image: "🍪",
            nutrition: { calories: 95, protein: "2.5g", fiber: "1.2g", minerals: "High in Calcium, Iron" },
            benefits: ["Rich source of calcium", "High iron content", "Low glycemic index", "Natural energy boost"],
            ingredients: ["Ragi flour", "Organic butter", "Jaggery", "Eggs", "Cardamom", "Vanilla"],
            rating: 4.8,
            reviews: 127,
            inStock: true,
            badges: ["Bestseller", "High Iron"]
        },
        {
            id: 2,
            name: "Jowar Cookies",
            variantType: "Sorghum",
            price: 125,
            originalPrice: 140,
            description: "Wholesome sorghum cookies packed with antioxidants",
            image: "🍪",
            nutrition: { calories: 98, protein: "2.8g", fiber: "1.4g", minerals: "Rich in Antioxidants" },
            benefits: ["Excellent antioxidants", "Gluten-free", "Reduces cholesterol", "Good digestion"],
            ingredients: ["Jowar flour", "Coconut oil", "Honey", "Eggs", "Cinnamon", "Almond"],
            rating: 4.7,
            reviews: 94,
            inStock: true,
            badges: ["Gluten-Free"]
        },
        {
            id: 3,
            name: "Bajra Cookies",
            variantType: "Pearl Millet",
            price: 115,
            originalPrice: 130,
            description: "Nutritious pearl millet cookies loaded with magnesium",
            image: "🍪",
            nutrition: { calories: 92, protein: "2.2g", fiber: "1.1g", minerals: "Rich in Magnesium" },
            benefits: ["High in magnesium", "Supports bone health", "Low fat content", "Weight management"],
            ingredients: ["Bajra flour", "Ghee", "Jaggery", "Eggs", "Ginger", "Sesame"],
            rating: 4.6,
            reviews: 78,
            inStock: true,
            badges: ["Low Fat"]
        },
        {
            id: 4,
            name: "Horsetail Millet Cookies",
            variantType: "Horsetail Millet",
            price: 130,
            originalPrice: 150,
            description: "Premium horsetail millet cookies with exceptional nutritional value",
            image: "🍪",
            nutrition: { calories: 100, protein: "3.0g", fiber: "1.5g", minerals: "Natural Silica, Phosphorus" },
            benefits: ["Natural silica for skin", "Strengthens tissues", "Rich in phosphorus", "Immune boost"],
            ingredients: ["Horsetail flour", "Organic butter", "Honey", "Eggs", "Lemon", "Coconut"],
            rating: 4.9,
            reviews: 52,
            inStock: true,
            badges: ["Premium", "Beauty Benefits"]
        },
        {
            id: 5,
            name: "Foxtail Millet Cookies",
            variantType: "Foxtail Millet",
            price: 135,
            originalPrice: 155,
            description: "Delightful foxtail millet cookies with high vitamin content",
            image: "🍪",
            nutrition: { calories: 101, protein: "2.9g", fiber: "1.6g", minerals: "B-vitamins, Zinc" },
            benefits: ["Rich in B-vitamins", "Zinc for immunity", "Regulates blood sugar", "Vegan friendly"],
            ingredients: ["Foxtail flour", "Coconut oil", "Maple syrup", "Eggs", "Vanilla", "Almonds"],
            rating: 4.7,
            reviews: 64,
            inStock: true,
            badges: ["Vegan-Friendly"]
        },
        {
            id: 6,
            name: "Kodo Millet Cookies",
            variantType: "Kodo Millet",
            price: 110,
            originalPrice: 125,
            description: "Tasty kodo millet cookies - nature's superfood in every bite",
            image: "🍪",
            nutrition: { calories: 88, protein: "2.1g", fiber: "0.9g", minerals: "Copper, Manganese" },
            benefits: ["Good copper source", "Bone health", "Budget-friendly", "Good digestion"],
            ingredients: ["Kodo flour", "Ghee", "Brown sugar", "Eggs", "Nutmeg", "Dates"],
            rating: 4.5,
            reviews: 41,
            inStock: true,
            badges: ["Budget-Friendly"]
        },
        {
            id: 7,
            name: "Brown Top Millet Cookies",
            variantType: "Brown Top Millet",
            price: 140,
            originalPrice: 160,
            description: "Exotic brown top millet cookies with premium ingredients",
            image: "🍪",
            nutrition: { calories: 103, protein: "3.1g", fiber: "1.7g", minerals: "Chromium, Iron" },
            benefits: ["Diabetes friendly", "Blood sugar control", "High protein", "Muscle building"],
            ingredients: ["Brown top flour", "Organic butter", "Honey", "Eggs", "Cumin", "Sesame"],
            rating: 4.8,
            reviews: 38,
            inStock: true,
            badges: ["High Protein", "Premium"]
        },
        {
            id: 8,
            name: "Premium Mixed Millet Deluxe",
            variantType: "All Mixed Millets",
            price: 175,
            originalPrice: 199,
            description: "Ultimate superfood blend - all millets combined in one delicious box",
            image: "🍪",
            nutrition: { calories: 102, protein: "3.2g", fiber: "2.0g", minerals: "Complete Mineral Profile" },
            benefits: ["Complete nutrition", "All benefits combined", "Perfect gift", "Premium experience"],
            ingredients: ["All millet flours", "Organic butter", "Honey", "Eggs", "All spices", "Nuts"],
            rating: 4.9,
            reviews: 189,
            inStock: true,
            badges: ["Best Seller", "Premium Gift"]
        }
    ];
}

// =====================================================
// CART MANAGEMENT
// =====================================================

// Add item to cart
function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...product,
            quantity: quantity
        });
    }

    saveCartToStorage();
    updateCartUI();
    showNotification(`${product.name} added to cart!`);
}

// Remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartToStorage();
    updateCartUI();
}

// Update item quantity
function updateQuantity(productId, quantity) {
    const item = cart.find(c => c.id === productId);
    if (item) {
        item.quantity = Math.max(1, quantity);
        saveCartToStorage();
        updateCartUI();
    }
}

// Save cart to localStorage
function saveCartToStorage() {
    localStorage.setItem('kayuMagicCart', JSON.stringify(cart));
}

// Load cart from localStorage
function loadCartFromStorage() {
    const saved = localStorage.getItem('kayuMagicCart');
    cart = saved ? JSON.parse(saved) : [];
}

// =====================================================
// CART CALCULATIONS
// =====================================================

function getSubtotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

function getTax() {
    return Math.round(getSubtotal() * 0.18 * 100) / 100;
}

function getTotal() {
    return getSubtotal() + getTax();
}

// =====================================================
// UI UPDATES
// =====================================================

// Update cart UI
function updateCartUI() {
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelector('.cart-count').textContent = cartCount;

    const subtotal = getSubtotal();
    const tax = getTax();
    const total = getTotal();

    document.getElementById('subtotal').textContent = `₹${subtotal.toFixed(2)}`;
    document.getElementById('tax').textContent = `₹${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `₹${total.toFixed(2)}`;

    // Update cart items display
    const cartItemsContainer = document.getElementById('cart-items');

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <p>Your cart is empty</p>
            </div>
        `;
        document.getElementById('checkout-btn').disabled = true;
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item fade-in">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 6px;">
                </div>
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">₹${item.price}</div>
                    <div class="cart-item-qty">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                        <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
                    </div>
                </div>
            </div>
        `).join('');
        document.getElementById('checkout-btn').disabled = false;
    }
}

// Render products grid
function renderProducts(filteredProducts = products) {
    const grid = document.getElementById('products-grid');

    if (filteredProducts.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem;">No products found</p>';
        return;
    }

    grid.innerHTML = filteredProducts.map(product => `
        <div class="product-card fade-in" onclick="showProductModal(${product.id})">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover;">
                ${product.badges.length > 0 ? `<div class="product-badge">${product.badges[0]}</div>` : ''}
            </div>
            <div class="product-info">
                <div class="product-type">${product.variantType}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-rating">⭐ ${product.rating} (${product.reviews} reviews)</div>
                <div class="product-footer">
                    <div class="product-price">
                        <span class="price">₹${product.price}</span>
                        <span class="original-price">₹${product.originalPrice}</span>
                    </div>
                    <button class="add-to-cart-btn" onclick="event.stopPropagation(); addToCart(${product.id})">Add</button>
                </div>
            </div>
        </div>
    `).join('');
}

// =====================================================
// FILTERING & SEARCH
// =====================================================

function filterProducts() {
    let filtered = products;

    // Search filter
    const searchValue = document.getElementById('search-input').value.toLowerCase();
    if (searchValue) {
        filtered = filtered.filter(p =>
            p.name.toLowerCase().includes(searchValue) ||
            p.variantType.toLowerCase().includes(searchValue) ||
            p.description.toLowerCase().includes(searchValue)
        );
    }

    // Price filter
    const priceFilter = document.getElementById('price-filter').value;
    if (priceFilter) {
        const [min, max] = priceFilter.split('-').map(Number);
        filtered = filtered.filter(p => p.price >= min && p.price <= max);
    }

    // Sort
    const sortFilter = document.getElementById('sort-filter').value;
    switch (sortFilter) {
        case 'price-low':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filtered.sort((a, b) => b.rating - a.rating);
            break;
    }

    renderProducts(filtered);
}

// =====================================================
// MODAL MANAGEMENT
// =====================================================

function showProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const modalBody = document.getElementById('modal-body');
    modalBody.innerHTML = `
        <div class="product-detail-image">
            <img src="${product.image}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 10px;">
        </div>
        <div class="product-detail-type">${product.variantType}</div>
        <h2 class="product-detail-name">${product.name}</h2>
        <p class="product-detail-description">${product.description}</p>

        <div class="product-detail-section">
            <h4>Nutrition Facts (per 100g)</h4>
            <div class="nutrition-grid">
                <div class="nutrition-item">
                    <div class="nutrition-label">Calories</div>
                    <div class="nutrition-value">${product.nutrition.calories}</div>
                </div>
                <div class="nutrition-item">
                    <div class="nutrition-label">Protein</div>
                    <div class="nutrition-value">${product.nutrition.protein}</div>
                </div>
                <div class="nutrition-item">
                    <div class="nutrition-label">Fiber</div>
                    <div class="nutrition-value">${product.nutrition.fiber}</div>
                </div>
                <div class="nutrition-item">
                    <div class="nutrition-label">Minerals</div>
                    <div class="nutrition-value">${product.nutrition.minerals}</div>
                </div>
            </div>
        </div>

        <div class="product-detail-section">
            <h4>Health Benefits</h4>
            <ul class="benefits-list">
                ${product.benefits.map(benefit => `<li>${benefit}</li>`).join('')}
            </ul>
        </div>

        <div class="product-detail-section">
            <h4>Ingredients</h4>
            <div class="ingredients-list">
                ${product.ingredients.map(ing => `<span class="ingredient-tag">${ing}</span>`).join('')}
            </div>
        </div>

        <div class="product-detail-section">
            <div class="product-rating">⭐ ${product.rating} out of 5 (${product.reviews} customer reviews)</div>
        </div>

        <div class="quantity-selector">
            <label>Quantity (Box of 10 pieces):</label>
            <input type="number" id="modal-quantity" value="1" min="1" max="10" class="qty-input">
        </div>

        <div style="display: flex; gap: 1rem; margin-bottom: 1rem;">
            <span style="font-size: 1.3rem; font-weight: bold; color: #E67E22;">₹${product.price}</span>
            <span style="text-decoration: line-through; color: #999;">₹${product.originalPrice}</span>
        </div>

        <button class="add-to-cart-final" onclick="addFromModal(${product.id})">Add to Cart</button>
    `;

    document.getElementById('product-modal').classList.add('active');
    document.getElementById('overlay').classList.add('active');
}

function addFromModal(productId) {
    const quantity = parseInt(document.getElementById('modal-quantity').value) || 1;
    addToCart(productId, quantity);
    closeProductModal();
}

function closeProductModal() {
    document.getElementById('product-modal').classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
}

// =====================================================
// CHECKOUT PROCESS
// =====================================================

function goToCheckout() {
    if (cart.length === 0) {
        showNotification('Cart is empty!');
        return;
    }

    currentPage = 'checkout';
    document.getElementById('overlay').classList.remove('active');
    document.getElementById('cart-sidebar').classList.remove('active');
    document.getElementById('checkout-page').classList.remove('hidden');
    window.scrollTo(0, 0);

    renderCheckoutSummary();
}

function renderCheckoutSummary() {
    const subtotal = getSubtotal();
    const tax = getTax();
    const total = getTotal();

    document.getElementById('checkout-subtotal').textContent = `₹${subtotal.toFixed(2)}`;
    document.getElementById('checkout-tax').textContent = `₹${tax.toFixed(2)}`;
    document.getElementById('checkout-total-amount').textContent = `₹${total.toFixed(2)}`;

    const checkoutItems = document.getElementById('checkout-items');
    checkoutItems.innerHTML = cart.map(item => `
        <div class="checkout-item">
            <div class="checkout-item-info">
                <div class="checkout-item-name">${item.name}</div>
                <div class="checkout-item-qty">Qty: ${item.quantity}</div>
            </div>
            <div class="checkout-item-price">₹${(item.price * item.quantity).toFixed(2)}</div>
        </div>
    `).join('');
}

function backToShop() {
    currentPage = 'shop';
    document.getElementById('checkout-page').classList.add('hidden');
    window.scrollTo(0, 0);
}

// =====================================================
// PAYMENT PROCESSING (MOCK)
// =====================================================

document.addEventListener('DOMContentLoaded', () => {
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', processPayment);
    }
});

function processPayment(e) {
    e.preventDefault();

    // Validate form
    const form = e.target;
    if (!form.checkValidity()) {
        showNotification('Please fill all required fields correctly');
        return;
    }

    // Get form data
    const formData = new FormData(form);
    const orderData = {
        name: formData.get('fullname'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        address: formData.get('address'),
        city: formData.get('city'),
        pincode: formData.get('pincode'),
        cardLast4: formData.get('cardnumber').slice(-4)
    };

    // Simulate payment processing with delay
    document.querySelector('.payment-btn').disabled = true;
    document.querySelector('.payment-btn').textContent = 'Processing...';

    setTimeout(() => {
        completeOrder(orderData);
    }, 2000);
}

function completeOrder(orderData) {
    currentPage = 'confirmation';

    // Generate order ID
    const orderId = 'ORD-' + Date.now().toString().slice(-6).padStart(6, '0');

    // Store order data
    const orderInfo = {
        id: orderId,
        items: cart,
        subtotal: getSubtotal(),
        tax: getTax(),
        total: getTotal(),
        customerData: orderData,
        date: new Date().toLocaleString()
    };

    localStorage.setItem('lastOrder', JSON.stringify(orderInfo));

    // Hide checkout, show confirmation
    document.getElementById('checkout-page').classList.add('hidden');
    document.getElementById('confirmation-page').classList.remove('hidden');

    // Populate confirmation details
    document.getElementById('order-id').textContent = orderId;
    document.getElementById('confirmation-amount').textContent = `₹${orderInfo.total.toFixed(2)}`;
    document.getElementById('confirmation-address').textContent = `${orderData.address}, ${orderData.city} - ${orderData.pincode}`;

    const confirmationItems = document.getElementById('confirmation-items');
    confirmationItems.innerHTML = cart.map(item => `
        <div class="confirmation-item">
            <div class="confirmation-item-name">${item.name}</div>
            <div class="confirmation-item-qty">x${item.quantity}</div>
            <div class="confirmation-item-price">₹${(item.price * item.quantity).toFixed(2)}</div>
        </div>
    `).join('');

    // Clear cart after order
    setTimeout(() => {
        cart = [];
        saveCartToStorage();
    }, 1000);

    window.scrollTo(0, 0);
}

function continueShopping() {
    currentPage = 'shop';
    document.getElementById('confirmation-page').classList.add('hidden');
    document.getElementById('checkout-form').reset();
    document.querySelector('.payment-btn').disabled = false;
    document.querySelector('.payment-btn').textContent = 'Complete Payment';
    updateCartUI();
    window.scrollTo(0, 0);
}

// =====================================================
// EVENT LISTENERS SETUP
// =====================================================

function setupEventListeners() {
    // Cart toggle
    document.getElementById('cart-toggle').addEventListener('click', toggleCart);
    document.getElementById('cart-close').addEventListener('click', closeCart);

    // Filter listeners
    document.getElementById('search-input').addEventListener('input', filterProducts);
    document.getElementById('price-filter').addEventListener('change', filterProducts);
    document.getElementById('sort-filter').addEventListener('change', filterProducts);

    // Newsletter form
    document.getElementById('newsletter-form').addEventListener('submit', handleNewsletter);

    // Close modals
    document.getElementById('overlay').addEventListener('click', closeAllModals);
}

function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('active');
    document.getElementById('overlay').classList.toggle('active');
}

function closeCart() {
    document.getElementById('cart-sidebar').classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
}

function closeAllModals() {
    closeProductModal();
    closeCart();
}

function handleNewsletter(e) {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    showNotification(`Thank you! Newsletter subscription confirmed for ${email}`);
    e.target.reset();
}

// =====================================================
// UTILITY FUNCTIONS
// =====================================================

function scrollToShop() {
    document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #2C5233;
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1000;
        animation: slideIn 0.3s ease;
        max-width: 300px;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animations for notifications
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

// Format currency
function formatCurrency(amount) {
    return `₹${amount.toFixed(2)}`;
}
