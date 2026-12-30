
document.addEventListener("DOMContentLoaded", function () {

    // =================================
    // PROMOTION SLIDER
    // =================================

    const slides = document.querySelectorAll(".hero-slide");
    const dots = document.querySelectorAll(".hero-dot");
    const nextButton = document.querySelector(".hero-next");
    const prevButton = document.querySelector(".hero-prev");

    let currentSlide = 0;
    let slideTimer;

    function showSlide(index) {

        if (!slides.length) return;

        slides[currentSlide].classList.remove("active");

        if (dots[currentSlide]) {
            dots[currentSlide].classList.remove("active");
        }

        currentSlide = (index + slides.length) % slides.length;

        slides[currentSlide].classList.add("active");

        if (dots[currentSlide]) {
            dots[currentSlide].classList.add("active");
        }
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function previousSlide() {
        showSlide(currentSlide - 1);
    }

    function startAutoSlide() {

        clearInterval(slideTimer);

        if (slides.length > 1) {
            slideTimer = setInterval(nextSlide, 4000);
        }
    }

    if (slides.length) {

        nextButton?.addEventListener("click", function () {
            nextSlide();
            startAutoSlide();
        });

        prevButton?.addEventListener("click", function () {
            previousSlide();
            startAutoSlide();
        });

        dots.forEach(function (dot, index) {

            dot.addEventListener("click", function () {
                showSlide(index);
                startAutoSlide();
            });

        });

        startAutoSlide();
    }


    // =================================
    // PRODUCT ELEMENTS
    // =================================

    const productGrid = document.getElementById("jeans-grid");
    const filterButtons = document.querySelectorAll(".filter-button");
    const searchInput = document.getElementById("product-search");
    const sortSelect = document.getElementById("product-sort");
    const productCount = document.getElementById("product-count");
    const noProducts = document.getElementById("no-products");

    const productCards = Array.from(
        document.querySelectorAll(".jeans-card")
    );

    let selectedCategory = "all";


    // =================================
    // FILTER, SEARCH AND SORT
    // =================================

    function filterProducts() {

        const searchText = searchInput
            ? searchInput.value.toLowerCase().trim()
            : "";

        let visibleProducts = [];

        productCards.forEach(function (card) {

            const category = card.dataset.category || "";
            const name = (card.dataset.name || "").toLowerCase();

            const categoryMatch =
                selectedCategory === "all" ||
                category === selectedCategory;

            const searchMatch = name.includes(searchText);

            if (categoryMatch && searchMatch) {
                visibleProducts.push(card);
            }
        });


        // SORT PRODUCTS

        const sortValue = sortSelect
            ? sortSelect.value
            : "popular";

        if (sortValue === "low-high") {

            visibleProducts.sort(function (a, b) {
                return Number(a.dataset.price) - Number(b.dataset.price);
            });

        } else if (sortValue === "high-low") {

            visibleProducts.sort(function (a, b) {
                return Number(b.dataset.price) - Number(a.dataset.price);
            });

        } else if (sortValue === "name") {

            visibleProducts.sort(function (a, b) {
                return a.dataset.name.localeCompare(b.dataset.name);
            });

        } else {

            visibleProducts.sort(function (a, b) {
                return Number(b.dataset.popularity) -
                    Number(a.dataset.popularity);
            });

        }


        // UPDATE GRID ORDER AND VISIBILITY

        productCards.forEach(function (card) {
            card.style.display = "none";
        });

        visibleProducts.forEach(function (card) {
            card.style.display = "";
            productGrid.appendChild(card);
        });


        // UPDATE PRODUCT COUNT

        if (productCount) {
            productCount.textContent =
                visibleProducts.length + " products";
        }

        if (noProducts) {
            noProducts.hidden = visibleProducts.length !== 0;
        }
    }


    // CATEGORY BUTTONS

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            filterButtons.forEach(function (item) {
                item.classList.remove("active");
            });

            button.classList.add("active");

            selectedCategory = button.dataset.filter || "all";

            filterProducts();
        });

    });


    // SHOP BY FIT CARDS

    document.querySelectorAll("[data-fit-link]").forEach(function (link) {

        link.addEventListener("click", function () {

            const fit = link.dataset.fitLink;

            selectedCategory = fit;

            filterButtons.forEach(function (button) {

                button.classList.toggle(
                    "active",
                    button.dataset.filter === fit
                );

            });

            filterProducts();
        });

    });


    // SEARCH

    searchInput?.addEventListener("input", filterProducts);


    // SORT

    sortSelect?.addEventListener("change", filterProducts);


    // =================================
    // ADD TO BAG
    // =================================

    function getCart() {

        try {

            const savedCart = JSON.parse(
                localStorage.getItem("jeansCart")
            );

            return Array.isArray(savedCart) ? savedCart : [];

        } catch (error) {

            return [];

        }
    }


    function saveCart(cart) {

        localStorage.setItem(
            "jeansCart",
            JSON.stringify(cart)
        );

    }


    document.querySelectorAll(".quick-add").forEach(function (button) {

        button.addEventListener("click", function () {

            const card = button.closest(".jeans-card");

            if (!card) return;

            const productName = card.dataset.name;

            const priceElement = card.querySelector(".product-price");
            const imageElement = card.querySelector(".product-image img");

            if (!priceElement || !imageElement) return;

            const productPrice = Number(
                priceElement.textContent.replace(/[₹,]/g, "")
            );

            const productImage = imageElement.src;
            const productCategory = card.dataset.category || "";

            if (!productName || !productPrice || !productImage) {
                return;
            }

            let cart = getCart();

            const existingProduct = cart.find(function (item) {
                return item.name === productName;
            });

            if (existingProduct) {

                existingProduct.quantity += 1;

            } else {

                cart.push({
                    name: productName,
                    price: productPrice,
                    image: productImage,
                    category: productCategory,
                    quantity: 1
                });

            }

            saveCart(cart);


            // BUTTON FEEDBACK

            const originalText = "Add to bag +";

            button.textContent = "Added to bag ✓";
            button.classList.add("added");

            setTimeout(function () {

                button.textContent = originalText;
                button.classList.remove("added");

            }, 1500);

        });

    });


    // =================================
    // IMAGE ERROR HANDLING
    // =================================

    document.querySelectorAll(
        ".hero-image img, .fit-card img, .denim-promo-image img, .product-image img, .jeans-bottom-banner img"
    ).forEach(function (img) {

        img.addEventListener("error", function () {

            img.style.display = "none";

            const parent = img.parentElement;

            if (parent) {
                parent.classList.add("image-unavailable");
            }

        });

    });


    // =================================
    // INITIAL PRODUCT DISPLAY
    // =================================

    filterProducts();

});
