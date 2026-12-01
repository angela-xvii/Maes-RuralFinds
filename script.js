
// ============================================
// MAE'S RURAL FINDS
// CLOTHES AND ACCESSORIES
// PRODUCT SHOWCASE WEBSITE
// ============================================


// ============================================
// 1. PRODUCT INFORMATION
// ============================================

const productTypes = [
    ["Casual T-Shirt", "Clothing", 249],
    ["Floral Blouse", "Clothing", 329],
    ["Classic Denim Jeans", "Clothing", 499],
    ["Summer Dress", "Clothing", 459],
    ["Oversized Shirt", "Clothing", 299],
    ["Pleated Skirt", "Clothing", 379],
    ["Knit Cardigan", "Clothing", 549],
    ["Casual Shorts", "Clothing", 279],
    ["Polo Shirt", "Clothing", 349],
    ["Long-Sleeve Top", "Clothing", 399],
    ["Canvas Tote Bag", "Accessories", 199],
    ["Mini Shoulder Bag", "Accessories", 399],
    ["Crossbody Bag", "Accessories", 449],
    ["Hair Claw Clip", "Accessories", 59],
    ["Pearl Earrings", "Accessories", 129],
    ["Layered Necklace", "Accessories", 159],
    ["Fashion Bracelet", "Accessories", 99],
    ["Bucket Hat", "Accessories", 189],
    ["Classic Sunglasses", "Accessories", 249],
    ["Printed Scarf", "Accessories", 179]
];


// ============================================
// 2. PRODUCT IMAGE SOURCES
// ============================================

const clothingImages = [
    "photo-1521572163474-6864f9cf17ab",
    "photo-1434389677669-e08b4cac3105",
    "photo-1483985988355-763728e1935b",
    "photo-1490481651871-ab68de25d43d",
    "photo-1503342217505-b0a15ec3261c",
    "photo-1515886657613-9f3515b0c78f",
    "photo-1529139574466-a303027c1d8b",
    "photo-1551488831-00ddcb6c6bd3",
    "photo-1544441893-675973e31985",
    "photo-1551232864-3f0890e580d9",
    "photo-1566206091558-7f218b696731",
    "photo-1576566588028-4147f3842f27",
    "photo-1598554747436-c9293d6a588f",
    "photo-1603252110481-7ba873bf42ab",
    "photo-1618354691373-d851c5c3a990",
    "photo-1627225924765-552d49cf47ad",
    "photo-1631541911232-6f9c6b9f7a1b",
    "photo-1649936310436-5c8a6b4b6a34",
    "photo-1657782690365-25f1c1e5c3e2",
    "photo-1664575602276-acd073f104c1"
];

const accessoryImages = [
    "photo-1548036328-c9fa89d128fa",
    "photo-1584917865442-de89df76afd3",
    "photo-1590874103328-eac38a683ce7",
    "photo-1576053139778-7e32f2ae3cfd",
    "photo-1611652022419-a9419f74343d",
    "photo-1617038220319-276d3cfab638",
    "photo-1611591437281-460bfbe1220a",
    "photo-1521369909029-2afed882baee",
    "photo-1511499767150-a48a237f0083",
    "photo-1606760227091-3dd870d97f1d",
    "photo-1553062407-98eeb64c6a62",
    "photo-1566150905458-1bf1fc113f0d",
    "photo-1509319117193-57bab727e09d",
    "photo-1611923134239-b9be5816e23c",
    "photo-1622560480654-d96214fdc887",
    "photo-1535632066927-ab7c9ab60908",
    "photo-1612902456551-333ac5afa26e",
    "photo-1599643478518-a784e5dc4c8f"
];


// ============================================
// 3. GENERATE 100 PRODUCTS
// ============================================

const products = Array.from({ length: 100 }, (_, i) => {

    const item = productTypes[i % productTypes.length];

    const imageList =
        item[1] === "Clothing"
            ? clothingImages
            : accessoryImages;

    const imageId = imageList[i % imageList.length];

    return {
        id: i + 1,

        name: item[0] +
            (i >= 20 ? " " + (Math.floor(i / 20) + 1) : ""),

        category: item[1],

        price: item[2] + (Math.floor(i / 20) * 10),

        image: `https://images.unsplash.com/${imageId}?auto=format&fit=crop&w=500&q=80`
    };

});


// ============================================
// 4. HTML ELEMENTS
// ============================================

const grid = document.getElementById("productGrid");
const searchBox = document.getElementById("searchBox");
const shownCount = document.getElementById("shownCount");
const noResults = document.getElementById("noResults");
const cartCount = document.getElementById("cartCount");


// ============================================
// 5. CART STORAGE
// ============================================

let cart = [];


// ============================================
// 6. FORMAT PRICE
// ============================================

function formatPrice(price) {

    return "₱" + price.toLocaleString("en-PH", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

}


// ============================================
// 7. DISPLAY PRODUCTS
// ============================================

function renderProducts(list) {

    grid.innerHTML = "";

    shownCount.textContent = list.length;

    noResults.classList.toggle(
        "d-none",
        list.length !== 0
    );

    list.forEach(product => {

        const col = document.createElement("div");

        col.className = "col-6 col-md-4 col-lg-3 col-xl-2";

        col.innerHTML = `

            <div class="card product-card">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                    onerror="this.onerror=null;this.src='https://placehold.co/500x500/fff0f5/bd527d?text=Mae%27s+Rural+Finds'"
                >

                <div class="card-body d-flex flex-column">

                    <span class="badge rounded-pill align-self-start mb-2"
                    style="background:#fff0f5;color:#a44970">

                        ${product.category}

                    </span>

                    <div class="product-name">
                        ${product.name}
                    </div>

                    <div class="price mb-3">
                        ${formatPrice(product.price)}
                    </div>

                    <div class="mt-auto d-grid gap-2">

                        <button
                            class="btn btn-outline-secondary rounded-pill"
                            onclick="showDetails(${product.id})">

                            View Details

                        </button>

                        <button
                            class="btn btn-pink rounded-pill"
                            onclick="addToCart(${product.id})">

                            Add to Cart

                        </button>

                    </div>

                </div>

            </div>

        `;

        grid.appendChild(col);

    });

}


// ============================================
// 8. SEARCH PRODUCTS
// ============================================

function searchProducts() {

    const searchValue = searchBox.value
        .toLowerCase()
        .trim();

    const filteredProducts = products.filter(product => {

        return (
            product.name.toLowerCase().includes(searchValue) ||
            product.category.toLowerCase().includes(searchValue)
        );

    });

    renderProducts(filteredProducts);

}

searchBox.addEventListener("input", searchProducts);


// ============================================
// 9. VIEW PRODUCT DETAILS
// ============================================

function showDetails(id) {

    const product = products.find(
        item => item.id === id
    );

    if (!product) return;

    document.getElementById("modalContent").innerHTML = `

        <div class="text-center">

            <img
                src="${product.image}"
                alt="${product.name}"
                class="img-fluid rounded-4 mb-3"
                style="max-height:250px;object-fit:cover;"
                onerror="this.onerror=null;this.src='https://placehold.co/500x500/fff0f5/bd527d?text=Mae%27s+Rural+Finds'"
            >

            <h5>${product.name}</h5>

            <p class="text-secondary">
                Category: ${product.category}
            </p>

            <h4 class="price">
                ${formatPrice(product.price)}
            </h4>

            <p>
                Product number: ${product.id}
            </p>

            <button
                class="btn btn-pink rounded-pill"
                onclick="addToCart(${product.id})">

                Add to Cart

            </button>

        </div>

    `;

    const modal = bootstrap.Modal.getOrCreateInstance(
        document.getElementById("detailsModal")
    );

    modal.show();

}


// ============================================
// 10. ADD TO CART
// ============================================

function addToCart(id) {

    const product = products.find(
        item => item.id === id
    );

    if (!product) return;

    const existingItem = cart.find(
        item => item.id === id
    );

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    updateCart();

    alert(product.name + " added to your cart!");

}


// ============================================
// 11. UPDATE CART COUNTER
// ============================================

function updateCart() {

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    cartCount.textContent = totalItems;

}


// ============================================
// 12. REMOVE PRODUCT FROM CART
// ============================================

function removeFromCart(id) {

    cart = cart.filter(
        item => item.id !== id
    );

    updateCart();

    displayCart();

}


// ============================================
// 13. INCREASE CART QUANTITY
// ============================================

function increaseQuantity(id) {

    const item = cart.find(
        product => product.id === id
    );

    if (!item) return;

    item.quantity++;

    updateCart();

    displayCart();

}


// ============================================
// 14. DECREASE CART QUANTITY
// ============================================

function decreaseQuantity(id) {

    const item = cart.find(
        product => product.id === id
    );

    if (!item) return;

    item.quantity--;

    if (item.quantity <= 0) {

        removeFromCart(id);

        return;

    }

    updateCart();

    displayCart();

}


// ============================================
// 15. DISPLAY CART
// ============================================

function displayCart() {

    const modalContent = document.getElementById("modalContent");

    if (cart.length === 0) {

        modalContent.innerHTML = `
            <h5 class="text-center">
                Your cart is empty.
            </h5>
        `;

        return;

    }

    let cartHTML = `
        <h5 class="mb-3">Your Shopping Cart</h5>
    `;

    cart.forEach(item => {

        cartHTML += `

            <div class="border-bottom py-3">

                <div class="d-flex justify-content-between">

                    <div>

                        <strong>${item.name}</strong>

                        <p class="text-secondary mb-1">
                            ${formatPrice(item.price)}
                        </p>

                    </div>

                    <button
                        class="btn btn-sm btn-outline-danger"
                        onclick="removeFromCart(${item.id})">

                        Remove

                    </button>

                </div>

                <div class="d-flex align-items-center gap-2">

                    <button
                        class="btn btn-sm btn-outline-secondary"
                        onclick="decreaseQuantity(${item.id})">

                        -

                    </button>

                    <span>${item.quantity}</span>

                    <button
                        class="btn btn-sm btn-outline-secondary"
                        onclick="increaseQuantity(${item.id})">

                        +

                    </button>

                </div>

                <strong class="price">
                    Subtotal: ${formatPrice(item.price * item.quantity)}
                </strong>

            </div>

        `;

    });

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    cartHTML += `

        <div class="text-end mt-3">

            <h5>
                Total: <span class="price">${formatPrice(total)}</span>
            </h5>

            <button
                class="btn btn-pink rounded-pill mt-2"
                onclick="checkout()">

                Checkout

            </button>

        </div>

    `;

    modalContent.innerHTML = cartHTML;

}


// ============================================
// 16. OPEN CART
// ============================================

function openCart() {

    document.getElementById("modalContent").innerHTML = "";

    displayCart();

    const modal = bootstrap.Modal.getOrCreateInstance(
        document.getElementById("detailsModal")
    );

    modal.show();

}


// ============================================
// 17. CHECKOUT
// ============================================

function checkout() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    alert(
        "Thank you for shopping at Mae's Rural Finds!\n\n" +
        "Your sample order total is " + formatPrice(total) +
        "\n\nThis is a school project demonstration only."
    );

    cart = [];

    updateCart();

    displayCart();

}


// ============================================
// 18. CONNECT CART BUTTON
// ============================================

// Clicking the cart counter opens the shopping cart.
cartCount.parentElement.style.cursor = "pointer";

cartCount.parentElement.addEventListener(
    "click",
    openCart
);


// ============================================
// 19. INITIALIZE WEBSITE
// ============================================

renderProducts(products);

updateCart();

console.log("Mae's Rural Finds Website Loaded!");

console.log("Total Products: " + products.length);

console.log("Shopping Cart Ready!");

