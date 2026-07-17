document.addEventListener('DOMContentLoaded', () => {
    // --- Data ---
    const tnDistricts = [
        "Ariyalur", "Chengalpattu", "Chennai", "Coimbatore", "Cuddalore", "Dharmapuri", 
        "Dindigul", "Erode", "Kallakurichi", "Kanchipuram", "Kanyakumari", "Karur", 
        "Krishnagiri", "Madurai", "Mayiladuthurai", "Nagapattinam", "Namakkal", 
        "Nilgiris", "Perambalur", "Pudukkottai", "Ramanathapuram", "Ranipet", 
        "Salem", "Sivaganga", "Tenkasi", "Thanjavur", "Theni", "Thoothukudi", 
        "Tiruchirappalli", "Tirunelveli", "Tirupathur", "Tiruppur", "Tiruvallur", 
        "Tiruvannamalai", "Tiruvarur", "Vellore", "Viluppuram", "Virudhunagar"
    ];

    const menuItems = [
        { id: 1, name: "Chicken Biryani", price: 250, img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" },
        { id: 2, name: "Mutton Chukka", price: 320, img: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" },
        { id: 3, name: "Paneer Butter Masala", price: 210, img: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" },
        { id: 4, name: "Tandoori Roti", price: 40, img: "https://images.unsplash.com/photo-1626200419199-391ae4be7a41?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" },
        { id: 5, name: "Fish Fry", price: 280, img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" },
        { id: 6, name: "Gulab Jamun", price: 90, img: "https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" }
    ];

    // --- State ---
    let cart = {};
    let selectedDistrict = null;

    // --- Elements ---
    const screens = {
        splash: document.getElementById('splash-screen'),
        login: document.getElementById('login-screen'),
        location: document.getElementById('location-screen'),
        menu: document.getElementById('menu-screen'),
        payment: document.getElementById('payment-screen')
    };

    function navigateTo(screenName) {
        Object.values(screens).forEach(screen => screen.classList.remove('active'));
        screens[screenName].classList.add('active');
        window.scrollTo(0, 0);
    }

    // --- 1. Splash Screen Logic ---
    setTimeout(() => {
        navigateTo('login');
    }, 2500);

    // --- 2. Login Logic ---
    const loginForm = document.getElementById('login-form');
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = document.getElementById('login-input').value;
        if(input.length > 3) {
            navigateTo('location');
            renderDistricts(tnDistricts);
        }
    });

    // --- 3. Location Logic ---
    const districtList = document.getElementById('district-list');
    const locationSearch = document.getElementById('location-search');
    const locationNextBtn = document.getElementById('location-next-btn');

    function renderDistricts(districts) {
        districtList.innerHTML = '';
        districts.forEach(dist => {
            const li = document.createElement('li');
            li.className = 'district-item';
            li.textContent = dist;
            if(selectedDistrict === dist) {
                li.classList.add('selected');
            }
            li.addEventListener('click', () => {
                // Clear previous selection
                document.querySelectorAll('.district-item').forEach(el => el.classList.remove('selected'));
                li.classList.add('selected');
                selectedDistrict = dist;
                
                // Enable next button
                locationNextBtn.classList.remove('disabled');
            });
            districtList.appendChild(li);
        });
    }

    locationSearch.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = tnDistricts.filter(d => d.toLowerCase().includes(query));
        renderDistricts(filtered);
    });

    locationNextBtn.addEventListener('click', () => {
        if(selectedDistrict) {
            navigateTo('menu');
            renderMenu();
        }
    });

    // --- 4. Menu Logic ---
    const menuList = document.getElementById('menu-list');
    const cartTotalEl = document.getElementById('cart-total');
    const menuNextBtn = document.getElementById('menu-next-btn');

    function renderMenu() {
        menuList.innerHTML = '';
        menuItems.forEach(item => {
            const qty = cart[item.id] || 0;
            
            const div = document.createElement('div');
            div.className = 'menu-item';
            div.innerHTML = `
                <img src="${item.img}" alt="${item.name}" class="menu-img">
                <div class="menu-details">
                    <h3>${item.name}</h3>
                    <div class="price">₹${item.price}</div>
                </div>
                <div class="action-area">
                    ${qty === 0 ? 
                        `<button class="add-btn" data-id="${item.id}">ADD</button>` :
                        `<div class="qty-control active">
                            <div class="qty-btn minus" data-id="${item.id}">-</div>
                            <span class="qty-value">${qty}</span>
                            <div class="qty-btn plus" data-id="${item.id}">+</div>
                        </div>`
                    }
                </div>
            `;
            menuList.appendChild(div);
        });
        
        attachMenuEvents();
        updateTotal();
    }

    function attachMenuEvents() {
        document.querySelectorAll('.add-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.dataset.id);
                cart[id] = 1;
                renderMenu();
            });
        });

        document.querySelectorAll('.qty-btn.plus').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.dataset.id);
                cart[id] = (cart[id] || 0) + 1;
                renderMenu();
            });
        });

        document.querySelectorAll('.qty-btn.minus').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.dataset.id);
                if(cart[id] > 1) {
                    cart[id]--;
                } else {
                    delete cart[id];
                }
                renderMenu();
            });
        });
    }

    function updateTotal() {
        let total = 0;
        menuItems.forEach(item => {
            if(cart[item.id]) {
                total += item.price * cart[item.id];
            }
        });
        cartTotalEl.textContent = `₹${total}`;
        
        if(total > 0) {
            menuNextBtn.style.opacity = '1';
            menuNextBtn.style.pointerEvents = 'auto';
        } else {
            menuNextBtn.style.opacity = '0.5';
            menuNextBtn.style.pointerEvents = 'none';
        }
    }
    
    // Initialize next button state
    menuNextBtn.style.opacity = '0.5';
    menuNextBtn.style.pointerEvents = 'none';

    menuNextBtn.addEventListener('click', () => {
        let total = parseInt(cartTotalEl.textContent.replace('₹', ''));
        if(total > 0) {
            document.getElementById('payment-total').textContent = `₹${total}`;
            navigateTo('payment');
        }
    });

    // --- 5. Payment Logic ---
    document.getElementById('payment-back-btn').addEventListener('click', () => {
        navigateTo('menu');
    });

    const placeOrderBtn = document.getElementById('place-order-btn');
    const successModal = document.getElementById('success-modal');
    const homeBtn = document.getElementById('home-btn');

    placeOrderBtn.addEventListener('click', () => {
        successModal.classList.add('active');
    });

    homeBtn.addEventListener('click', () => {
        successModal.classList.remove('active');
        // Reset state
        cart = {};
        selectedDistrict = null;
        document.getElementById('login-input').value = '';
        navigateTo('login');
    });
});
