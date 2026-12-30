document.addEventListener("DOMContentLoaded", function () {

    // ==========================
    // SEARCH FUNCTIONALITY
    // ==========================

    const searchInput = document.querySelector(".hero-content input");

    if (searchInput) {
        searchInput.addEventListener("keydown", function (event) {

            if (event.key === "Enter") {
                const searchValue = searchInput.value.trim();

                if (searchValue === "") {
                    alert("Please enter a restaurant, cuisine or dish.");
                    return;
                }

                alert("Searching for: " + searchValue);
            }

        });
    }


    // ==========================
    // HEADER NAVIGATION
    // ==========================

    const navLinks = document.querySelectorAll("header ul li a");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function (event) {

            if (link.getAttribute("href") === "") {
                event.preventDefault();
            }

        });
    });


    // ==========================
    // ZOMATO INFO SECTION
    // ==========================

    const infoSection = document.querySelector(".zomato-info");
    const infoCards = document.querySelectorAll(".info-card");
    const counters = document.querySelectorAll(".counter");

    if (infoSection && infoCards.length > 0) {

        const infoObserver = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    infoCards.forEach(function (card, index) {
                        setTimeout(function () {
                            card.classList.add("show");
                        }, index * 200);
                    });

                    infoObserver.unobserve(infoSection);
                }

            });

        }, { threshold: 0.15 });

        infoObserver.observe(infoSection);
    }


    // ==========================
    // COUNTER ANIMATION
    // ==========================

    function animateCounter(counter) {

        const target = Number(counter.dataset.target);

        if (!Number.isFinite(target)) return;

        const duration = 2000;
        const startTime = performance.now();

        function updateCounter(currentTime) {

            const progress = Math.min(
                (currentTime - startTime) / duration,
                1
            );

            counter.textContent = Math.floor(
                target * progress
            ).toLocaleString("en-IN");

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }
        }

        requestAnimationFrame(updateCounter);
    }

    if (infoSection && counters.length > 0) {

        const counterObserver = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    counters.forEach(animateCounter);
                    counterObserver.unobserve(infoSection);
                }

            });

        }, { threshold: 0.3 });

        counterObserver.observe(infoSection);
    }


    // ==========================
    // ETERNAL IMAGE ANIMATION
    // ==========================

    const eternalImage = document.querySelector(".eternal-heading img.eternal");

    if (eternalImage) {

        const eternalObserver = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    eternalImage.classList.add("show");
                    eternalObserver.unobserve(eternalImage);
                }

            });

        }, { threshold: 0.1 });

        eternalObserver.observe(eternalImage);
    }


    // ==========================
    // DELIVERY PARTNERS ANIMATION
    // ==========================

    const partnerCards = document.querySelectorAll(".partner-card");

    if (partnerCards.length > 0) {

        const partnerObserver = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    const index = Array.from(partnerCards).indexOf(entry.target);

                    setTimeout(function () {
                        entry.target.classList.add("show");
                    }, index * 200);

                    partnerObserver.unobserve(entry.target);
                }

            });

        }, { threshold: 0.15 });

        partnerCards.forEach(function (card) {
            partnerObserver.observe(card);
        });
    }

});