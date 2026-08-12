// ============================================================
// RB SMARTORDER
// REAL BOMBAY FASTFOOD
// FRONTEND JAVASCRIPT
// ============================================================

const API_BASE_URL = window.location.origin;

let menuItems = [];
let cart = [];


// ============================================================
// PAGE INITIALIZATION
// ============================================================

document.addEventListener("DOMContentLoaded", function () {

    console.log("🍽️ RB SmartOrder starting...");

    setupMenuButton();
    setupSearch();
    setupCart();

    const currentPage = window.location.pathname;

    if (
        currentPage === "/menu" ||
        currentPage === "/menu/" ||
        currentPage === "/menu.html" ||
        currentPage.includes("menu")
    ) {
        loadMenu();
    }

    console.log("✅ Frontend initialized");
});


// ============================================================
// WELCOME PAGE → MENU
// ============================================================

function setupMenuButton() {

    const menuButton = document.getElementById("openMenu");

    if (!menuButton) {
        return;
    }

    menuButton.addEventListener("click", function () {
        window.location.href = "/menu";
    });
}


// ============================================================
// LOAD MENU
// ============================================================

async function loadMenu() {

    const menuContainer =
        document.getElementById("menuContainer");

    if (!menuContainer) {
        console.error("❌ menuContainer not found");
        return;
    }

    showLoading();

    console.log("📡 Loading menu from API...");
    console.log("🌐 API:", API_BASE_URL + "/api/menu/");

    try {

        const response = await fetch(
            API_BASE_URL + "/api/menu/",
            {
                method: "GET",
                headers: {
                    "Accept": "application/json"
                },
                cache: "no-store"
            }
        );

        console.log(
            "📡 API status:",
            response.status
        );

        if (!response.ok) {

            throw new Error(
                "Menu API returned HTTP " +
                response.status
            );
        }

        const data = await response.json();

        console.log(
            "📦 API response:",
            data
        );

        if (
            !data ||
            data.success !== true ||
            !Array.isArray(data.items)
        ) {

            throw new Error(
                "Invalid menu API response"
            );
        }

        menuItems = data.items;

        console.log(
            "✅ Menu loaded:",
            menuItems.length,
            "items"
        );

        // Create categories
        createCategoryButtons();

        // IMPORTANT:
        // Loading ko actual menu se replace karo
        displayMenu(menuItems);

        console.log("✅ Menu displayed successfully");

    } catch (error) {

        console.error(
            "❌ Menu loading error:",
            error
        );

        showError(
            "Menu load nahi ho raha. Please server check karo."
        );
    }
}


// ============================================================
// SHOW LOADING
// ============================================================

function showLoading() {

    const menuContainer =
        document.getElementById("menuContainer");

    if (!menuContainer) {
        return;
    }

    menuContainer.innerHTML = `
        <div class="loading">
            <div class="loading-spinner"></div>
            <p>🍽️ Menu loading...</p>
        </div>
    `;
}


// ============================================================
// SHOW ERROR
// ============================================================

function showError(message) {

    const menuContainer =
        document.getElementById("menuContainer");

    if (!menuContainer) {
        return;
    }

    menuContainer.innerHTML = `
        <div class="error-message">

            <h3>⚠️ Something went wrong</h3>

            <p>${message}</p>

            <button
                type="button"
                onclick="loadMenu()"
            >
                Retry
            </button>

        </div>
    `;
}


// ============================================================
// CATEGORY BUTTONS
// ============================================================

function createCategoryButtons() {

    const categoryContainer =
        document.getElementById("categoryButtons");

    if (!categoryContainer) {
        console.error(
            "❌ categoryButtons not found"
        );
        return;
    }

    const categories = [
        ...new Set(
            menuItems.map(function (item) {
                return item.category;
            })
        )
    ];

    categoryContainer.innerHTML = "";


    // ========================================================
    // ALL BUTTON
    // ========================================================

    const allButton =
        document.createElement("button");

    allButton.type = "button";

    allButton.className =
        "category-button active";

    allButton.textContent =
        "🍽️ All";

    allButton.addEventListener(
        "click",
        function () {

            setActiveCategory(allButton);

            displayMenu(menuItems);
        }
    );

    categoryContainer.appendChild(allButton);


    // ========================================================
    // CATEGORY BUTTONS
    // ========================================================

    categories.forEach(function (category) {

        const button =
            document.createElement("button");

        button.type = "button";

        button.className =
            "category-button";

        button.textContent =
            getCategoryIcon(category) +
            " " +
            category;

        button.addEventListener(
            "click",
            function () {

                setActiveCategory(button);

                filterCategory(category);
            }
        );

        categoryContainer.appendChild(button);
    });
}


// ============================================================
// CATEGORY ICON
// ============================================================

function getCategoryIcon(category) {

    const icons = {

        "Bhaji Pav": "🥘",

        "Dosa": "🥞",

        "Chinese": "🍜",

        "Paratha": "🫓",

        "Others": "🥤"
    };

    return icons[category] || "🍽️";
}


// ============================================================
// ACTIVE CATEGORY
// ============================================================

function setActiveCategory(activeButton) {

    const buttons =
        document.querySelectorAll(
            ".category-button"
        );

    buttons.forEach(function (button) {

        button.classList.remove("active");
    });

    activeButton.classList.add("active");
}


// ============================================================
// FILTER CATEGORY
// ============================================================

function filterCategory(category) {

    const filteredItems =
        menuItems.filter(function (item) {

            return item.category === category;
        });

    displayMenu(filteredItems);
}


// ============================================================
// DISPLAY MENU
// ============================================================

function displayMenu(items) {

    const menuContainer =
        document.getElementById("menuContainer");

    if (!menuContainer) {

        console.error(
            "❌ menuContainer not found"
        );

        return;
    }


    // ========================================================
    // NO ITEMS
    // ========================================================

    if (!Array.isArray(items) || items.length === 0) {

        menuContainer.innerHTML = `
            <div class="no-items">

                <h3>🍽️ No items found</h3>

                <p>
                    Try another category or search.
                </p>

            </div>
        `;

        return;
    }


    // ========================================================
    // CLEAR LOADING
    // ========================================================

    menuContainer.innerHTML = "";


    // ========================================================
    // GROUP BY CATEGORY
    // ========================================================

    const grouped = {};

    items.forEach(function (item) {

        if (!grouped[item.category]) {

            grouped[item.category] = [];
        }

        grouped[item.category].push(item);
    });


    // ========================================================
    // CREATE CATEGORY SECTIONS
    // ========================================================

    Object.keys(grouped).forEach(
        function (category) {

            const categorySection =
                document.createElement("section");

            categorySection.className =
                "menu-category";


            // CATEGORY TITLE

            const title =
                document.createElement("div");

            title.className =
                "category-title";


            const icon =
                document.createElement("span");

            icon.textContent =
                getCategoryIcon(category);


            const heading =
                document.createElement("h2");

            heading.textContent =
                category;


            title.appendChild(icon);
            title.appendChild(heading);


            // MENU GRID

            const grid =
                document.createElement("div");

            grid.className =
                "menu-grid";


            grouped[category].forEach(
                function (item) {

                    const card =
                        createMenuCard(item);

                    grid.appendChild(card);
                }
            );


            categorySection.appendChild(title);

            categorySection.appendChild(grid);

            menuContainer.appendChild(
                categorySection
            );
        }
    );
}


// ============================================================
// CREATE MENU CARD
// ============================================================

function createMenuCard(item) {

    const card =
        document.createElement("div");

    card.className =
        "menu-card";


    // ========================================================
    // BUTTER
    // ========================================================

    const hasButter =
        item.butter_available === true &&
        item.butter_price !== undefined &&
        item.butter_price !== null;


    let priceHTML = "";


    // ========================================================
    // REGULAR PRICE
    // ========================================================

    if (item.butter_only !== true) {

        priceHTML += `
            <label class="price-option regular-price">

                <input
                    type="radio"
                    name="price_${item.id}"
                    value="${item.price}"
                    checked
                >

                <span>
                    Regular ₹${item.price}
                </span>

            </label>
        `;
    }


    // ========================================================
    // BUTTER PRICE
    // ========================================================

    if (hasButter) {

        priceHTML += `
            <label class="price-option butter-price">

                <input
                    type="radio"
                    name="price_${item.id}"
                    value="${item.butter_price}"
                >

                <span>
                    🧈 Butter ₹${item.butter_price}
                </span>

            </label>
        `;
    }


    // ========================================================
    // BUTTER ONLY
    // ========================================================

    if (item.butter_only === true) {

        priceHTML = `
            <div class="price-option butter-price">

                <span>
                    🧈 Butter Special ₹${item.price}
                </span>

            </div>
        `;
    }


    // ========================================================
    // AVAILABILITY
    // ========================================================

    let availabilityHTML = "";


    if (item.available === true) {

        availabilityHTML = `
            <span class="available">
                ✓ Available
            </span>
        `;

    } else {

        availabilityHTML = `
            <span class="unavailable">
                ✕ Not Available
            </span>
        `;
    }


    // ========================================================
    // ADD BUTTON
    // ========================================================

    let buttonHTML = "";


    if (item.available === true) {

        buttonHTML = `
            <button
                type="button"
                class="add-button"
                onclick="addSelectedItemToCart(${item.id})"
            >
                + Add
            </button>
        `;

    } else {

        buttonHTML = `
            <button
                type="button"
                class="add-button disabled"
                disabled
            >
                Unavailable
            </button>
        `;
    }


    // ========================================================
    // CARD HTML
    // ========================================================

    card.innerHTML = `

        <div class="menu-card-content">

            <div class="item-number">
                #${item.id}
            </div>

            <h3 class="item-name">
                ${escapeHTML(item.name)}
            </h3>

            <div class="price-container">
                ${priceHTML}
            </div>

            ${availabilityHTML}

        </div>

        <div class="menu-card-action">
            ${buttonHTML}
        </div>

    `;


    return card;
}


// ============================================================
// HTML ESCAPE
// ============================================================

function escapeHTML(value) {

    const div =
        document.createElement("div");

    div.textContent =
        value;

    return div.innerHTML;
}


// ============================================================
// ADD SELECTED ITEM TO CART
// ============================================================

function addSelectedItemToCart(itemId) {

    const item =
        menuItems.find(function (menuItem) {

            return menuItem.id === itemId;
        });


    if (!item) {

        console.error(
            "❌ Item not found:",
            itemId
        );

        return;
    }


    // ========================================================
    // SELECTED PRICE
    // ========================================================

    const selectedOption =
        document.querySelector(
            `input[name="price_${itemId}"]:checked`
        );


    let selectedPrice =
        Number(item.price);


    let selectedType =
        "Regular";


    // ========================================================
    // BUTTER SELECTED
    // ========================================================

    if (
        selectedOption &&
        item.butter_available === true &&
        Number(selectedOption.value) ===
            Number(item.butter_price)
    ) {

        selectedPrice =
            Number(item.butter_price);

        selectedType =
            "Butter";
    }


    // ========================================================
    // BUTTER ONLY
    // ========================================================

    if (item.butter_only === true) {

        selectedPrice =
            Number(item.price);

        selectedType =
            "Butter Special";
    }


    // ========================================================
    // EXISTING CART ITEM
    // ========================================================

    const existingItem =
        cart.find(function (cartItem) {

            return (
                cartItem.item_id === itemId &&
                cartItem.type === selectedType
            );
        });


    if (existingItem) {

        existingItem.quantity += 1;

    } else {

        cart.push({

            item_id: item.id,

            name: item.name,

            type: selectedType,

            price: selectedPrice,

            quantity: 1,

            subtotal: selectedPrice
        });
    }


    updateCart();


    showToast(
        item.name +
        " (" +
        selectedType +
        ") added to cart 🛒"
    );
}


// ============================================================
// ADD TO CART
// ============================================================

function addToCart(itemId) {

    const item =
        menuItems.find(function (menuItem) {

            return menuItem.id === itemId;
        });


    if (!item) {
        return;
    }


    const existingItem =
        cart.find(function (cartItem) {

            return cartItem.item_id === itemId;
        });


    if (existingItem) {

        existingItem.quantity += 1;

    } else {

        cart.push({

            item_id: item.id,

            name: item.name,

            type: "Regular",

            price: Number(item.price),

            quantity: 1,

            subtotal: Number(item.price)
        });
    }


    updateCart();


    showToast(
        item.name +
        " added to cart 🛒"
    );
}


// ============================================================
// REMOVE FROM CART
// ============================================================

function removeFromCart(itemId, type) {

    const item =
        cart.find(function (cartItem) {

            if (type) {

                return (
                    cartItem.item_id === itemId &&
                    cartItem.type === type
                );
            }

            return cartItem.item_id === itemId;
        });


    if (!item) {
        return;
    }


    item.quantity -= 1;


    if (item.quantity <= 0) {

        cart =
            cart.filter(function (cartItem) {

                if (type) {

                    return !(
                        cartItem.item_id === itemId &&
                        cartItem.type === type
                    );
                }

                return cartItem.item_id !== itemId;
            });
    }


    updateCart();
}


// ============================================================
// UPDATE CART
// ============================================================

function updateCart() {

    cart.forEach(function (item) {

        item.subtotal =
            Number(item.price) *
            Number(item.quantity);
    });


    const cartCount =
        cart.reduce(
            function (total, item) {

                return (
                    total +
                    Number(item.quantity)
                );

            },
            0
        );


    const cartTotal =
        cart.reduce(
            function (total, item) {

                return (
                    total +
                    Number(item.subtotal)
                );

            },
            0
        );


    const countElement =
        document.getElementById("cartCount");


    if (countElement) {

        countElement.textContent =
            cartCount;
    }


    const totalElement =
        document.getElementById("cartTotal");


    if (totalElement) {

        totalElement.textContent =
            "₹" +
            cartTotal;
    }


    displayCart();
}


// ============================================================
// DISPLAY CART
// ============================================================

function displayCart() {

    const cartContainer =
        document.getElementById("cartItems");


    if (!cartContainer) {
        return;
    }


    if (!cart.length) {

        cartContainer.innerHTML = `
            <div class="empty-cart">

                <div class="empty-cart-icon">
                    🛒
                </div>

                <p>
                    Your cart is empty
                </p>

                <small>
                    Add delicious food from the menu
                </small>

            </div>
        `;

        return;
    }


    cartContainer.innerHTML = "";


    cart.forEach(function (item) {

        const cartItem =
            document.createElement("div");

        cartItem.className =
            "cart-item";


        cartItem.innerHTML = `

            <div class="cart-item-info">

                <h4>
                    ${escapeHTML(item.name)}
                </h4>

                <span>
                    ${item.type}
                    • ₹${item.price}
                </span>

            </div>


            <div class="quantity-control">

                <button
                    type="button"
                    onclick="removeFromCart(
                        ${item.item_id},
                        '${item.type}'
                    )"
                >
                    −
                </button>

                <span>
                    ${item.quantity}
                </span>

                <button
                    type="button"
                    onclick="addCartItemAgain(
                        ${item.item_id},
                        '${item.type}'
                    )"
                >
                    +
                </button>

            </div>

        `;


        cartContainer.appendChild(
            cartItem
        );
    });
}


// ============================================================
// ADD SAME CART ITEM AGAIN
// ============================================================

function addCartItemAgain(itemId, type) {

    const existingItem =
        cart.find(function (cartItem) {

            return (
                cartItem.item_id === itemId &&
                cartItem.type === type
            );
        });


    if (!existingItem) {
        return;
    }


    existingItem.quantity += 1;


    updateCart();
}


// ============================================================
// SEARCH
// ============================================================

function setupSearch() {

    const searchInput =
        document.getElementById("searchInput");


    if (!searchInput) {
        return;
    }


    searchInput.addEventListener(
        "input",
        function (event) {

            const searchText =
                event.target.value
                    .trim()
                    .toLowerCase();


            if (!searchText) {

                displayMenu(menuItems);

                return;
            }


            const results =
                menuItems.filter(
                    function (item) {

                        return (
                            item.name
                                .toLowerCase()
                                .includes(searchText)

                            ||

                            item.category
                                .toLowerCase()
                                .includes(searchText)
                        );
                    }
                );


            displayMenu(results);
        }
    );
}


// ============================================================
// CART SETUP
// ============================================================

function setupCart() {

    const cartButton =
        document.getElementById("cartButton");

    const cartPanel =
        document.getElementById("cartPanel");

    const closeCart =
        document.getElementById("closeCart");


    if (cartButton && cartPanel) {

        cartButton.addEventListener(
            "click",
            function () {

                cartPanel.classList.add(
                    "open"
                );

                displayCart();
            }
        );
    }


    if (closeCart && cartPanel) {

        closeCart.addEventListener(
            "click",
            function () {

                cartPanel.classList.remove(
                    "open"
                );
            }
        );
    }
}


// ============================================================
// PLACE ORDER
// ============================================================

async function placeOrder() {

    if (!cart.length) {

        showToast(
            "Cart is empty 🛒"
        );

        return;
    }


    const orderData = {

        items: cart.map(
            function (item) {

                return {

                    item_id: item.item_id,

                    quantity: item.quantity
                };
            }
        )
    };


    console.log(
        "📦 Sending order:",
        orderData
    );


    try {

        const response =
            await fetch(
                API_BASE_URL +
                "/api/orders/",
                {

                    method: "POST",

                    headers: {

                        "Content-Type":
                            "application/json",

                        "Accept":
                            "application/json"
                    },

                    body:
                        JSON.stringify(
                            orderData
                        )
                }
            );


        const data =
            await response.json();


        console.log(
            "📦 Order response:",
            data
        );


        if (!response.ok) {

            throw new Error(
                data.detail ||
                "Order failed"
            );
        }


        showToast(
            "Order placed successfully! Order #" +
            data.order_id
        );


        cart = [];


        updateCart();


    } catch (error) {

        console.error(
            "❌ Order error:",
            error
        );


        showToast(
            "Order place nahi hua. Please try again."
        );
    }
}


// ============================================================
// TOAST
// ============================================================

function showToast(message) {

    let toast =
        document.getElementById("toast");


    if (!toast) {

        toast =
            document.createElement("div");

        toast.id =
            "toast";

        toast.className =
            "toast";

        document.body.appendChild(
            toast
        );
    }


    toast.textContent =
        message;


    toast.classList.add("show");


    setTimeout(
        function () {

            toast.classList.remove(
                "show"
            );

        },
        2500
    );
}


// ============================================================
// GLOBAL FUNCTIONS
// ============================================================

window.loadMenu =
    loadMenu;

window.addToCart =
    addToCart;

window.addSelectedItemToCart =
    addSelectedItemToCart;

window.removeFromCart =
    removeFromCart;

window.addCartItemAgain =
    addCartItemAgain;

window.placeOrder =
    placeOrder;

window.displayMenu =
    displayMenu;


// ============================================================
// READY
// ============================================================

console.log(
    "🚀 RB SmartOrder Frontend Ready"
);

console.log(
    "🏪 Real Bombay Fastfood"
);