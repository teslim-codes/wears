/* =========================================
   MOBILE MENU
========================================= */

const menuBtn = document.getElementById("menuBtn");
const mainNav = document.getElementById("mainNav");

menuBtn.addEventListener("click", function () {

    mainNav.classList.toggle("show");

    const icon = menuBtn.querySelector("i");

    if (mainNav.classList.contains("show")) {

        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");

    } else {

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    }

});


/* CLOSE MOBILE MENU WHEN LINK IS CLICKED */

const navLinks = document.querySelectorAll(".main-nav a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        mainNav.classList.remove("show");

        const icon = menuBtn.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});


/* =========================================
   SEARCH
========================================= */

const searchBtn = document.getElementById("searchBtn");
const searchContainer = document.getElementById("searchContainer");
const closeSearch = document.getElementById("closeSearch");
const searchInput = document.getElementById("searchInput");

searchBtn.addEventListener("click", function () {

    searchContainer.classList.add("show");

    searchInput.focus();

});

closeSearch.addEventListener("click", function () {

    searchContainer.classList.remove("show");

    searchInput.value = "";

});


/* =========================================
   PRODUCT SEARCH
========================================= */

searchInput.addEventListener("input", function () {

    const searchValue = searchInput.value.toLowerCase().trim();

    const products = document.querySelectorAll(".product-card");

    products.forEach(function (product) {

        const productName =
            product.dataset.name.toLowerCase();

        if (productName.includes(searchValue)) {

            product.style.display = "";

        } else {

            product.style.display = "none";

        }

    });

});


/* =========================================
   PRODUCT FILTER
========================================= */

const filterButtons =
    document.querySelectorAll(".filter");

const productCards =
    document.querySelectorAll(".product-card");


filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        /* Remove active class */

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");


        const filter =
            button.dataset.filter;


        productCards.forEach(function (card) {

            const category =
                card.dataset.category;


            if (
                filter === "all" ||
                category === filter
            ) {

                card.classList.remove("hidden");

            } else {

                card.classList.add("hidden");

            }

        });

    });

});


/* =========================================
   WISHLIST
========================================= */

const wishlistButtons =
    document.querySelectorAll(".wishlist");

const wishlistCount =
    document.getElementById("wishlistCount");

let wishlistTotal = 0;


wishlistButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const icon = button.querySelector("i");


        if (!button.classList.contains("liked")) {

            button.classList.add("liked");

            icon.classList.remove("fa-regular");
            icon.classList.add("fa-solid");

            wishlistTotal++;

        } else {

            button.classList.remove("liked");

            icon.classList.remove("fa-solid");
            icon.classList.add("fa-regular");

            wishlistTotal--;

        }

        wishlistCount.textContent = wishlistTotal;

    });

});


/* =========================================
   SHOPPING CART
========================================= */

const cartBtn =
    document.getElementById("cartBtn");

const cartSidebar =
    document.getElementById("cartSidebar");

const closeCart =
    document.getElementById("closeCart");

const overlay =
    document.getElementById("overlay");

const cartItems =
    document.getElementById("cartItems");

const cartCount =
    document.getElementById("cartCount");

const cartTotal =
    document.getElementById("cartTotal");


let cart = [];


/* OPEN CART */

cartBtn.addEventListener("click", function () {

    cartSidebar.classList.add("open");

    overlay.classList.add("show");

});


/* CLOSE CART */

function closeCartSidebar() {

    cartSidebar.classList.remove("open");

    overlay.classList.remove("show");

}

closeCart.addEventListener(
    "click",
    closeCartSidebar
);

overlay.addEventListener(
    "click",
    closeCartSidebar
);


/* =========================================
   ADD TO CART
========================================= */

const quickAddButtons =
    document.querySelectorAll(".quick-add");


quickAddButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const productName =
            button.dataset.product;

        const productCard =
            button.closest(".product-card");

        const priceText =
            productCard.querySelector("strong").textContent;

        const price =
            parseFloat(
                priceText.replace("$", "")
            );


        const existingProduct =
            cart.find(
                item => item.name === productName
            );


        if (existingProduct) {

            existingProduct.quantity++;

        } else {

            cart.push({
                name: productName,
                price: price,
                quantity: 1
            });

        }


        updateCart();


        /* Open cart */

        cartSidebar.classList.add("open");

        overlay.classList.add("show");

    });

});


/* =========================================
   UPDATE CART
========================================= */

function updateCart() {

    cartItems.innerHTML = "";

    let totalItems = 0;
    let totalPrice = 0;


    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Your bag is currently empty.
            </p>
        `;

    }


    cart.forEach(function (item, index) {

        totalItems += item.quantity;

        totalPrice +=
            item.price * item.quantity;


        const itemElement =
            document.createElement("div");

        itemElement.classList.add("cart-product");


        itemElement.innerHTML = `

            <div>

                <h4>
                    ${item.name}
                </h4>

                <p>
                    $${item.price} × ${item.quantity}
                </p>

            </div>

            <button
                class="remove-product"
                data-index="${index}"
            >
                <i class="fa-solid fa-trash"></i>
            </button>

        `;


        cartItems.appendChild(itemElement);

    });


    cartCount.textContent = totalItems;

    cartTotal.textContent =
        "$" + totalPrice.toFixed(2);


    /* REMOVE ITEMS */

    const removeButtons =
        document.querySelectorAll(".remove-product");


    removeButtons.forEach(function (button) {

        button.addEventListener(
            "click",
            function () {

                const index =
                    parseInt(button.dataset.index);

                cart.splice(index, 1);

                updateCart();

            }
        );

    });

}


/* =========================================
   NEWSLETTER
========================================= */

const newsletterForm =
    document.getElementById("newsletterForm");


newsletterForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();

        const email =
            newsletterForm.querySelector("input").value;

        if (email.trim() === "") {
            return;
        }

        alert(
            "Thank you! You have successfully subscribed."
        );

        newsletterForm.reset();

    }
);


/* =========================================
   CHECKOUT
========================================= */

const checkoutBtn =
    document.querySelector(".checkout-btn");


checkoutBtn.addEventListener(
    "click",
    function () {

        if (cart.length === 0) {

            alert(
                "Your shopping bag is empty."
            );

            return;

        }

        alert(
            "Checkout functionality can be connected to your payment gateway."
        );

    }
);