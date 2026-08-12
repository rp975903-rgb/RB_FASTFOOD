// ============================================================
// RB SMART MENU
// REAL BOMBAY FASTFOOD
// DIGITAL MENU FRONTEND
// ============================================================

const API_BASE_URL = window.location.origin;

let menuItems = [];


// ============================================================
// PAGE INITIALIZATION
// ============================================================

document.addEventListener("DOMContentLoaded", function () {

    console.log("🍽️ RB Smart Menu starting...");

    setupMenuButton();

    setupSearch();

    const currentPage = window.location.pathname;

    if (
        currentPage === "/menu" ||
        currentPage === "/menu/" ||
        currentPage === "/menu.html" ||
        currentPage.includes("menu")
    ) {

        loadMenu();

    }

    console.log("✅ Digital Menu initialized");

});


// ============================================================
// WELCOME PAGE → MENU
// ============================================================

function setupMenuButton() {

    const menuButton =
        document.getElementById("openMenu");

    if (!menuButton) {
        return;
    }

    menuButton.addEventListener(
        "click",
        function () {

            window.location.href = "/menu";

        }
    );

}


// ============================================================
// LOAD MENU
// ============================================================

async function loadMenu() {

    const menuContainer =
        document.getElementById("menuContainer");

    if (!menuContainer) {

        console.error(
            "❌ menuContainer not found"
        );

        return;
    }

    showLoading();

    console.log(
        "📡 Loading menu from API..."
    );

    console.log(
        "🌐 API:",
        API_BASE_URL + "/api/menu/"
    );


    try {

        const response =
            await fetch(
                API_BASE_URL + "/api/menu/",
                {
                    method: "GET",

                    headers: {
                        "Accept":
                            "application/json"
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


        const data =
            await response.json();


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


        createCategoryButtons();

        displayMenu(menuItems);


        console.log(
            "✅ Menu displayed successfully"
        );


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

            <div class="loading-spinner">
            </div>

            <p>
                🍽️ Menu loading...
            </p>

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

            <h3>
                ⚠️ Something went wrong
            </h3>

            <p>
                ${escapeHTML(message)}
            </p>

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
        document.getElementById(
            "categoryButtons"
        );


    if (!categoryContainer) {

        console.error(
            "❌ categoryButtons not found"
        );

        return;
    }


    const categories = [
        ...new Set(
            menuItems
                .map(function (item) {
                    return item.category;
                })
                .filter(Boolean)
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

            setActiveCategory(
                allButton
            );

            displayMenu(
                menuItems
            );

        }
    );


    categoryContainer.appendChild(
        allButton
    );


    // ========================================================
    // CATEGORY BUTTONS
    // ========================================================

    categories.forEach(
        function (category) {

            const button =
                document.createElement(
                    "button"
                );


            button.type = "button";

            button.className =
                "category-button";


            button.textContent =
                getCategoryIcon(
                    category
                ) +
                " " +
                category;


            button.addEventListener(
                "click",
                function () {

                    setActiveCategory(
                        button
                    );

                    filterCategory(
                        category
                    );

                }
            );


            categoryContainer.appendChild(
                button
            );

        }
    );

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


    return (
        icons[category] ||
        "🍽️"
    );

}


// ============================================================
// ACTIVE CATEGORY
// ============================================================

function setActiveCategory(
    activeButton
) {

    const buttons =
        document.querySelectorAll(
            ".category-button"
        );


    buttons.forEach(
        function (button) {

            button.classList.remove(
                "active"
            );

        }
    );


    activeButton.classList.add(
        "active"
    );

}


// ============================================================
// FILTER CATEGORY
// ============================================================

function filterCategory(category) {

    const filteredItems =
        menuItems.filter(
            function (item) {

                return (
                    item.category ===
                    category
                );

            }
        );


    displayMenu(
        filteredItems
    );

}


// ============================================================
// DISPLAY MENU
// ============================================================

function displayMenu(items) {

    const menuContainer =
        document.getElementById(
            "menuContainer"
        );


    if (!menuContainer) {

        console.error(
            "❌ menuContainer not found"
        );

        return;
    }


    // ========================================================
    // NO ITEMS
    // ========================================================

    if (
        !Array.isArray(items) ||
        items.length === 0
    ) {

        menuContainer.innerHTML = `

            <div class="no-items">

                <h3>
                    🍽️ No items found
                </h3>

                <p>
                    Try another category or search.
                </p>

            </div>

        `;

        return;

    }


    menuContainer.innerHTML = "";


    // ========================================================
    // GROUP BY CATEGORY
    // ========================================================

    const grouped = {};


    items.forEach(
        function (item) {

            if (!grouped[item.category]) {

                grouped[item.category] = [];

            }


            grouped[item.category].push(
                item
            );

        }
    );


    // ========================================================
    // CREATE CATEGORY SECTIONS
    // ========================================================

    Object.keys(grouped).forEach(
        function (category) {

            const categorySection =
                document.createElement(
                    "section"
                );


            categorySection.className =
                "menu-category";


            // CATEGORY TITLE

            const title =
                document.createElement(
                    "div"
                );


            title.className =
                "category-title";


            const icon =
                document.createElement(
                    "span"
                );


            icon.textContent =
                getCategoryIcon(
                    category
                );


            const heading =
                document.createElement(
                    "h2"
                );


            heading.textContent =
                category;


            title.appendChild(icon);

            title.appendChild(heading);


            // MENU GRID

            const grid =
                document.createElement(
                    "div"
                );


            grid.className =
                "menu-grid";


            grouped[category].forEach(
                function (item) {

                    const card =
                        createMenuCard(
                            item
                        );


                    grid.appendChild(
                        card
                    );

                }
            );


            categorySection.appendChild(
                title
            );


            categorySection.appendChild(
                grid
            );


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
        document.createElement(
            "div"
        );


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

            <div class="price-option regular-price">

                <span>
                    Regular
                </span>

                <strong>
                    ₹${Number(item.price)}
                </strong>

            </div>

        `;

    }


    // ========================================================
    // BUTTER PRICE
    // ========================================================

    if (hasButter) {

        priceHTML += `

            <div class="price-option butter-price">

                <span>
                    🧈 Butter
                </span>

                <strong>
                    ₹${Number(item.butter_price)}
                </strong>

            </div>

        `;

    }


    // ========================================================
    // BUTTER ONLY
    // ========================================================

    if (item.butter_only === true) {

        priceHTML = `

            <div class="price-option butter-price">

                <span>
                    🧈 Butter Special
                </span>

                <strong>
                    ₹${Number(item.price)}
                </strong>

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
    // CARD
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

    `;


    return card;

}


// ============================================================
// HTML ESCAPE
// ============================================================

function escapeHTML(value) {

    const div =
        document.createElement(
            "div"
        );


    div.textContent =
        value ?? "";


    return div.innerHTML;

}


// ============================================================
// SEARCH
// ============================================================

function setupSearch() {

    const searchInput =
        document.getElementById(
            "searchInput"
        );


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

                displayMenu(
                    menuItems
                );

                return;

            }


            const results =
                menuItems.filter(
                    function (item) {

                        const name =
                            String(
                                item.name || ""
                            ).toLowerCase();


                        const category =
                            String(
                                item.category || ""
                            ).toLowerCase();


                        return (
                            name.includes(
                                searchText
                            ) ||
                            category.includes(
                                searchText
                            )
                        );

                    }
                );


            displayMenu(
                results
            );

        }
    );

}


// ============================================================
// TOAST
// ============================================================

function showToast(message) {

    let toast =
        document.getElementById(
            "toast"
        );


    if (!toast) {

        toast =
            document.createElement(
                "div"
            );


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


    toast.classList.add(
        "show"
    );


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

window.displayMenu =
    displayMenu;


// ============================================================
// READY
// ============================================================

console.log(
    "🚀 RB Smart Menu Frontend Ready"
);

console.log(
    "🏪 Real Bombay Fastfood"
);

console.log(
    "📖 Digital Menu Only"
);