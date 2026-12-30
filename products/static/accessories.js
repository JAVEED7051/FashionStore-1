
document.addEventListener("DOMContentLoaded", function () {

    // =========================================
    // 1. TEN-SLIDE PROMOTION SLIDER
    // =========================================

    const slides = document.querySelectorAll(".accessory-slide");
    const dots = document.querySelectorAll(".hero-dot");
    const nextButton = document.querySelector(".hero-next");
    const prevButton = document.querySelector(".hero-prev");
    const slideNumber = document.getElementById("hero-slide-number");

    let currentSlide = 0;
    let slideTimer = null;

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

        if (slideNumber) {
            slideNumber.textContent =
                String(currentSlide + 1).padStart(2, "0");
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

        // Pause autoplay while the pointer is over the slider.
        const slider = document.querySelector(".accessory-slider");

        slider?.addEventListener("mouseenter", function () {
            clearInterval(slideTimer);
        });

        slider?.addEventListener("mouseleave", startAutoSlide);

        startAutoSlide();
    }


    // =========================================
    // 2. PRODUCT FILTERS AND SEARCH
    // =========================================

    const productGrid = document.getElementById("accessory-grid");

    const productCards = Array.from(
        document.querySelectorAll(".accessory-product-card")
    );

    const filterButtons = document.querySelectorAll(".filter-button");
    const categoryLinks = document.querySelectorAll("[data-category-link]");

    const searchInput = document.getElementById("product-search");
    const sortSelect = document.getElementById("product-sort");

    const productCount = document.getElementById("product-count");
    const noProducts = document.getElementById("no-products");

    let selectedCategory = "all";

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
                return Number(a.dataset.price) -
                    Number(b.dataset.price);
            });

        } else if (sortValue === "high-low") {

            visibleProducts.sort(function (a, b) {
                return Number(b.dataset.price) -
                    Number(a.dataset.price);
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


        // UPDATE PRODUCT GRID

        productCards.forEach(function (card) {
            card.style.display = "none";
        });

        visibleProducts.forEach(function (card) {

            card.style.display = "";

            if (productGrid) {
                productGrid.appendChild(card);
            }

        });


        // PRODUCT COUNT

        if (productCount) {
            productCount.textContent =
                visibleProducts.length + " products";
        }

        if (noProducts) {
            noProducts.hidden = visibleProducts.length !== 0;
        }

    }


    // CATEGORY FILTER BUTTONS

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


    // CATEGORY IMAGE LINKS

    categoryLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            const category = link.dataset.categoryLink;

            const matchingButton = Array.from(filterButtons).find(
                function (button) {
                    return button.dataset.filter === category;
                }
            );

            if (matchingButton) {
                matchingButton.click();
            }

        });

    });


    // SEARCH PRODUCTS

    searchInput?.addEventListener("input", filterProducts);


    // SORT PRODUCTS

    sortSelect?.addEventListener("change", filterProducts);


    // =========================================
    // 3. ADD TO BAG
    // =========================================

    function getCart() {

        try {

            const savedCart = JSON.parse(
                localStorage.getItem("accessoryCart")
            );

            return Array.isArray(savedCart) ? savedCart : [];

        } catch (error) {

            return [];

        }

    }


    function saveCart(cart) {

        localStorage.setItem(
            "accessoryCart",
            JSON.stringify(cart)
        );

    }


    document.querySelectorAll(".quick-add").forEach(function (button) {

        button.addEventListener("click", function () {

            const card = button.closest(".accessory-product-card");

            if (!card) return;

            const productName = card.dataset.name || "";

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


    // =========================================
    // 4. NEWSLETTER FORM
    // =========================================

    const newsletterForm = document.getElementById(
        "accessory-newsletter-form"
    );

    newsletterForm?.addEventListener("submit", function (event) {

        event.preventDefault();

        const emailInput = newsletterForm.querySelector(
            'input[type="email"]'
        );

        if (!emailInput || !emailInput.value.trim()) {
            return;
        }

        alert("Thank you for joining our tech community!");

        newsletterForm.reset();

    });


    // =========================================
    // 5. IMAGE ERROR HANDLING
    // =========================================

    document.querySelectorAll(
        ".accessories-page img"
    ).forEach(function (img) {

        img.addEventListener("error", function () {

            img.style.display = "none";

            const parent = img.parentElement;

            if (parent) {
                parent.classList.add("image-unavailable");
            }

        });

    });


    // =========================================
    // 6. INITIAL PAGE LOAD
    // =========================================

    filterProducts();

});
