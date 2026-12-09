
// MARKETPLACE PRODUCTS

const marketProducts = [

    {
        id: 1,
        name: "2-Seater Sofa",
        price: 60,
        category: "furniture",
        image: "IMAGES/sofa.png",
        location: "FIVO Community",
        description: "Comfortable two-seater sofa in good condition."
    },

    {
        id: 2,
        name: "Mountain Bike",
        price: 85,
        category: "fitness",
        image: "IMAGES/bicycle.png",
        location: "Riverside Area",
        description: "A mountain bicycle suitable for outdoor activities."
    },

    {
        id: 3,
        name: "Book Collection",
        price: 10,
        category: "books",
        image: "IMAGES/books.png",
        location: "FIVO Community",
        description: "A collection of pre-loved books for your reading time."
    },

    {
        id: 4,
        name: "Yoga Mat & Dumbbells",
        price: 15,
        category: "fitness",
        image: "IMAGES/mat.png",
        location: "Riverside Area",
        description: "A fitness set suitable for home workouts and yoga."
    },

    {
        id: 5,
        name: "Indoor Plant",
        price: 8,
        category: "home",
        image: "IMAGES/vas2.png",
        location: "FIVO Community",
        description: "A beautiful indoor plant with a decorative pot."
    },

    {
        id: 6,
        name: "Coffee Machine",
        price: 25,
        category: "electronics",
        image: "IMAGES/machine.png",
        location: "Lakeside Area",
        description: "A compact coffee machine for everyday home use."
    },

    {
        id: 7,
        name: "Outdoor Jacket (M)",
        price: 20,
        category: "clothing",
        image: "IMAGES/jacket.png",
        location: "Riverside Area",
        description: "A comfortable medium-sized jacket for outdoor activities."
    },

    {
        id: 8,
        name: "Teddy Bear",
        price: 5,
        category: "toys",
        image: "IMAGES/teddy.png",
        location: "FIVO Community",
        description: "A soft teddy bear in lovely condition."
    }

];


// MARKETPLACE ELEMENTS

const productGrid = document.getElementById("product-grid");
const marketSearch = document.getElementById("market-search");
const marketSort = document.getElementById("market-sort");
const marketCategories = document.querySelectorAll(".market-category");
const marketResults = document.getElementById("market-results");
const marketEmpty = document.getElementById("market-empty");

const productDialog = document.getElementById("product-dialog");
const cartDialog = document.getElementById("cart-dialog");
const sellDialog = document.getElementById("sell-dialog");

const favouriteButton = document.getElementById("show-favourites");

let marketCategory = "all";
let favouritesOnly = false;


// LOCAL STORAGE

function readMarketStorage(key, fallback) {

    try {

        const value = JSON.parse(localStorage.getItem(key));

        return Array.isArray(value) ? value : fallback;

    } catch (error) {

        return fallback;

    }

}

function saveMarketStorage(key, value) {

    try {

        localStorage.setItem(key, JSON.stringify(value));

        return true;

    } catch (error) {

        return false;

    }

}

let marketFavourites = readMarketStorage("fivoFavourites", []);
let marketCart = readMarketStorage("fivoCart", []);
let userListings = readMarketStorage("fivoListings", []);


// CATEGORY NAMES

const marketCategoryNames = {

    home: "Home & Garden",
    electronics: "Electronics",
    furniture: "Furniture",
    books: "Books & Media",
    clothing: "Clothing",
    fitness: "Sports & Fitness",
    toys: "Toys & Games",
    other: "Other"

};


// SAFE TEXT DISPLAY

function marketEscape(value) {

    const element = document.createElement("div");

    element.textContent = String(value);

    return element.innerHTML.replace(/"/g, "&quot;")
                            .replace(/'/g, "&#39;");

}


// PRICE FORMAT

function marketPrice(price) {

    return "£" + Number(price).toFixed(2);

}


// ALL PRODUCTS

function getMarketProducts() {

    return [...userListings, ...marketProducts];

}


// PRODUCT IMAGE

function getMarketImage(product) {

    const image = String(product.image || "");

    const validImage =
        /^IMAGES\/[a-zA-Z0-9_.-]+\.(png|jpg|jpeg|webp)$/i.test(image) ||
        /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(image);

    if (validImage) {

        return `<img src="${marketEscape(image)}"
                     alt="${marketEscape(product.name)}"
                     loading="lazy">`;

    }

    return `<div class="market-placeholder">
                <i class="fa-solid fa-box" aria-hidden="true"></i>
            </div>`;

}


// DISPLAY PRODUCTS

function displayMarketProducts() {

    const search = marketSearch.value.toLowerCase().trim();

    let products = getMarketProducts().filter(function(product) {

        const matchesSearch = (
            product.name + " " +
            product.description + " " +
            product.location
        ).toLowerCase().includes(search);

        const matchesCategory =
            marketCategory === "all" ||
            product.category === marketCategory;

        const matchesFavourite =
            !favouritesOnly ||
            marketFavourites.includes(product.id);

        return matchesSearch &&
               matchesCategory &&
               matchesFavourite;

    });

    if (marketSort.value === "low") {

        products.sort((a, b) => a.price - b.price);

    } else if (marketSort.value === "high") {

        products.sort((a, b) => b.price - a.price);

    } else if (marketSort.value === "name") {

        products.sort((a, b) => a.name.localeCompare(b.name));

    }

    productGrid.innerHTML = "";

    products.forEach(function(product) {

        const saved = marketFavourites.includes(product.id);

        const card = document.createElement("article");

        card.className = "market-card";

        card.innerHTML = `

            <div class="market-card-image">

                ${getMarketImage(product)}

                <button class="market-favourite ${saved ? "saved" : ""}"
                        data-favourite="${product.id}"
                        aria-label="Favourite ${marketEscape(product.name)}"
                        aria-pressed="${saved}">

                    <i class="${saved ? "fa-solid" : "fa-regular"} fa-heart"></i>

                </button>

            </div>

            <div class="market-card-info">

                <span class="market-tag">
                    ${marketEscape(marketCategoryNames[product.category])}
                </span>

                <h3>${marketEscape(product.name)}</h3>

                <p class="market-price">
                    ${marketPrice(product.price)}
                </p>

                <p class="market-location">

                    <i class="fa-solid fa-location-dot"></i>

                    ${marketEscape(product.location)}

                </p>

                <button class="market-button"
                        data-product="${product.id}">

                    View Details

                </button>

            </div>

        `;

        productGrid.appendChild(card);

    });

    marketResults.textContent = "Showing " + products.length + " items";

    marketEmpty.hidden = products.length !== 0;

}


// SEARCH AND SORTING

marketSearch.addEventListener("input", displayMarketProducts);

marketSort.addEventListener("change", displayMarketProducts);


// CATEGORY FILTERING

marketCategories.forEach(function(button) {

    button.addEventListener("click", function() {

        marketCategories.forEach(function(category) {

            category.classList.remove("active");

            category.setAttribute("aria-pressed", "false");

        });

        button.classList.add("active");

        button.setAttribute("aria-pressed", "true");

        marketCategory = button.dataset.category;

        displayMarketProducts();

    });

});


// PRODUCT FAVOURITES

function toggleMarketFavourite(id) {

    if (marketFavourites.includes(id)) {

        marketFavourites = marketFavourites.filter(
            favourite => favourite !== id
        );

    } else {

        marketFavourites.push(id);

    }

    saveMarketStorage("fivoFavourites", marketFavourites);

    displayMarketProducts();

    const button = productGrid.querySelector(
        `[data-favourite="${id}"]`
    );

    if (button) {

        button.focus();

    }

}

favouriteButton.addEventListener("click", function() {

    favouritesOnly = !favouritesOnly;

    favouriteButton.setAttribute("aria-pressed", favouritesOnly);

    displayMarketProducts();

});


// PRODUCT CARD ACTIONS

productGrid.addEventListener("click", function(event) {

    const favourite = event.target.closest("[data-favourite]");

    const product = event.target.closest("[data-product]");

    if (favourite) {

        toggleMarketFavourite(Number(favourite.dataset.favourite));

    }

    if (product) {

        openMarketProduct(Number(product.dataset.product));

    }

});


// PRODUCT DETAILS

function openMarketProduct(id) {

    const product = getMarketProducts().find(item => item.id === id);

    if (!product) return;

    document.getElementById("product-details").innerHTML = `

        ${getMarketImage(product)}

        <h2>${marketEscape(product.name)}</h2>

        <p class="market-price">${marketPrice(product.price)}</p>

        <p>${marketEscape(product.description)}</p>

        <p>

            <i class="fa-solid fa-location-dot"></i>

            ${marketEscape(product.location)}

        </p>

        <button class="market-button" id="add-market-cart">

            <i class="fa-solid fa-cart-shopping"></i> Add to Cart

        </button>

        <p id="product-message" role="status"></p>

    `;

    productDialog.showModal();

    document.getElementById("add-market-cart")
        .addEventListener("click", function() {

            addMarketCart(id);

        });

}


// ADD TO CART

function addMarketCart(id) {

    const message = document.getElementById("product-message");

    if (marketCart.includes(id)) {

        message.textContent = "This item is already in your cart.";

        return;

    }

    marketCart.push(id);

    saveMarketStorage("fivoCart", marketCart);

    updateMarketCart();

    message.textContent = "Item successfully added to your cart.";

}


// DISPLAY SHOPPING CART

function updateMarketCart() {

    const cartItems = document.getElementById("cart-items");

    const products = getMarketProducts();

    const selectedProducts = products.filter(
        product => marketCart.includes(product.id)
    );

    cartItems.innerHTML = "";

    let total = 0;

    selectedProducts.forEach(function(product) {

        total += Number(product.price);

        const item = document.createElement("div");

        item.className = "market-cart-item";

        item.innerHTML = `

            ${getMarketImage(product)}

            <div class="market-cart-info">

                <strong>${marketEscape(product.name)}</strong>

                <p>${marketPrice(product.price)}</p>

            </div>

            <button class="market-remove"
                    data-remove="${product.id}"
                    aria-label="Remove ${marketEscape(product.name)}">

                Remove

            </button>

        `;

        cartItems.appendChild(item);

    });

    if (selectedProducts.length === 0) {

        cartItems.textContent = "Your shopping cart is empty.";

    }

    document.getElementById("cart-count").textContent =
        selectedProducts.length;

    document.getElementById("cart-total").textContent =
        marketPrice(total);

    document.getElementById("checkout-button").disabled =
        selectedProducts.length === 0;

}


// REMOVE FROM CART

document.getElementById("cart-items")
    .addEventListener("click", function(event) {

        const button = event.target.closest("[data-remove]");

        if (!button) return;

        const id = Number(button.dataset.remove);

        marketCart = marketCart.filter(item => item !== id);

        saveMarketStorage("fivoCart", marketCart);

        updateMarketCart();

    });


// OPEN SHOPPING CART

document.getElementById("open-cart")
    .addEventListener("click", function() {

        document.getElementById("checkout-message").textContent = "";

        updateMarketCart();

        cartDialog.showModal();

    });


// DEMONSTRATION CHECKOUT

document.getElementById("checkout-button")
    .addEventListener("click", function() {

        if (marketCart.length === 0) return;

        marketCart = [];

        saveMarketStorage("fivoCart", marketCart);

        updateMarketCart();

        document.getElementById("checkout-message").textContent =
            "Demo checkout completed successfully. No payment was taken.";

    });


// SELLING FORM

document.getElementById("list-item")
    .addEventListener("click", function() {

        sellDialog.showModal();

    });

document.getElementById("community-list-item")
    .addEventListener("click", function() {

        sellDialog.showModal();

    });


// PUBLISH NEW LISTING

function publishMarketListing(image) {

    const newProduct = {

        id: Date.now(),

        name: document.getElementById("sell-name").value.trim(),

        category: document.getElementById("sell-category").value,

        price: Number(document.getElementById("sell-price").value),

        location: document.getElementById("sell-location").value.trim(),

        description: document.getElementById("sell-description").value.trim(),

        image: image

    };

    const message = document.getElementById("sell-message");

    if (!newProduct.name || !newProduct.location ||
        !newProduct.description ||
        !Number.isFinite(newProduct.price) ||
        newProduct.price < 0) {

        message.textContent = "Please enter valid product details.";

        return;

    }

    userListings.unshift(newProduct);

    const saved = saveMarketStorage("fivoListings", userListings);

    document.getElementById("sell-form").reset();

    marketSearch.value = "";

    marketSort.value = "newest";

    favouritesOnly = false;

    favouriteButton.setAttribute("aria-pressed", "false");

    marketCategories[0].click();

    message.textContent = saved
        ? "Your demo listing has been published successfully."
        : "Listing added for this session. Browser storage is unavailable or full.";

    displayMarketProducts();

}


// PRODUCT IMAGE UPLOAD

document.getElementById("sell-form")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const imageFile = document.getElementById("sell-image").files[0];

        const message = document.getElementById("sell-message");

        if (!imageFile) {

            publishMarketListing("");

            return;

        }

        const allowedTypes = [
            "image/png",
            "image/jpeg",
            "image/webp"
        ];

        if (!allowedTypes.includes(imageFile.type)) {

            message.textContent = "Please select a PNG, JPEG or WebP image.";

            return;

        }

        if (imageFile.size > 1000000) {

            message.textContent = "Please select an image smaller than 1 MB.";

            return;

        }

        const reader = new FileReader();

        reader.onload = function() {

            publishMarketListing(reader.result);

        };

        reader.onerror = function() {

            message.textContent = "Unable to read the selected image.";

        };

        reader.readAsDataURL(imageFile);

    });


// CLOSE POPUPS

document.querySelectorAll("[data-close]")
    .forEach(function(button) {

        button.addEventListener("click", function() {

            document.getElementById(button.dataset.close).close();

        });

    });


// EXPLORE MARKETPLACE

document.getElementById("browse-items")
    .addEventListener("click", function() {

        document.getElementById("market-directory")
            .scrollIntoView({ behavior: "auto" });

    });


// INITIALISE MARKETPLACE

displayMarketProducts();

updateMarketCart();
