/* ==========================================
   MOBILE MENU
========================================== */

const menuBtn = document.getElementById("menuBtn");
const mobileNav = document.getElementById("mobileNav");

menuBtn.addEventListener("click", () => {

    mobileNav.classList.toggle("show");

    const icon = menuBtn.querySelector("i");

    if (mobileNav.classList.contains("show")) {

        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");

    } else {

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    }

});


/* Close mobile menu when a link is clicked */

document.querySelectorAll(".mobile-nav a").forEach(link => {

    link.addEventListener("click", () => {

        mobileNav.classList.remove("show");

        const icon = menuBtn.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});


/* ==========================================
   HERO SLIDER
========================================== */

const slides = document.querySelectorAll(".hero-slide");
const dots = document.querySelectorAll(".dot");

let currentSlide = 0;
let slideInterval;


function showSlide(index) {

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    dots.forEach(dot => {
        dot.classList.remove("active");
    });

    slides[index].classList.add("active");

    dots[index].classList.add("active");

    currentSlide = index;
}


/* Dot navigation */

dots.forEach(dot => {

    dot.addEventListener("click", () => {

        const slideIndex = Number(
            dot.getAttribute("data-slide")
        );

        showSlide(slideIndex);

        restartSlider();

    });

});


/* Automatic slider */

function startSlider() {

    slideInterval = setInterval(() => {

        let nextSlide = currentSlide + 1;

        if (nextSlide >= slides.length) {
            nextSlide = 0;
        }

        showSlide(nextSlide);

    }, 5000);

}


function restartSlider() {

    clearInterval(slideInterval);

    startSlider();

}

startSlider();


/* ==========================================
   WISHLIST
========================================== */

const wishlistButtons =
    document.querySelectorAll(".wishlist");

wishlistButtons.forEach(button => {

    button.addEventListener("click", () => {

        const icon = button.querySelector("i");

        button.classList.toggle("active");

        if (button.classList.contains("active")) {

            icon.classList.remove("fa-regular");
            icon.classList.add("fa-solid");

        } else {

            icon.classList.remove("fa-solid");
            icon.classList.add("fa-regular");

        }

    });

});


/* ==========================================
   CART
========================================== */

let cartCount = 0;

const cartCounter =
    document.getElementById("cartCount");

const quickAddButtons =
    document.querySelectorAll(".quick-add");

const toast =
    document.getElementById("toast");


quickAddButtons.forEach(button => {

    button.addEventListener("click", () => {

        cartCount++;

        cartCounter.textContent = cartCount;

        const productName =
            button.getAttribute("data-product");

        showToast(
            `${productName} added to cart`
        );

    });

});


/* ==========================================
   TOAST
========================================== */

let toastTimeout;


function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimeout);

    toastTimeout = setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}


/* ==========================================
   PRODUCT FILTER
========================================== */

const filterButtons =
    document.querySelectorAll(".filter-btn");

const productCards =
    document.querySelectorAll(".product-card");


filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const selectedCategory =
            button.getAttribute("data-filter");


        productCards.forEach(product => {

            const productCategory =
                product.getAttribute("data-category");


            if (
                selectedCategory === "all" ||
                productCategory === selectedCategory
            ) {

                product.classList.remove("hidden");

            } else {

                product.classList.add("hidden");

            }

        });

    });

});


/* ==========================================
   SEARCH
========================================== */

const searchInput =
    document.getElementById("searchInput");

const searchBtn =
    document.getElementById("searchBtn");


function performSearch() {

    const searchValue =
        searchInput.value
            .toLowerCase()
            .trim();


    if (searchValue === "") {

        productCards.forEach(product => {
            product.classList.remove("hidden");
        });

        return;
    }


    productCards.forEach(product => {

        const productName =
            product
                .querySelector("h3")
                .textContent
                .toLowerCase();


        if (productName.includes(searchValue)) {

            product.classList.remove("hidden");

        } else {

            product.classList.add("hidden");

        }

    });

}


searchBtn.addEventListener(
    "click",
    performSearch
);


searchInput.addEventListener(
    "keyup",
    event => {

        if (event.key === "Enter") {
            performSearch();
        }

    }
);


/* ==========================================
   NEWSLETTER
========================================== */

const newsletterForm =
    document.getElementById("newsletterForm");

const emailInput =
    document.getElementById("emailInput");


newsletterForm.addEventListener(
    "submit",
    event => {

        event.preventDefault();

        const email =
            emailInput.value.trim();


        if (email === "") {

            showToast(
                "Please enter your email address"
            );

            return;

        }


        showToast(
            "Thank you for subscribing!"
        );


        emailInput.value = "";

    }
);


/* ==========================================
   HEADER WISHLIST
========================================== */

const headerWishlist =
    document.querySelector(".wishlist-header");


headerWishlist.addEventListener(
    "click",
    () => {

        const icon =
            headerWishlist.querySelector("i");


        if (icon.classList.contains("fa-regular")) {

            icon.classList.remove("fa-regular");

            icon.classList.add("fa-solid");

            icon.style.color = "#d92f3a";

            showToast(
                "Added to your wishlist"
            );

        } else {

            icon.classList.remove("fa-solid");

            icon.classList.add("fa-regular");

            icon.style.color = "";

        }

    }
);


/* ==========================================
   CART BUTTON
========================================== */

const cartButton =
    document.querySelector(".cart-btn");


cartButton.addEventListener(
    "click",
    () => {

        if (cartCount === 0) {

            showToast(
                "Your shopping bag is empty"
            );

        } else {

            showToast(
                `${cartCount} item(s) in your shopping bag`
            );

        }

    }
);


/* ==========================================
   PREVENT EMPTY LINKS
========================================== */

document.querySelectorAll('a[href="#"]').forEach(link => {

    link.addEventListener("click", event => {

        event.preventDefault();

    });

});