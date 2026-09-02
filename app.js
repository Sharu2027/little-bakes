/* =========================================
   THE LITTLE BAKES
   WHATSAPP ORDERING SYSTEM
========================================= */


/* =========================================
   BUSINESS CONFIGURATION
========================================= */

const CONFIG = {

    /*
        IMPORTANT:

        Replace this number with the actual
        Little Bakes WhatsApp number.

        Format:

        India:
        919876543210

        DO NOT use:
        +91
        spaces
        hyphens
    */

    whatsappNumber: "917780649431",

    currency: "₹"

};


/* =========================================
   PRODUCT DATA
========================================= */

const products = [

    /* ================= CAKES ================= */

    {
        id: 1,
        name: "Chocolate Truffle Cake",
        price: 650,
        category: "Cakes",
        image: "images/chocolate-truffle.png",
        emoji: "🍫"
    },

    {
        id: 2,
        name: "Black Forest Cake",
        price: 550,
        category: "Cakes",
        image: "images/black-forest.jpg",
        emoji: "🍒"
    },

    {
        id: 3,
        name: "Red Velvet Cake",
        price: 750,
        category: "Cakes",
        image: "images/red-velvet.jpg",
        emoji: "❤️"
    },

    {
        id: 4,
        name: "Butterscotch Cake",
        price: 600,
        category: "Cakes",
        image: "images/butterscotch.jpg",
        emoji: "🍰"
    },

    {
        id: 5,
        name: "Vanilla Cake",
        price: 500,
        category: "Cakes",
        image: "images/vanilla.jpg",
        emoji: "🍰"
    },

    {
        id: 6,
        name: "Pineapple Cake",
        price: 550,
        category: "Cakes",
        image: "images/pineapple.jpg",
        emoji: "🍍"
    },

    {
        id: 7,
        name: "Photo Cake",
        price: 850,
        category: "Cakes",
        image: "images/photo-cake.jpg",
        emoji: "📸"
    },

    {
        id: 8,
        name: "KitKat Cake",
        price: 800,
        category: "Cakes",
        image: "images/kitkat.jpg",
        emoji: "🍫"
    },


    /* ================= PASTRIES ================= */

    {
        id: 9,
        name: "Chocolate Pastry",
        price: 90,
        category: "Pastries",
        image: "images/chocolate-pastry.jpg",
        emoji: "🍫"
    },

    {
        id: 10,
        name: "Black Forest Pastry",
        price: 80,
        category: "Pastries",
        image: "images/black-forest-pastry.jpg",
        emoji: "🍒"
    },

    {
        id: 11,
        name: "Red Velvet Pastry",
        price: 110,
        category: "Pastries",
        image: "images/red-velvet-pastry.jpg",
        emoji: "❤️"
    },


    /* ================= PUFFS ================= */

    {
        id: 12,
        name: "Veg Puff",
        price: 30,
        category: "Puffs & Savouries",
        image: "images/veg-puff.jpg",
        emoji: "🥐"
    },

    {
        id: 13,
        name: "Egg Puff",
        price: 40,
        category: "Puffs & Savouries",
        image: "images/egg-puff.jpg",
        emoji: "🥚"
    },

    {
        id: 14,
        name: "Chicken Puff",
        price: 50,
        category: "Puffs & Savouries",
        image: "images/chicken-puff.jpg",
        emoji: "🍗"
    },

    {
        id: 15,
        name: "Paneer Puff",
        price: 45,
        category: "Puffs & Savouries",
        image: "images/paneer-puff.jpg",
        emoji: "🧀"
    },

    {
        id: 16,
        name: "Veg Pizza",
        price: 80,
        category: "Puffs & Savouries",
        image: "images/pizza.jpg",
        emoji: "🍕"
    },

    {
        id: 17,
        name: "Garlic Bread",
        price: 90,
        category: "Puffs & Savouries",
        image: "images/garlic-bread.jpg",
        emoji: "🥖"
    },


    /* ================= SNACKS ================= */

    {
        id: 18,
        name: "Chocolate Chip Cookies",
        price: 60,
        category: "Cookies & Snacks",
        image: "images/cookies.jpg",
        emoji: "🍪"
    },

    {
        id: 19,
        name: "Butter Cookies",
        price: 50,
        category: "Cookies & Snacks",
        image: "images/cookies.jpg",
        emoji: "🍪"
    },

    {
        id: 20,
        name: "Brownie",
        price: 100,
        category: "Cookies & Snacks",
        image: "images/brownie.jpg",
        emoji: "🍫"
    },

    {
        id: 21,
        name: "Chocolate Muffin",
        price: 70,
        category: "Cookies & Snacks",
        image: "images/muffin.jpg",
        emoji: "🧁"
    },

    {
        id: 22,
        name: "Cupcake",
        price: 70,
        category: "Cookies & Snacks",
        image: "images/cupcake.jpg",
        emoji: "🧁"
    },


    /* ================= BEVERAGES ================= */

    {
        id: 23,
        name: "Cold Coffee",
        price: 100,
        category: "Beverages",
        image: "images/cold-coffee.jpg",
        emoji: "☕"
    },

    {
        id: 24,
        name: "Chocolate Shake",
        price: 130,
        category: "Beverages",
        image: "images/chocolate-shake.jpg",
        emoji: "🥤"
    },

    {
        id: 25,
        name: "Vanilla Shake",
        price: 120,
        category: "Beverages",
        image: "images/vanilla-shake.jpg",
        emoji: "🥤"
    }

];


/* =========================================
   CART
========================================= */

let cart = {};


/* =========================================
   CURRENT CATEGORY
========================================= */

let activeCategory = "All";


/* =========================================
   FORMAT PRICE
========================================= */

function formatPrice(price) {

    return CONFIG.currency +
        price.toLocaleString("en-IN");

}


/* =========================================
   INITIALIZE WEBSITE
========================================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        renderCategories();

        renderProducts();

        updateCartCount();

        updateOrderFields();

        const contactDetails = {
            email: "hello@littlebakes.in",
            mobile: "+91 98765 43210",
            instagram: "@littlebakes_hyd"
        };

        console.log(
            "Contact Us details loaded:",
            contactDetails
        );

    }
);


/* =========================================
   RENDER CATEGORY BUTTONS
========================================= */

function renderCategories() {

    const container =
        document.getElementById(
            "category-filters"
        );


    const categories = [

        "All",

        ...new Set(
            products.map(
                product =>
                    product.category
            )
        )

    ];


    container.innerHTML =
        categories.map(

            category => `

                <button
                    class="category-button
                    ${category === activeCategory
                        ? "active"
                        : ""}"

                    onclick="
                        setCategory('${category}')
                    "
                >

                    ${category}

                </button>

            `

        ).join("");

}


/* =========================================
   CHANGE CATEGORY
========================================= */

function setCategory(category) {

    activeCategory = category;

    renderCategories();

    renderProducts();

}


/* =========================================
   SEARCH PRODUCTS
========================================= */

function searchProducts() {

    renderProducts();

}


/* =========================================
   RENDER PRODUCTS
========================================= */

function renderProducts() {

    const container =
        document.getElementById(
            "products"
        );


    const searchInput =
        document.getElementById(
            "search-input"
        );


    const searchTerm =
        searchInput
            ? searchInput.value
                .toLowerCase()
                .trim()
            : "";


    let filteredProducts =
        products.filter(

            product => {

                const categoryMatch =
                    activeCategory === "All" ||
                    product.category ===
                    activeCategory;


                const searchMatch =
                    product.name
                        .toLowerCase()
                        .includes(searchTerm);


                return (
                    categoryMatch &&
                    searchMatch
                );

            }

        );


    if (filteredProducts.length === 0) {

        container.innerHTML = `

            <div
                style="
                    grid-column:1/-1;
                    text-align:center;
                    padding:50px;
                    color:#806b63;
                "
            >

                😔

                <h3>
                    No products found
                </h3>

                <p>
                    Try another search.
                </p>

            </div>

        `;

        return;

    }


    container.innerHTML =
        filteredProducts.map(

            product => `

                <article
                    class="product-card"
                >

                    <div>

                        <img
                            src="${product.image}"

                            alt="${product.name}"

                            class="product-image"

                            onerror="
                                this.style.display='none';
                                this.nextElementSibling.style.display='grid';
                            "
                        >

                        <div
                            class="placeholder-image"
                            style="display:none"
                        >

                            ${product.emoji}

                        </div>

                    </div>


                    <div
                        class="product-info"
                    >

                        <div
                            class="product-category"
                        >

                            ${product.category}

                        </div>


                        <h3>
                            ${product.name}
                        </h3>


                        <div
                            class="product-bottom"
                        >

                            <div
                                class="product-price"
                            >

                                ${formatPrice(
                                    product.price
                                )}

                            </div>


                            ${cart[product.id] ? `
                                <div class="product-quantity">

                                    <button
                                        class="quantity-btn"
                                        onclick="changeProductQuantity(${product.id}, -1)"
                                    >
                                        -
                                    </button>

                                    <span class="quantity-value">
                                        ${cart[product.id]}
                                    </span>

                                    <button
                                        class="quantity-btn"
                                        onclick="changeProductQuantity(${product.id}, 1)"
                                    >
                                        +
                                    </button>

                                </div>
                            ` : `
                                <button
                                    class="add-button"
                                    onclick="addToCart(${product.id})"
                                >
                                    Add +
                                </button>
                            `}

                        </div>

                    </div>

                </article>

            `

        ).join("");

}


/* =========================================
   ADD TO CART
========================================= */

function addToCart(productId) {

    if (cart[productId]) {

        cart[productId]++;

    } else {

        cart[productId] = 1;

    }


    updateCartCount();
    renderProducts();

    showToast(
        "Added to your order ❤️"
    );

}


/* =========================================
   CHANGE QUANTITY
========================================= */

function changeQuantity(
    productId,
    change
) {

    if (!cart[productId]) {

        return;

    }


    cart[productId] += change;


    if (cart[productId] <= 0) {

        delete cart[productId];

    }


    renderCart();

    updateCartCount();

    renderProducts();

}


/* Alias used by product cards (keeps older template names working) */
function changeProductQuantity(productId, change) {
    changeQuantity(productId, change);
}


/* =========================================
   CART COUNT
========================================= */

function updateCartCount() {

    const count =
        Object.values(cart)
            .reduce(
                (total, quantity) =>
                    total + quantity,
                0
            );


    document.getElementById(
        "cart-count"
    ).textContent = count;

}


/* =========================================
   CALCULATE TOTAL
========================================= */

function getCartTotal() {

    return Object.entries(cart)
        .reduce(

            (total, [productId, quantity]) => {

                const product =
                    products.find(
                        item =>
                            item.id ==
                            productId
                    );


                return total +
                    (
                        product.price *
                        quantity
                    );

            },

            0

        );

}


/* =========================================
   OPEN CART
========================================= */

function openCart() {

    renderCart();

    document
        .getElementById(
            "cart-overlay"
        )
        .classList.add("open");

}


/* =========================================
   CLOSE CART
========================================= */

function closeCart() {

    document
        .getElementById(
            "cart-overlay"
        )
        .classList.remove("open");

}


/* =========================================
   CLOSE CART WHEN CLICKING OUTSIDE
========================================= */

function closeCartOutside(event) {

    if (
        event.target.id ===
        "cart-overlay"
    ) {

        closeCart();

    }

}


/* =========================================
   RENDER CART
========================================= */

function renderCart() {

    const container =
        document.getElementById(
            "cart-items"
        );


    const entries =
        Object.entries(cart);


    if (entries.length === 0) {

        container.innerHTML = `

            <div class="cart-empty">

                <div style="font-size:50px;">
                    🧁
                </div>

                <h3>
                    Your cart is empty
                </h3>

                <p>
                    Add some delicious treats
                    from our menu.
                </p>

            </div>

        `;

    } else {

        container.innerHTML =
            entries.map(

                ([productId, quantity]) => {

                    const product =
                        products.find(
                            item =>
                                item.id ==
                                productId
                        );


                    return `

                        <div
                            class="cart-item"
                        >

                            <div>

                                <div
                                    class="cart-item-name"
                                >

                                    ${product.name}

                                </div>

                                <div
                                    class="cart-item-price"
                                >

                                    ${formatPrice(
                                        product.price
                                    )}
                                    each

                                </div>

                            </div>


                            <div
                                class="quantity-controls"
                            >

                                <button
                                    onclick="
                                        changeQuantity(
                                            ${product.id},
                                            -1
                                        )
                                    "
                                >

                                    −

                                </button>


                                <strong>
                                    ${quantity}
                                </strong>


                                <button
                                    onclick="
                                        changeQuantity(
                                            ${product.id},
                                            1
                                        )
                                    "
                                >

                                    +

                                </button>

                            </div>

                        </div>

                    `;

                }

            ).join("");

    }


    document.getElementById(
        "cart-total"
    ).textContent =
        formatPrice(
            getCartTotal()
        );

}


/* =========================================
   ORDER TYPE
========================================= */

function updateOrderFields() {

    const type =
        document.getElementById(
            "order-type"
        ).value;


    const addressContainer =
        document.getElementById(
            "address-container"
        );


    if (type === "Delivery") {

        addressContainer.style.display =
            "block";

    } else {

        addressContainer.style.display =
            "none";

    }

}


/* =========================================
   SEND WHATSAPP ORDER
========================================= */

function sendWhatsAppOrder() {

    /* CHECK CART */

    if (
        Object.keys(cart).length === 0
    ) {

        showToast(
            "Please add products first."
        );

        return;

    }


    /* CUSTOMER NAME */

    const name =
        document
            .getElementById(
                "customer-name"
            )
            .value
            .trim();


    if (!name) {

        showToast(
            "Please enter your name."
        );

        return;

    }


    /* ORDER INFORMATION */

    const orderType =
        document
            .getElementById(
                "order-type"
            )
            .value;


    const date =
        document
            .getElementById(
                "order-date"
            )
            .value;


    const time =
        document
            .getElementById(
                "order-time"
            )
            .value;


    const address =
        document
            .getElementById(
                "address"
            )
            .value
            .trim();


    const notes =
        document
            .getElementById(
                "notes"
            )
            .value
            .trim();


    /* BUILD MESSAGE */

    let message =

        `Hello The Little Bakes! 👋\n\n` +

        `I would like to place an order:\n\n`;


    let itemNumber = 1;


    Object.entries(cart)
        .forEach(

            ([productId, quantity]) => {

                const product =
                    products.find(
                        item =>
                            item.id ==
                            productId
                    );


                const itemTotal =
                    product.price *
                    quantity;


                message +=

                    `${itemNumber}. ` +

                    `${product.name} × ${quantity}` +

                    ` - ${formatPrice(
                        itemTotal
                    )}\n`;


                itemNumber++;

            }

        );


    message +=

        `\nTotal: ${formatPrice(
            getCartTotal()
        )}\n\n` +

        `Customer Name: ${name}\n` +

        `Order Type: ${orderType}\n`;


    if (date) {

        message +=
            `Preferred Date: ${date}\n`;

    }


    if (time) {

        message +=
            `Preferred Time: ${time}\n`;

    }


    if (
        orderType === "Delivery" &&
        address
    ) {

        message +=
            `Delivery Address: ${address}\n`;

    }


    if (notes) {

        message +=
            `Special Instructions: ${notes}\n`;

    }


    message +=

        `\nPlease confirm availability ` +

        `and final delivery charges.` +

        `\n\nThank you! ❤️`;


    /* ENCODE MESSAGE */

    const encodedMessage =
        encodeURIComponent(
            message
        );


    /* WHATSAPP URL */

    const whatsappUrl =
        `https://wa.me/` +
        `${CONFIG.whatsappNumber}` +
        `?text=${encodedMessage}`;


    /* OPEN WHATSAPP */

    window.open(
        whatsappUrl,
        "_blank"
    );

}


/* =========================================
   SCROLL TO MENU
========================================= */

function scrollToMenu() {

    document
        .getElementById("menu")
        .scrollIntoView({
            behavior: "smooth"
        });

}


/* =========================================
   TOAST MESSAGE
========================================= */

function showToast(message) {

    const toast =
        document.getElementById(
            "toast"
        );


    toast.textContent = message;


    toast.classList.add("show");


    setTimeout(

        function () {

            toast.classList.remove(
                "show"
            );

        },

        1800

    );

}