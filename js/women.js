document.addEventListener("DOMContentLoaded", function () {


    /* =========================================
       MOBILE MENU
    ========================================= */

    const menuBtn = document.getElementById("menuBtn");

    const mobileNav = document.getElementById("mobileNav");


    menuBtn.addEventListener("click", function () {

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


    /* =========================================
       PRODUCT ELEMENTS
    ========================================= */

    const categoryButtons =
        document.querySelectorAll(".category-btn");

    const productCards =
        document.querySelectorAll(".product-card");

    const productCount =
        document.getElementById("productCount");

    const noProducts =
        document.getElementById("noProducts");


    /* =========================================
       CATEGORY FILTER
    ========================================= */

    categoryButtons.forEach(function (button) {

        button.addEventListener("click", function () {


            categoryButtons.forEach(function (btn) {

                btn.classList.remove("active");

            });


            this.classList.add("active");


            const selectedCategory =
                this.dataset.filter;


            let visibleProducts = 0;


            productCards.forEach(function (product) {

                const productCategory =
                    product.dataset.category;


                if (
                    selectedCategory === "all" ||
                    productCategory === selectedCategory
                ) {

                    product.style.display = "block";

                    visibleProducts++;

                } else {

                    product.style.display = "none";

                }

            });


            productCount.textContent =
                visibleProducts;


            if (visibleProducts === 0) {

                noProducts.style.display = "block";

            } else {

                noProducts.style.display = "none";

            }

        });

    });


    /* =========================================
       SEARCH
    ========================================= */

    const searchInput =
        document.getElementById("searchInput");


    searchInput.addEventListener("input", function () {

        const searchValue =
            this.value.toLowerCase().trim();


        let visibleProducts = 0;


        productCards.forEach(function (product) {

            const productName =
                product.dataset.name.toLowerCase();

            const productCategory =
                product.dataset.category.toLowerCase();


            if (
                productName.includes(searchValue) ||
                productCategory.includes(searchValue)
            ) {

                product.style.display = "block";

                visibleProducts++;

            } else {

                product.style.display = "none";

            }

        });


        productCount.textContent =
            visibleProducts;


        if (visibleProducts === 0) {

            noProducts.style.display = "block";

        } else {

            noProducts.style.display = "none";

        }

    });


    /* =========================================
       WISHLIST
    ========================================= */

    const wishlistButtons =
        document.querySelectorAll(".wishlist");


    wishlistButtons.forEach(function (button) {

        button.addEventListener("click", function () {


            this.classList.toggle("active");


            const icon =
                this.querySelector("i");


            if (this.classList.contains("active")) {

                icon.classList.remove("fa-regular");

                icon.classList.add("fa-solid");

            } else {

                icon.classList.remove("fa-solid");

                icon.classList.add("fa-regular");

            }

        });

    });


    /* =========================================
       CART
    ========================================= */

    let cartItems = 0;


    const cartCount =
        document.getElementById("cartCount");


    const quickAddButtons =
        document.querySelectorAll(".quick-add");


    const cartNotification =
        document.getElementById("cartNotification");


    quickAddButtons.forEach(function (button) {

        button.addEventListener("click", function () {


            cartItems++;


            cartCount.textContent =
                cartItems;


            cartNotification.classList.add("show");


            setTimeout(function () {

                cartNotification.classList.remove("show");

            }, 2000);

        });

    });


    /* =========================================
       CART BUTTON
    ========================================= */

    const cartBtn =
        document.getElementById("cartBtn");


    cartBtn.addEventListener("click", function () {


        if (cartItems === 0) {

            alert(
                "Your shopping bag is empty."
            );

        } else {

            alert(
                "You have " +
                cartItems +
                " item(s) in your shopping bag."
            );

        }

    });


    /* =========================================
       HEADER WISHLIST
    ========================================= */

    const wishlistBtn =
        document.getElementById("wishlistBtn");


    wishlistBtn.addEventListener("click", function () {


        const activeItems =
            document.querySelectorAll(
                ".wishlist.active"
            );


        if (activeItems.length === 0) {

            alert(
                "Your wishlist is empty."
            );

        } else {

            alert(
                "You have " +
                activeItems.length +
                " item(s) in your wishlist."
            );

        }

    });


    /* =========================================
       MOBILE NAV LINKS
    ========================================= */

    const mobileLinks =
        mobileNav.querySelectorAll("a");


    mobileLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            mobileNav.classList.remove("show");


            const icon =
                menuBtn.querySelector("i");


            icon.classList.remove("fa-xmark");

            icon.classList.add("fa-bars");

        });

    });


});document.addEventListener("DOMContentLoaded", function () {


    /* =========================================
       MOBILE MENU
    ========================================= */

    const menuBtn = document.getElementById("menuBtn");

    const mobileNav = document.getElementById("mobileNav");


    menuBtn.addEventListener("click", function () {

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


    /* =========================================
       PRODUCT ELEMENTS
    ========================================= */

    const categoryButtons =
        document.querySelectorAll(".category-btn");

    const productCards =
        document.querySelectorAll(".product-card");

    const productCount =
        document.getElementById("productCount");

    const noProducts =
        document.getElementById("noProducts");


    /* =========================================
       CATEGORY FILTER
    ========================================= */

    categoryButtons.forEach(function (button) {

        button.addEventListener("click", function () {


            categoryButtons.forEach(function (btn) {

                btn.classList.remove("active");

            });


            this.classList.add("active");


            const selectedCategory =
                this.dataset.filter;


            let visibleProducts = 0;


            productCards.forEach(function (product) {

                const productCategory =
                    product.dataset.category;


                if (
                    selectedCategory === "all" ||
                    productCategory === selectedCategory
                ) {

                    product.style.display = "block";

                    visibleProducts++;

                } else {

                    product.style.display = "none";

                }

            });


            productCount.textContent =
                visibleProducts;


            if (visibleProducts === 0) {

                noProducts.style.display = "block";

            } else {

                noProducts.style.display = "none";

            }

        });

    });


    /* =========================================
       SEARCH
    ========================================= */

    const searchInput =
        document.getElementById("searchInput");


    searchInput.addEventListener("input", function () {

        const searchValue =
            this.value.toLowerCase().trim();


        let visibleProducts = 0;


        productCards.forEach(function (product) {

            const productName =
                product.dataset.name.toLowerCase();

            const productCategory =
                product.dataset.category.toLowerCase();


            if (
                productName.includes(searchValue) ||
                productCategory.includes(searchValue)
            ) {

                product.style.display = "block";

                visibleProducts++;

            } else {

                product.style.display = "none";

            }

        });


        productCount.textContent =
            visibleProducts;


        if (visibleProducts === 0) {

            noProducts.style.display = "block";

        } else {

            noProducts.style.display = "none";

        }

    });


    /* =========================================
       WISHLIST
    ========================================= */

    const wishlistButtons =
        document.querySelectorAll(".wishlist");


    wishlistButtons.forEach(function (button) {

        button.addEventListener("click", function () {


            this.classList.toggle("active");


            const icon =
                this.querySelector("i");


            if (this.classList.contains("active")) {

                icon.classList.remove("fa-regular");

                icon.classList.add("fa-solid");

            } else {

                icon.classList.remove("fa-solid");

                icon.classList.add("fa-regular");

            }

        });

    });


    /* =========================================
       CART
    ========================================= */

    let cartItems = 0;


    const cartCount =
        document.getElementById("cartCount");


    const quickAddButtons =
        document.querySelectorAll(".quick-add");


    const cartNotification =
        document.getElementById("cartNotification");


    quickAddButtons.forEach(function (button) {

        button.addEventListener("click", function () {


            cartItems++;


            cartCount.textContent =
                cartItems;


            cartNotification.classList.add("show");


            setTimeout(function () {

                cartNotification.classList.remove("show");

            }, 2000);

        });

    });


    /* =========================================
       CART BUTTON
    ========================================= */

    const cartBtn =
        document.getElementById("cartBtn");


    cartBtn.addEventListener("click", function () {


        if (cartItems === 0) {

            alert(
                "Your shopping bag is empty."
            );

        } else {

            alert(
                "You have " +
                cartItems +
                " item(s) in your shopping bag."
            );

        }

    });


    /* =========================================
       HEADER WISHLIST
    ========================================= */

    const wishlistBtn =
        document.getElementById("wishlistBtn");


    wishlistBtn.addEventListener("click", function () {


        const activeItems =
            document.querySelectorAll(
                ".wishlist.active"
            );


        if (activeItems.length === 0) {

            alert(
                "Your wishlist is empty."
            );

        } else {

            alert(
                "You have " +
                activeItems.length +
                " item(s) in your wishlist."
            );

        }

    });


    /* =========================================
       MOBILE NAV LINKS
    ========================================= */

    const mobileLinks =
        mobileNav.querySelectorAll("a");


    mobileLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            mobileNav.classList.remove("show");


            const icon =
                menuBtn.querySelector("i");


            icon.classList.remove("fa-xmark");

            icon.classList.add("fa-bars");

        });

    });


});