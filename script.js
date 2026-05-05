// Data dummy
const restaurantsData = [
    {
        id: 1,
        name: "Warung Makan Bu Tini",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
        description: "Nasi goreng spesial, ayam goreng, ikan bakar",
        menus: ["Nasi Goreng", "Ayam Goreng", "Ikan Bakar"],
        category: "nasi"
    },
    {
        id: 2,
        name: "Ayam Penyet Sedap",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400",
        description: "Ayam penyet, sambal bawang, lalapan segar",
        menus: ["Ayam Penyet", "Sambal Terasi", "Tahu Tempe"],
        category: "ayam"
    },
    {
        id: 3,
        name: "Mie Aceh Maknyus",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1603048297194-8f7e1cf5b8f2?w=400",
        description: "Mie Aceh original, kuah kental, rempah terasa",
        menus: ["Mie Aceh", "Mie Kuah", "Soto Mie"],
        category: "mie"
    },
    {
        id: 4,
        name: "Kopi Kenangan",
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400",
        description: "Kopi susu gula aren, es teh tarik, jus buah",
        menus: ["Kopi Susu", "Es Teh", "Jus Jeruk"],
        category: "minuman"
    },
    {
        id: 5,
        name: "Nasi Padang Sederhana",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1579586140626-0a78b4c494ad?w=400",
        description: "Rendang, ayam pop, sambal ijo, daun singkong",
        menus: ["Rendang", "Ayam Pop", "Sambal Ijo"],
        category: "nasi"
    }
];

let cart = [];
let currentUser = null;
let currentFilter = 'all';

// DOM Elements
const cartCount = document.querySelector('.cart-count');
const restaurantsContainer = document.getElementById('restaurants');

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    renderRestaurants();
    updateCartCount();
    checkLoginStatus();
});

// Navigation
function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    event.target.classList.add('active');
}

// Search
function searchFood() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const filtered = restaurantsData.filter(restaurant => 
        restaurant.name.toLowerCase().includes(query) ||
        restaurant.description.toLowerCase().includes(query)
    );
    renderRestaurants(filtered);
}

// Filter by category
function filterByCategory(category) {
    currentFilter = category;
    const filtered = category === 'all' 
        ? restaurantsData 
        : restaurantsData.filter(r => r.category === category);
    renderRestaurants(filtered);
}

// Render restaurants
function renderRestaurants(restaurants = restaurantsData) {
    restaurantsContainer.innerHTML = restaurants.map(restaurant => `
        <div class="restaurant-card" onclick="viewRestaurant(${restaurant.id})">
            <div class="restaurant-image">
                <img src="${restaurant.image}" alt="${restaurant.name}">
            </div>
            <div class="restaurant-info">
                <h3 class="restaurant-name">${restaurant.name}</h3>
                <div class="restaurant-rating">
                    <i class="fas fa-star"></i> ${restaurant.rating}
                </div>
                <p class="restaurant-desc">${restaurant.restaurant}</p>
                <div class="menu-list">
                    ${restaurant.menus.slice(0,3).map(menu => 
                        `<span class="menu-item">${menu}</span>`
                    ).join('')}
                </div>
            </div>
        </div>
    `).join('');
}

// View restaurant detail (simplified)
function viewRestaurant(id) {
    const restaurant = restaurantsData.find(r => r.id === id);
    alert(`Detail Restoran: ${restaurant.name}\nRating: ${restaurant.rating}\nMenu: ${restaurant.menus.join(', ')}`);
    // Di production, ini akan membuka halaman detail restoran
}

// Cart functions
function addToCart(restaurantId, itemName) {
    const restaurant = restaurantsData.find(r => r.id === restaurantId);
    const cartItem = {
        id: Date.now(),
        restaurant: restaurant.name,
        item: itemName,
        price: Math.floor(Math.random() * 20000) + 15000,
        quantity: 1
    };
    
    cart.push(cartItem);
    updateCartCount();
    updateCartModal();
    showNotification('Ditambahkan ke keranjang!');
}

function updateCartCount() {
    cartCount.textContent = cart.length;
}

function showCart() {
    document.getElementById('cartModal').style.display = 'block';
    updateCartModal();
}

function closeCart() {
    document.getElementById('cartModal').style.display = 'none';
}

function updateCartModal() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #666;">Keranjang kosong</p>';
        cartTotal.textContent = '0';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="https://via.placeholder.com/60" alt="${item.item}">
            <div class="cart-item-info">
                <h4>${item.item}</h4>
                <p>${item.restaurant}</p>
                <p>Rp ${item.price.toLocaleString()}</p>
                <div style="margin-top: 0.5rem;">
                    <button onclick="updateQuantity(${item.id}, -1)" style="background: #ff4757; color: white; border: none; padding: 0.3rem 0.8rem; border-radius: 5px; margin-right: 0.5rem;">-</button>
                    <span style="margin: 0 1rem;">${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, 1)" style="background: #2ed573; color: white; border: none; padding: 0.3rem 0.8rem; border-radius: 5px;">+</button>
                    <button onclick="removeFromCart(${item.id})" style="background: #ff6b6b; color: white; border: none; padding: 0.3rem 0.8rem; border-radius: 5px; margin-left: 1rem;">Hapus</button>
                </div>
            </div>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toLocaleString();
}

function updateQuantity(itemId, change) {
    const item = cart.find(c => c.id === itemId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(itemId);
        } else {
            updateCartModal();
        }
    }
}

function removeFromCart(itemId) {
    cart = cart.filter(c => c.id !== itemId);
    updateCartCount();
    updateCartModal();
}

function checkout() {
    if (cart.length === 0) {
        alert('Keranjang kosong!');
        return;
    }
    if (!currentUser) {
        alert('Silakan login terlebih dahulu!');
        showLoginModal();
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`Pesanan berhasil! Total: Rp ${total.toLocaleString()}\nTerima kasih ${currentUser.name}`);
    cart = [];
    updateCartCount();
    closeCart();
    showOrders();
}

// Auth functions
function showLoginModal() {
    document.getElementById('loginModal').style.display = 'block';
}

function closeLoginModal() {
    document.getElementById('loginModal').style.display = 'none';
}

function showBusinessModal() {
    closeLoginModal();
    document.getElementById('businessModal').style.display = 'block';
}

function closeBusinessModal() {
    document.getElementById('businessModal').style.display = 'none';
}

function switchAuth(type) {
    const loginFields = document.getElementById('loginFields');
    const registerFields = document.getElementById('registerFields');
    const tabBtns = document.querySelectorAll('.tab-btn');
    
    tabBtns.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    if (type === 'login') {
        loginFields.style.display = 'block';
        registerFields.style.display = 'none';
        document.getElementById('authForm').onsubmit = handleLogin;
    } else {
        loginFields.style.display = 'none';
        registerFields.style.display = 'block';
        document.getElementById('authForm').onsubmit = handleRegister;
    }
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Dummy login logic
    const user = {
        email: 'user@example.com',
        password: '123456',
        name: 'John Doe',
        phone: '08123456789'
    };
    
    if (email === user.email && password === user.password) {
        currentUser = user;
        closeLoginModal();
        updateProfile();
        showNotification('Login berhasil!');
    } else {
        alert('Email atau password salah!');
    }
}

function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const phone = document.getElementById('regPhone').value;
    
    currentUser = { name, email, phone, password };
    localStorage.setItem('rantangku_user', JSON.stringify(currentUser));
    closeLoginModal();
    updateProfile();
    showNotification('Registrasi berhasil! Silakan login.');
}

function handleBusinessRegister(e) {
    e.preventDefault();
    const name = document.getElementById('businessName').value;
    const email = document.getElementById('businessEmail').value;
    const password = document.getElementById('businessPassword').value;
    const address = document.getElementById('businessAddress').value;
    
    alert(`Restoran "${name}" berhasil didaftarkan!\nAdmin akan menghubungi Anda dalam 24 jam.`);
    closeBusinessModal();
}

function checkLoginStatus() {
    const savedUser = localStorage.getItem('rantangku_user');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateProfile();
    }
}

function updateProfile() {
    if (currentUser) {
        document.getElementById('userName').textContent = currentUser.name;
        document.getElementById('userEmail').textContent = currentUser.email;
        document.querySelector('.btn-login').textContent = 'Logout';
        document.querySelector('.btn-login').onclick = logout;
    }
}

function logout() {
    currentUser = null;
    localStorage.removeItem('rantangku_user');
    document.getElementById('userName').textContent = 'Guest';
    document.getElementById('userEmail').textContent = 'Silakan login untuk melihat profil';
    document.querySelector('.btn-login').textContent = 'Login';
    document.querySelector('.btn-login').onclick = showLoginModal;
    showNotification('Logout berhasil!');
}

// Orders
function showOrders() {
    const ordersList = document.getElementById('ordersList');
    if (cart.length > 0) {
        ordersList.innerHTML = `
            <div class="order-card">
                <h4>Pesanan Terakhir</h4>
                <p>Total: Rp ${cart.reduce((sum, item) => sum + item.price, 0).toLocaleString()}</p>
                <p>Status: Menunggu Konfirmasi</p>
            </div>
        `;
    }
}

// Utilities
function showNotification(message) {
    // Simple notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #2ed573;
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Event Listeners
document.getElementById('authForm').addEventListener('submit', handleLogin);
document.getElementById('businessForm').addEventListener('submit', handleBusinessRegister);

window.onclick = function(event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
}

function toggleMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
}