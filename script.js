
const mond = document.querySelector(".mond");
const heroText = document.querySelector(".hero-text");
const hero = document.querySelector(".hero");

const reduzierteBewegung = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

function scrollAnimation() {

    if (!mond || !heroText || !hero) {
        return;
    }

    if (reduzierteBewegung.matches) {
        mond.style.transform = "";
        mond.style.opacity = "";
        heroText.style.transform = "";
        heroText.style.opacity = "";
        return;
    }

    const scrollPosition = window.scrollY;
    const distanz = hero.offsetHeight * 0.75;

    mond.style.transform =
        `translateY(${scrollPosition * 0.45}px)`;

    mond.style.opacity =
        Math.max(0, 1 - scrollPosition / distanz);

    heroText.style.transform =
        `translateY(${scrollPosition * 0.2}px)`;

    heroText.style.opacity =
        Math.max(0, 1 - scrollPosition / distanz);
}

window.addEventListener("scroll", scrollAnimation, {
    passive: true
});

window.addEventListener("resize", scrollAnimation);

reduzierteBewegung.addEventListener(
    "change", scrollAnimation
);

scrollAnimation();

const elemente = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window &&
    !reduzierteBewegung.matches) {

    document.body.classList.add("js-animation");

    const observer = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.15
        }
    );

    elemente.forEach((element) => {
        observer.observe(element);
    });
}

const mapElement = document.getElementById("map");

if (mapElement && typeof maplibregl !== "undefined") {

    const standort = [11.39233, 47.26056];

    const map = new maplibregl.Map({

        container: "map",

        style: "https://tiles.openfreemap.org/styles/fiord",

        center: standort,

        zoom: 14.1,

        pitch: 0,

        bearing: 0,

        scrollZoom: false,

        dragRotate: false

    });

    map.touchZoomRotate.disableRotation();

    map.addControl(
        new maplibregl.FullscreenControl(),
        "top-right"
    );

    const marker = document.createElement("div");

    marker.className = "moschee-marker";

    marker.innerHTML = `
        <div class="moschee-symbol">🕌</div>
        <div class="moschee-beschriftung">
            Islamisches Zentrum Tirol
        </div>
    `;

    const popup = new maplibregl.Popup({
        offset: 30
    }).setHTML(`

        <strong>Islamisches Zentrum Tirol</strong>

        <br>

        Andreas-Hofer-Straße 17a

        <br>

        6020 Innsbruck

        <br><br>

        <a href="https://www.google.com/maps/search/?api=1&query=Andreas-Hofer-Straße+17a+Innsbruck"
           target="_blank"
           rel="noopener noreferrer">

            In Google Maps öffnen ↗

        </a>
    `);

 new maplibregl.Marker({
    element: marker,
    anchor: "center"
})
.setLngLat(standort)
.addTo(map);

marker.addEventListener("click", () => {
    window.open(
        "https://www.google.com/maps/search/?api=1&query=Andreas-Hofer-Straße+17a+Innsbruck",
        "_blank",
        "noopener,noreferrer"
    );
});

} else if (mapElement) {

    mapElement.textContent =
        "Die Karte konnte nicht geladen werden.";

}

const pageHero = document.querySelector(".page-hero");

if (pageHero) {

    pageHero.insertAdjacentHTML("beforeend", `
        <svg class="seiten-mond"
             viewBox="390 0 280 350"
             aria-hidden="true">

            <defs>
                <linearGradient id="seiten-gold">
                    <stop offset="0%" stop-color="#ffe8b1"/>
                    <stop offset="50%" stop-color="#d6b77c"/>
                    <stop offset="100%" stop-color="#ac803b"/>
                </linearGradient>
            </defs>

            <path
                d="M473 53 C580 10 669 108 637 212
                   C608 310 482 340 422 245
                   C497 305 585 259 605 190
                   C626 112 551 43 473 53 Z"
                fill="url(#seiten-gold)"
            />

            <line
                x1="473"
                y1="53"
                x2="473"
                y2="120"
                stroke="#d6b77c"
                stroke-width="1.1"
            />

            <path
                d="M473 120 L478 135 L494 135
                   L481 145 L486 160 L473 151
                   L460 160 L465 145 L452 135
                   L468 135 Z"
                fill="url(#seiten-gold)"
            />

        </svg>
    `);

    const seitenMond = pageHero.querySelector(".seiten-mond");

    function seitenScrollAnimation() {

        if (reduzierteBewegung.matches) {
            seitenMond.style.transform = "";
            seitenMond.style.opacity = "";
            return;
        }

        const scrollPosition = window.scrollY;
        const distanz = pageHero.offsetHeight * 0.75;

        seitenMond.style.transform =
            `translateY(${scrollPosition * 0.45}px)`;

        seitenMond.style.opacity =
            Math.max(0, 1 - scrollPosition / distanz);
    }

    window.addEventListener("scroll", seitenScrollAnimation, {
        passive: true
    });

    window.addEventListener("resize", seitenScrollAnimation);

    reduzierteBewegung.addEventListener(
        "change", seitenScrollAnimation
    );

    seitenScrollAnimation();
}
