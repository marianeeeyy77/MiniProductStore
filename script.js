// ======================================
// Name: Marian Rose Caballero
// Section: BSIT 3C
// Activity: Mini Product Store
// ======================================


// ==========================
// Product Data (Array of Objects)
// ==========================
const products = [
    {
        name: "Laptop",
        price: 90000,
        image: "laptop.jpg",
        description: "Powerful for work and gaming.",
        rating: "★★★★★"
    },
    {
        name: "Headphones",
        price: 1200,
        image: "headphones.jpg",
        description: "Crystal clear sound quality.",
        rating: "★★★★★"
    },
    {
        name: "Keyboard",
        price: 800,
        image: "keyboard.jpg",
        description: "Comfortable typing experience.",
        rating: "★★★★☆"
    },
    {
        name: "Mouse",
        price: 500,
        image: "mouse.jpg",
        description: "Smooth and accurate control.",
        rating: "★★★★☆"
    }
];

// ==========================
// DOM Elements
// ==========================
const productList = document.getElementById("product-list");
const cartMessage = document.getElementById("cart-message");

// ==========================
// Shopping Cart
// ==========================
let cart = [];

// ==========================
// Function #1
// Create One Product Card
// ==========================
function createCard(product, index) {

    return `
        <div class="card">

            <div class="badge">NEW</div>

            <img src="${product.image}" class="product-img" alt="${product.name}">

            <h3>${product.name}</h3>

            <p class="desc">${product.description}</p>

            <p class="rating">${product.rating}</p>

            <p class="price">
                ₱${product.price.toLocaleString()}
            </p>

            <div class="buttons">

                <button class="add-btn" data-index="${index}">
                     Add to Cart
                </button>

            </div>

        </div>
    `;

}

// ==========================
// Function #2
// Render Products
// ==========================
function renderProducts() {

    let html = "";

    // FOR LOOP
    for (let i = 0; i < products.length; i++) {

        html += createCard(products[i], i);

    }

    productList.innerHTML = html;

    addButtonEvents();

}

// ==========================
// Function #3
// Button Events
// ==========================
function addButtonEvents() {

    const addButtons = document.querySelectorAll(".add-btn");

    addButtons.forEach((button) => {

        button.addEventListener("click", function () {

            const index = this.dataset.index;

            addToCart(products[index]);

        });

    });

}

// ==========================
// Function #4
// Add Product to Cart
// ==========================
function addToCart(product) {

    cart.push(product);

    renderCart();

}

// ==========================
// Function #5
// Render Cart
// ==========================
function renderCart() {

    let total = 0;
    let items = "";

    // FOR LOOP
    for (let i = 0; i < cart.length; i++) {

        items += `
            <div class="cart-item">

                <strong>${cart[i].name}</strong>

                <span>₱${cart[i].price.toLocaleString()}</span>

            </div>
        `;

    }

    // forEach()
    cart.forEach(function(product){

        total += product.price;

    });

    // IF Statement
    if(cart.length === 0){

        cartMessage.innerHTML = `
            <p> Your shopping bag is empty.</p>
            <hr>
            <h3>Total: ₱0</h3>
        `;

    }else{

        cartMessage.innerHTML = `
            ${items}

            <hr>

            <h3>Total: ₱${total.toLocaleString()}</h3>
        `;

    }

}

// ==========================
// Start Program
// ==========================
renderProducts();
renderCart();