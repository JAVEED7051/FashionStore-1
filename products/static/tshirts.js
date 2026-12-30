document.addEventListener("DOMContentLoaded", function () {

    // =================================
    // PROMOTION SLIDER
    // =================================

    const slides = document.querySelectorAll(".promotion-slide");
    const dots = document.querySelectorAll(".promotion-dot");
    const nextButton = document.querySelector(".promotion-next");
    const prevButton = document.querySelector(".promotion-prev");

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
    // CATEGORY FILTER AND SEARCH
    // =================================

    const filterButtons = document.querySelectorAll(".filter-button");
    const productCards = document.querySelectorAll(".tshirt-card");
    const searchInput = document.getElementById("product-search");
    const productCount = document.getElementById("product-count");
    const noProducts = document.getElementById("no-products");

    let selectedCategory = "all";

    function filterProducts() {

        const searchText = searchInput
            ? searchInput.value.toLowerCase().trim()
            : "";

        let visibleCount = 0;

        productCards.forEach(function (card) {

            const category = card.dataset.category || "";
            const name = (card.dataset.name || "").toLowerCase();

            const categoryMatch =
                selectedCategory === "all" ||
                category === selectedCategory;

            const searchMatch = name.includes(searchText);

            if (categoryMatch && searchMatch) {

                card.style.display = "";

                visibleCount++;

            } else {

                card.style.display = "none";

            }

        });

        if (productCount) {
            productCount.textContent = visibleCount + " products";
        }

        if (noProducts) {
            noProducts.hidden = visibleCount !== 0;
        }

    }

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

    searchInput?.addEventListener("input", filterProducts);


    // =================================
    // ADD TO CART
    // =================================

    function getCart() {

        try {

            const savedCart = JSON.parse(
                localStorage.getItem("tshirtCart")
            );

            return Array.isArray(savedCart) ? savedCart : [];

        } catch (error) {

            return [];

        }

    }

    function saveCart(cart) {

        localStorage.setItem(
            "tshirtCart",
            JSON.stringify(cart)
        );

    }

    document.querySelectorAll(".quick-add").forEach(function (button) {

        button.addEventListener("click", function () {

            const card = button.closest(".tshirt-card");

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
    // INITIAL PRODUCT COUNT
    // =================================

    filterProducts();


    // =================================
    // IMAGE ERROR HANDLING
    // REPLACE BROKEN IMAGES
    // =================================

    const fallbackImage =
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85";

    document.querySelectorAll(
        ".product-image img, .promotion-image img, .brand-promotion-image img"
    ).forEach(function (img) {

        img.addEventListener("error", function () {

            if (img.dataset.fallbackApplied === "true") {
                return;
            }

            img.dataset.fallbackApplied = "true";

            img.src = fallbackImage;

            img.alt = "Men's fashion T-shirt";

        });

    });

});