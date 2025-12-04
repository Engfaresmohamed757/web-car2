// Sample car parts data
const carParts = [
    {
        id: 1,
        name: "BMW Engine Oil Filter",
        price: 29.99,
        cost: 20.99, // Assuming a cost for profit calculation
        category: "engine",
        brand: "bmw",
        image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400&h=300&fit=crop",
        description: "High-quality engine oil filter for BMW vehicles"
    },
    {
        id: 2,
        name: "Brake Pad Set",
        price: 89.99,
        cost: 62.99,
        category: "brake",
        brand: "bmw",
        image: "https://images.unsplash.com/photo-1492144534651-ae79c964c9d7?w=400&h=300&fit=crop",
        description: "Premium brake pad set for optimal stopping power"
    },
    {
        id: 3,
        name: "Shock Absorber",
        price: 149.99,
        cost: 104.99,
        category: "suspension",
        brand: "mercedes",
        image: "https://images.unsplash.com/photo-1486754735734-325b5831c3ad?w=400&h=300&fit=crop",
        description: "Heavy-duty shock absorber for smooth ride"
    },
    {
        id: 4,
        name: "Headlight Assembly",
        price: 199.99,
        cost: 139.99,
        category: "electrical",
        brand: "audi",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=300&fit=crop",
        description: "LED headlight assembly with modern design"
    },
    {
        id: 5,
        name: "Front Bumper",
        price: 299.99,
        cost: 209.99,
        category: "body",
        brand: "toyota",
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop",
        description: "OEM front bumper replacement"
    },
    {
        id: 6,
        name: "Air Filter",
        price: 24.99,
        cost: 17.49,
        category: "engine",
        brand: "honda",
        image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400&h=300&fit=crop",
        description: "High-performance air filter"
    }
];

// Cart management
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let products = JSON.parse(localStorage.getItem('products')) || carParts;
let isAdminLoggedIn = sessionStorage.getItem('isAdminLoggedIn') === 'true';

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    renderParts();
    updateCartCount();
    setupEventListeners();
    loadSalesData();
    loadCustomersData();
    updateAdminUI();
}

// Setup event listeners
function setupEventListeners() {
    // Navigation
    document.getElementById('cartBtn')?.addEventListener('click', openCart);
    document.getElementById('adminBtn')?.addEventListener('click', openLoginModal);
    document.getElementById('logoutBtn')?.addEventListener('click', logout);
    document.getElementById('closeCart')?.addEventListener('click', closeCart);
    document.getElementById('closeAdmin')?.addEventListener('click', closeAdminPanel);
    document.getElementById('closeProductDetails')?.addEventListener('click', closeProductDetails);
    document.getElementById('closeLogin')?.addEventListener('click', closeLoginModal);
    
    // Cart
    document.getElementById('clearCart')?.addEventListener('click', clearCart);
    document.getElementById('checkoutBtn')?.addEventListener('click', openCheckout);
    
    // Parts filters
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            const filter = e.target.getAttribute('data-filter');
            filterParts(filter);
        });
    });
    
    // Admin tabs
    document.querySelectorAll('.admin-tabs .tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const tab = e.target.getAttribute('data-tab');
            switchAdminTab(tab);
        });
    });
    
    // Sales tabs
    document.querySelectorAll('.sales-tabs .tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const tab = e.target.getAttribute('data-tab');
            switchSalesTab(tab);
        });
    });
    
    // Product form
    document.getElementById('productForm')?.addEventListener('submit', handleProductFormSubmit);

    // Login form
    document.getElementById('loginForm')?.addEventListener('submit', handleLogin);
    
    // Image upload
    document.getElementById('imageUploadInput')?.addEventListener('change', handleImageUpload);
    document.getElementById('uploadImagesBtn')?.addEventListener('click', uploadImages);
    
    // Brand cards
    document.querySelectorAll('.brand-card').forEach(card => {
        card.addEventListener('click', () => {
            const brand = card.getAttribute('data-brand');
            filterPartsByBrand(brand);
        });
    });
    
    // Explore button
    document.getElementById('exploreBtn')?.addEventListener('click', () => {
        document.getElementById('car-brands')?.scrollIntoView({ behavior: 'smooth' });
    });
}

// Render parts
function renderParts(filter = 'all') {
    const partsGrid = document.getElementById('partsGrid');
    if (!partsGrid) return;
    
    let filteredParts = products;
    
    if (filter !== 'all') {
        filteredParts = products.filter(part => part.category === filter);
    }
    
    partsGrid.innerHTML = filteredParts.map(part => `
        <div class="part-card" onclick="showProductDetails(${part.id})">
            <img src="${part.image}" alt="${part.name}" class="part-card-image">
            <h3 class="part-card-name">${part.name}</h3>
            <p class="part-card-price">$${part.price.toFixed(2)}</p>
            <button class="btn btn-primary" onclick="event.stopPropagation(); addToCart(${part.id})">
                <i class="fas fa-shopping-cart"></i> Add to Cart
            </button>
        </div>
    `).join('');
}

// Filter parts
function filterParts(filter) {
    renderParts(filter);
}

// Filter parts by brand
function filterPartsByBrand(brand) {
    const partsGrid = document.getElementById('partsGrid');
    if (!partsGrid) return;
    
    const filteredParts = products.filter(part => part.brand === brand);
    
    partsGrid.innerHTML = filteredParts.map(part => `
        <div class="part-card" onclick="showProductDetails(${part.id})">
            <img src="${part.image}" alt="${part.name}" class="part-card-image">
            <h3 class="part-card-name">${part.name}</h3>
            <p class="part-card-price">$${part.price.toFixed(2)}</p>
            <button class="btn btn-primary" onclick="event.stopPropagation(); addToCart(${part.id})">
                <i class="fas fa-shopping-cart"></i> Add to Cart
            </button>
        </div>
    `).join('');
    
    // Scroll to parts section
    document.getElementById('parts')?.scrollIntoView({ behavior: 'smooth' });
}

// Show product details
function showProductDetails(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    
    const modal = document.getElementById('productDetailsModal');
    document.getElementById('mainProductImage').src = product.image;
    document.getElementById('productDetailsName').textContent = product.name;
    document.getElementById('productDetailsPrice').textContent = `$${product.price.toFixed(2)}`;
    document.getElementById('productDetailsDescription').textContent = product.description;
    
    document.getElementById('addToCartFromDetails').onclick = () => {
        addToCart(id);
        closeProductDetails();
    };
    
    modal.classList.add('active');
}

function closeProductDetails() {
    document.getElementById('productDetailsModal').classList.remove('active');
}

// Add to cart
function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartCount();
    saveCart();
    showMessage('Product added to cart!', 'success');
}

// Update cart count
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        cartCount.textContent = count;
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Open cart modal
function openCart() {
    const modal = document.getElementById('cartModal');
    renderCart();
    modal.classList.add('active');
}

// Close cart modal
function closeCart() {
    document.getElementById('cartModal').classList.remove('active');
}

// Render cart
function renderCart() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (!cartItems || !cartTotal) return;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty</p>';
        cartTotal.textContent = '0.00';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <h4 class="cart-item-name">${item.name}</h4>
                <p class="cart-item-price">$${item.price.toFixed(2)}</p>
            </div>
            <div class="cart-item-quantity">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
            <button class="btn btn-secondary" onclick="removeFromCart(${item.id})">Remove</button>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toFixed(2);
}

// Update quantity
function updateQuantity(id, change) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    
    item.quantity += change;
    if (item.quantity <= 0) {
        removeFromCart(id);
    } else {
        updateCartCount();
        saveCart();
        renderCart();
    }
}

// Remove from cart
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartCount();
    saveCart();
    renderCart();
}

// Clear cart
function clearCart() {
    cart = [];
    updateCartCount();
    saveCart();
    renderCart();
    showMessage('Cart cleared!', 'info');
}

// Open checkout
function openCheckout() {
    if (cart.length === 0) {
        showMessage('Your cart is empty!', 'error');
        return;
    }
    showMessage('Checkout functionality coming soon!', 'info');
}

// Login System
function openLoginModal() {
    document.getElementById('loginModal').classList.add('active');
}

function closeLoginModal() {
    document.getElementById('loginModal').classList.remove('active');
}

function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // IMPORTANT: In a real application, this would be a secure call to a server.
    // This is for demonstration purposes only.
    if (username === 'admin' && password === 'password123') {
        isAdminLoggedIn = true;
        sessionStorage.setItem('isAdminLoggedIn', 'true');
        closeLoginModal();
        updateAdminUI();
        openAdminPanel();
        showMessage('Login successful!', 'success');
    } else {
        showMessage('Invalid username or password', 'error');
    }
}

function logout() {
    isAdminLoggedIn = false;
    sessionStorage.removeItem('isAdminLoggedIn');
    updateAdminUI();
    closeAdminPanel();
    showMessage('You have been logged out.', 'info');
}

function updateAdminUI() {
    const adminBtn = document.getElementById('adminBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const salesSection = document.getElementById('sales-customers');

    adminBtn.style.display = isAdminLoggedIn ? 'none' : 'block';
    logoutBtn.style.display = isAdminLoggedIn ? 'block' : 'none';
    salesSection.style.display = isAdminLoggedIn ? 'block' : 'none';
}

// Admin Panel
function openAdminPanel() {
    if (!isAdminLoggedIn) {
        showMessage('Please log in to access the admin panel.', 'error');
        openLoginModal();
        return;
    }
    document.getElementById('adminModal').classList.add('active');
    loadAdminProducts();
}

function closeAdminPanel() {
    document.getElementById('adminModal').classList.remove('active');
}

function switchAdminTab(tab) {
    document.querySelectorAll('.admin-tabs .tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    
    document.querySelector(`[data-tab="${tab}"]`).classList.add('active');
    document.getElementById(`${tab}Tab`).classList.add('active');
}

// Add product
function handleProductFormSubmit(e) {
    e.preventDefault();
    const productId = document.getElementById('productIdToEdit').value;

    if (productId) {
        updateProduct(productId);
    } else {
        addNewProduct();
    }
}

function addNewProduct() {
    
    const name = document.getElementById('productName').value;
    const price = parseFloat(document.getElementById('productPrice').value);
    const description = document.getElementById('productDescription').value;
    const category = document.getElementById('productCategory').value;
    const brand = document.getElementById('productBrand').value;
    
    const newProduct = {
        id: Date.now(), // Use timestamp for a more unique ID
        name,
        price,
        cost: price * 0.7, // Assume cost is 70% of price
        description,
        category,
        brand,
        image: 'https://images.unsplash.com/photo-1486754735734-325b5831c3ad?w=400&h=300&fit=crop'
    };
    
    products.push(newProduct);
    localStorage.setItem('products', JSON.stringify(products));
    
    document.getElementById('productForm').reset();
    loadAdminProducts();
    renderParts();
    showMessage('Product added successfully!', 'success');
}

function editProduct(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    document.getElementById('productIdToEdit').value = product.id;
    document.getElementById('productName').value = product.name;
    document.getElementById('productPrice').value = product.price;
    document.getElementById('productDescription').value = product.description;
    document.getElementById('productCategory').value = product.category;
    document.getElementById('productBrand').value = product.brand;

    document.getElementById('productFormSubmitBtn').textContent = 'Update Product';
    document.getElementById('productForm').scrollIntoView({ behavior: 'smooth' });
}

function updateProduct(id) {
    const productIndex = products.findIndex(p => p.id === parseInt(id));
    if (productIndex === -1) return;

    products[productIndex].name = document.getElementById('productName').value;
    products[productIndex].price = parseFloat(document.getElementById('productPrice').value);
    products[productIndex].description = document.getElementById('productDescription').value;
    products[productIndex].category = document.getElementById('productCategory').value;
    products[productIndex].brand = document.getElementById('productBrand').value;
    products[productIndex].cost = products[productIndex].price * 0.7; // Recalculate cost

    localStorage.setItem('products', JSON.stringify(products));
    
    document.getElementById('productForm').reset();
    document.getElementById('productIdToEdit').value = '';
    document.getElementById('productFormSubmitBtn').textContent = 'Add Product';
    loadAdminProducts();
    renderParts();
    showMessage('Product updated successfully!', 'success');
}

// Load admin products
function loadAdminProducts() {
    const list = document.getElementById('adminProductsList');
    if (!list) return;
    
    list.innerHTML = products.map(product => `
        <div class="admin-product-item">
            <div>
                <h4>${product.name}</h4>
                <p>$${product.price.toFixed(2)}</p>
            </div>
            <div>
                <button class="btn btn-small btn-secondary" onclick="editProduct(${product.id})">Edit</button>
                <button class="btn btn-small" onclick="deleteProduct(${product.id})">Delete</button>
            </div>
        </div>
    `).join('');
}

// Delete product
function deleteProduct(id) {
    products = products.filter(p => p.id !== id);
    localStorage.setItem('products', JSON.stringify(products));
    loadAdminProducts();
    renderParts();
    showMessage('Product deleted!', 'success');
}

// Image upload handling
let uploadedImages = [];

function handleImageUpload(e) {
    const files = Array.from(e.target.files);
    const preview = document.getElementById('imagePreview');
    
    uploadedImages = [];
    
    files.forEach((file, index) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            uploadedImages.push({
                file: file,
                url: e.target.result
            });
            
            preview.innerHTML += `
                <div class="preview-image">
                    <img src="${e.target.result}" alt="Preview ${index + 1}">
                    <button class="remove-btn" onclick="removePreviewImage(${index})">&times;</button>
                </div>
            `;
        };
        reader.readAsDataURL(file);
    });
}

function removePreviewImage(index) {
    uploadedImages.splice(index, 1);
    updateImagePreview();
}

function updateImagePreview() {
    const preview = document.getElementById('imagePreview');
    preview.innerHTML = uploadedImages.map((img, index) => `
        <div class="preview-image">
            <img src="${img.url}" alt="Preview ${index + 1}">
            <button class="remove-btn" onclick="removePreviewImage(${index})">&times;</button>
        </div>
    `).join('');
}

function uploadImages() {
    if (uploadedImages.length === 0) {
        showMessage('Please select images first!', 'error');
        return;
    }
    
    // In a real application, you would upload to a server
    showMessage(`${uploadedImages.length} image(s) ready for upload!`, 'success');
    uploadedImages = [];
    document.getElementById('imagePreview').innerHTML = '';
    document.getElementById('imageUploadInput').value = '';
}

// Sales & Customers
function switchSalesTab(tab) {
    document.querySelectorAll('.sales-tabs .tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelectorAll('#salesTab, #customersTab').forEach(content => {
        content.classList.remove('active');
    });
    
    document.querySelector(`.sales-tabs [data-tab="${tab}"]`).classList.add('active');
    document.getElementById(`${tab}Tab`).classList.add('active');
}

function loadSalesData() {
    if (!isAdminLoggedIn) return;

    // Sample sales data
    const sales = [
        { id: 1, customer: 'John Doe', productId: 1, amount: 29.99, date: '2024-01-15' },
        { id: 2, customer: 'Jane Smith', productId: 2, amount: 89.99, date: '2024-01-14' },
        { id: 3, customer: 'Bob Johnson', productId: 3, amount: 149.99, date: '2024-01-13' }
    ];
    
    const totalSales = sales.reduce((sum, sale) => sum + sale.amount, 0);
    const totalCost = sales.reduce((sum, sale) => {
        const product = products.find(p => p.id === sale.productId);
        return sum + (product ? product.cost : 0);
    }, 0);
    const netProfit = totalSales - totalCost;

    document.getElementById('totalSales').textContent = `$${totalSales.toFixed(2)}`;
    document.getElementById('totalOrders').textContent = sales.length;
    const netProfitEl = document.querySelector('.sales-stats .stat-card:nth-child(4) h3');
    if (netProfitEl) {
        netProfitEl.textContent = `$${netProfit.toFixed(2)}`;
    }
    
    const salesList = document.getElementById('salesList');
    if (salesList) {
        salesList.innerHTML = sales.map(sale => `
            <div class="sale-item">
                <div>
                    <h4>${sale.customer}</h4> 
                    <p>${products.find(p => p.id === sale.productId)?.name || 'Unknown Product'} - ${sale.date}</p>
                </div>
                <div class="sale-amount">$${sale.amount.toFixed(2)}</div>
            </div>
        `).join('');
    }
}

function loadCustomersData() {
    if (!isAdminLoggedIn) return;

    const customers = [
        { id: 1, name: 'John Doe', email: 'john@example.com', orders: 5, total: 299.95 },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', orders: 3, total: 179.98 },
        { id: 3, name: 'Bob Johnson', email: 'bob@example.com', orders: 2, total: 149.99 }
    ];
    
    document.getElementById('totalCustomers').textContent = customers.length;
    
    const customersList = document.getElementById('customersList');
    if (customersList) {
        customersList.innerHTML = customers.map(customer => `
            <div class="customer-item">
                <h4>${customer.name}</h4>
                <p>${customer.email}</p>
                <p>Orders: ${customer.orders} | Total: $${customer.total.toFixed(2)}</p>
            </div>
        `).join('');
    }
}

// Message system
function showMessage(message, type = 'info') {
    const container = document.getElementById('notification-container');
    const messageEl = document.createElement('div');
    messageEl.className = `message message-${type} show`;
    messageEl.textContent = message;
    container.appendChild(messageEl);
    
    setTimeout(() => {
        messageEl.classList.remove('show');
        setTimeout(() => messageEl.remove(), 300);
    }, 3000);
}

// Close modals on outside click
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        if (!isAdminLoggedIn && e.target.id === 'adminModal') return;
        e.target.classList.remove('active');
    }
});
