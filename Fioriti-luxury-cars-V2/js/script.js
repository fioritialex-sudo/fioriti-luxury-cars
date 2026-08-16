document.addEventListener("DOMContentLoaded", () => {

    const fleetGrid = document.getElementById("fleet-grid");
    const filters = document.querySelectorAll(".fleet-filter");

    if (!fleetGrid || typeof cars === "undefined") return;

    const byId = Object.entries(cars);

    function renderFleet(category = "Tutte") {

        fleetGrid.classList.add("is-changing");

        window.setTimeout(() => {

            const filtered =
                category === "Tutte"
                    ? byId
                    : byId.filter(([, car]) => car.category === category);

            fleetGrid.innerHTML = filtered.map(([id, car], index) => `
                <article
                    class="fleet-card fleet-enter"
                    style="--card-index:${index}"
                >
                    <a
                        href="js/car.html?car=${encodeURIComponent(id)}"
                        aria-label="Scopri ${car.brand} ${car.model}"
                    >
                        <div class="fleet-card-image">

                            <img
                                src="${car.cardImage}"
                                alt="${car.brand} ${car.model}"
                                loading="lazy"
                            >

                            <span class="fleet-card-category">
                                ${car.category}
                            </span>

                            <span
                                class="fleet-card-arrow"
                                aria-hidden="true"
                            >↗</span>

                        </div>

                        <div class="fleet-card-content">

                            <p class="fleet-card-brand">
                                ${car.brand}
                            </p>

                            <h3>${car.model}</h3>

                            <p>${car.description}</p>

                            <span class="fleet-card-link">
                                Esplora la vettura
                            </span>

                        </div>
                    </a>
                </article>
            `).join("");

            fleetGrid.classList.remove("is-changing");

            /*
             * Animazione progressiva delle vetture
             */
            const cards = fleetGrid.querySelectorAll(".fleet-card");

            cards.forEach((card, index) => {

                card.style.transitionDelay = `${index * 70}ms`;

                requestAnimationFrame(() => {
                    card.classList.add("fleet-visible");
                });

            });

        }, 180);
    }

    /*
     * Filtri categorie
     */
    filters.forEach(filter => {

        filter.addEventListener("click", () => {

            filters.forEach(item =>
                item.classList.remove("is-active")
            );

            filter.classList.add("is-active");

            renderFleet(filter.dataset.category);

        });

    });

    /*
     * Caricamento iniziale
     */
    renderFleet();

});
/* =========================================================
   ANIMAZIONI PREMIUM ALLO SCROLL
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const revealElements = document.querySelectorAll(
        ".section-label, .fleet-heading, .fleet-intro, .fleet-filters, #chi-siamo > *, #contatti > *"
    );

    if (!revealElements.length) return;

    const observer = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                entry.target.classList.add("scroll-visible");

                observer.unobserve(entry.target);

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -50px 0px"
        }
    );

    revealElements.forEach(element => {
        element.classList.add("scroll-reveal");
        observer.observe(element);
    });

});