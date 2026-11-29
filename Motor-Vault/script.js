/* =========================================================
   MOTORVAULT
   Main JavaScript
========================================================= */


/* =========================================================
   VEHICLE DATABASE
========================================================= */

const defaultVehicles = [

    {
        id: 1,
        type: "car",
        brand: "Honda",
        model: "Civic Oriel",
        year: 2025,
        price: 8650000,
        mileage: 12000,
        condition: "Used",
        location: "Karachi",
        fuel: "Petrol",
        transmission: "Automatic",
        engine: "1500cc",
        luxury: false,
        featured: true,
        image: "https://images.unsplash.com/photo-1594070319944-7c0cbebb6f58?auto=format&fit=crop&w=1000&q=80",
        description: "A refined sedan offering a balanced combination of performance, comfort and everyday practicality."
    },

    {
        id: 2,
        type: "car",
        brand: "Toyota",
        model: "Corolla Altis",
        year: 2025,
        price: 6900000,
        mileage: 8000,
        condition: "Used",
        location: "Lahore",
        fuel: "Petrol",
        transmission: "Automatic",
        engine: "1800cc",
        luxury: false,
        featured: true,
        image: "https://images.unsplash.com/photo-1623869675781-80aa31012a5a?auto=format&fit=crop&w=1000&q=80",
        description: "A dependable and comfortable sedan suitable for daily driving and long-distance travel."
    },

    {
        id: 3,
        type: "car",
        brand: "Kia",
        model: "Sportage",
        year: 2024,
        price: 9500000,
        mileage: 15000,
        condition: "Used",
        location: "Islamabad",
        fuel: "Petrol",
        transmission: "Automatic",
        engine: "2000cc",
        luxury: true,
        featured: true,
        image: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&w=1000&q=80",
        description: "Modern SUV styling with a spacious cabin and premium road presence."
    },

    {
        id: 4,
        type: "car",
        brand: "BMW",
        model: "M4 Competition",
        year: 2023,
        price: 42000000,
        mileage: 11000,
        condition: "Used",
        location: "Karachi",
        fuel: "Petrol",
        transmission: "Automatic",
        engine: "3000cc",
        luxury: true,
        featured: true,
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80",
        description: "High-performance German engineering with aggressive styling and exceptional driving dynamics."
    },

    {
        id: 5,
        type: "car",
        brand: "Mercedes",
        model: "C-Class",
        year: 2024,
        price: 32000000,
        mileage: 9000,
        condition: "Used",
        location: "Lahore",
        fuel: "Petrol",
        transmission: "Automatic",
        engine: "1500cc",
        luxury: true,
        featured: false,
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=80",
        description: "Elegant luxury sedan combining comfort, technology and refined German design."
    },

    {
        id: 6,
        type: "bike",
        brand: "Yamaha",
        model: "YBR 125",
        year: 2025,
        price: 485000,
        mileage: 5000,
        condition: "Used",
        location: "Karachi",
        fuel: "Petrol",
        transmission: "Manual",
        engine: "125cc",
        luxury: false,
        featured: true,
        image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1000&q=80",
        description: "A practical motorcycle known for its comfortable riding position and dependable performance."
    },

    {
        id: 7,
        type: "bike",
        brand: "BMW",
        model: "S1000RR",
        year: 2024,
        price: 7800000,
        mileage: 4500,
        condition: "Used",
        location: "Islamabad",
        fuel: "Petrol",
        transmission: "Manual",
        engine: "999cc",
        luxury: true,
        superbike: true,
        featured: true,
        image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1000&q=80",
        description: "A superbike engineered for extreme performance, precision and high-speed riding."
    },

    {
        id: 8,
        type: "bike",
        brand: "Kawasaki",
        model: "Ninja ZX-10R",
        year: 2023,
        price: 6900000,
        mileage: 7000,
        condition: "Used",
        location: "Lahore",
        fuel: "Petrol",
        transmission: "Manual",
        engine: "998cc",
        luxury: true,
        superbike: true,
        featured: true,
        image: "https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=1000&q=80",
        description: "A serious litre-class superbike designed around speed, agility and track-inspired performance."
    },

    {
        id: 9,
        type: "bike",
        brand: "Honda",
        model: "CB 150F",
        year: 2025,
        price: 590000,
        mileage: 3000,
        condition: "New",
        location: "Rawalpindi",
        fuel: "Petrol",
        transmission: "Manual",
        engine: "150cc",
        luxury: false,
        featured: false,
        image: "https://images.unsplash.com/photo-1622185135505-2d795003994a?auto=format&fit=crop&w=1000&q=80",
        description: "A practical and stylish motorcycle designed for everyday Pakistani roads."
    },

    {
        id: 10,
        type: "bike",
        brand: "Yamaha",
        model: "MT-07",
        year: 2024,
        price: 3600000,
        mileage: 6500,
        condition: "Used",
        location: "Karachi",
        fuel: "Petrol",
        transmission: "Manual",
        engine: "689cc",
        luxury: true,
        featured: false,
        image: "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=1000&q=80",
        description: "A muscular middleweight motorcycle offering exciting performance and everyday usability."
    },

    {
        id: 11,
        type: "car",
        brand: "Suzuki",
        model: "Swift GLX",
        year: 2025,
        price: 4300000,
        mileage: 6000,
        condition: "Used",
        location: "Faisalabad",
        fuel: "Petrol",
        transmission: "Automatic",
        engine: "1200cc",
        luxury: false,
        featured: false,
        image: "https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&w=1000&q=80",
        description: "Compact, efficient and easy to drive, making it a practical urban vehicle."
    },

    {
        id: 12,
        type: "car",
        brand: "Toyota",
        model: "Land Cruiser",
        year: 2022,
        price: 58000000,
        mileage: 28000,
        condition: "Used",
        location: "Islamabad",
        fuel: "Petrol",
        transmission: "Automatic",
        engine: "3500cc",
        luxury: true,
        featured: true,
        image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=80",
        description: "A legendary luxury SUV built for comfort, presence and demanding terrain."
    }

];


/* =========================================================
   LOCAL STORAGE
========================================================= */

/* Saved data keeps only the listings users added themselves.
   The built-in vehicles always come from defaultVehicles, so
   fixes to them (images, new fields) reach returning visitors. */

const defaultIds =
    new Set(defaultVehicles.map(vehicle => vehicle.id));

const savedVehicles =
    JSON.parse(localStorage.getItem("motorvaultVehicles")) || [];

let vehicles = [
    ...savedVehicles.filter(vehicle => !defaultIds.has(vehicle.id)),
    ...defaultVehicles
];

let favorites =
    JSON.parse(localStorage.getItem("motorvaultFavorites")) ||
    [];

let compareList =
    JSON.parse(localStorage.getItem("motorvaultCompare")) ||
    [];


/* =========================================================
   DOM ELEMENTS
========================================================= */

const vehicleGrid = document.getElementById("vehicleGrid");

const resultCount = document.getElementById("resultCount");

const emptyState = document.getElementById("emptyState");

const filterType = document.getElementById("filterType");

const filterBrand = document.getElementById("filterBrand");

const filterCondition = document.getElementById("filterCondition");

const filterLocation = document.getElementById("filterLocation");

const filterPrice = document.getElementById("filterPrice");

const sortVehicles = document.getElementById("sortVehicles");

const clearFilters = document.getElementById("clearFilters");

const vehicleModal = document.getElementById("vehicleModal");

const modalContent = document.getElementById("modalContent");

const modalClose = document.getElementById("modalClose");

const favoritesModal = document.getElementById("favoritesModal");

const favoritesContent =
    document.getElementById("favoritesContent");

const favoritesClose =
    document.getElementById("favoritesClose");

const favoriteCount =
    document.getElementById("favoriteCount");

const toast =
    document.getElementById("toast");


/* =========================================================
   SAVE DATA
========================================================= */

function saveVehicles() {

    // only user-added listings are stored; defaults come from the code

    localStorage.setItem(
        "motorvaultVehicles",
        JSON.stringify(
            vehicles.filter(vehicle => !defaultIds.has(vehicle.id))
        )
    );

}


function saveFavorites() {

    localStorage.setItem(
        "motorvaultFavorites",
        JSON.stringify(favorites)
    );

}


function saveCompare() {

    localStorage.setItem(
        "motorvaultCompare",
        JSON.stringify(compareList)
    );

}


/* =========================================================
   FORMAT PRICE
========================================================= */

function formatPrice(price) {

    return "PKR " + Number(price).toLocaleString("en-PK");

}


/* =========================================================
   FORMAT NUMBER
========================================================= */

function formatNumber(number) {

    return Number(number).toLocaleString("en-PK");

}


/* =========================================================
   ESCAPE USER TEXT
   Listings typed into the sell form are shown with
   innerHTML, so their text is escaped first.
========================================================= */

function escapeHTML(value) {

    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

}


function escapeVehicle(vehicle) {

    const safe = { ...vehicle };

    Object.keys(safe).forEach(key => {

        if (typeof safe[key] === "string") {

            safe[key] = escapeHTML(safe[key]);

        }

    });

    return safe;

}


/* =========================================================
   CURRENT VIEW
   Remembers what the grid is showing (filters, hero search,
   luxury or super bikes) so favourite / compare clicks
   redraw the same list instead of resetting it.
========================================================= */

let currentView = () => applyFilters();


function refreshVehicles() {

    currentView();

}


/* =========================================================
   RENDER VEHICLES
========================================================= */

function renderVehicles(list = vehicles) {

    vehicleGrid.innerHTML = "";

    resultCount.textContent =
        `${list.length} vehicle${list.length !== 1 ? "s" : ""}`;


    if (list.length === 0) {

        emptyState.classList.add("show");

        return;

    }


    emptyState.classList.remove("show");


    list.forEach(rawVehicle => {

        const vehicle = escapeVehicle(rawVehicle);

        const isFavorite =
            favorites.includes(vehicle.id);

        const isCompared =
            compareList.includes(vehicle.id);


        const card = document.createElement("article");

        card.className = "vehicle-card reveal visible";


        card.innerHTML = `

            <div class="vehicle-image">

                <img
                    src="${vehicle.image}"
                    alt="${vehicle.brand} ${vehicle.model}"
                >

                ${vehicle.featured ? `
                    <div class="vehicle-badge">
                        FEATURED
                    </div>
                ` : ""}

                <div class="vehicle-actions">

                    <button
                        class="${isFavorite ? "active" : ""}"
                        onclick="toggleFavorite(${vehicle.id})"
                        title="Save vehicle"
                        aria-label="${isFavorite ? "Remove from" : "Add to"} favourites"
                        aria-pressed="${isFavorite}"
                    >
                        ${isFavorite ? "♥" : "♡"}
                    </button>

                    <button
                        class="${isCompared ? "active" : ""}"
                        onclick="toggleCompare(${vehicle.id})"
                        title="Compare vehicle"
                        aria-label="${isCompared ? "Remove from" : "Add to"} comparison"
                        aria-pressed="${isCompared}"
                    >
                        ⇄
                    </button>

                </div>

            </div>


            <div class="vehicle-content">

                <div class="vehicle-brand">
                    ${vehicle.brand}
                </div>

                <h3 class="vehicle-title">
                    ${vehicle.model}
                </h3>

                <span class="vehicle-year">
                    ${vehicle.year} • ${vehicle.condition}
                </span>

                <div class="vehicle-price">
                    ${formatPrice(vehicle.price)}
                </div>


                <div class="vehicle-specs">

                    <span>
                        ${vehicle.engine}
                    </span>

                    <span>
                        ${vehicle.transmission}
                    </span>

                    <span>
                        ${formatNumber(vehicle.mileage)} KM
                    </span>

                </div>


                <div class="vehicle-footer">

                    <span class="vehicle-location">
                        ${vehicle.location}, Pakistan
                    </span>

                    <button
                        class="details-btn"
                        onclick="openVehicleModal(${vehicle.id})"
                    >
                        VIEW DETAILS →
                    </button>

                </div>

            </div>

        `;


        vehicleGrid.appendChild(card);

    });

}


/* =========================================================
   FILTER VEHICLES
========================================================= */

function applyFilters() {

    currentView = () => applyFilters();

    let filtered = [...vehicles];


    const type =
        filterType.value;

    const brand =
        filterBrand.value;

    const condition =
        filterCondition.value;

    const location =
        filterLocation.value;

    const maximumPrice =
        Number(filterPrice.value);


    if (type !== "all") {

        filtered =
            filtered.filter(
                vehicle => vehicle.type === type
            );

    }


    if (brand !== "all") {

        filtered =
            filtered.filter(
                vehicle => vehicle.brand === brand
            );

    }


    if (condition !== "all") {

        filtered =
            filtered.filter(
                vehicle => vehicle.condition === condition
            );

    }


    if (location !== "all") {

        filtered =
            filtered.filter(
                vehicle => vehicle.location === location
            );

    }


    if (maximumPrice > 0) {

        filtered =
            filtered.filter(
                vehicle => vehicle.price <= maximumPrice
            );

    }


    switch (sortVehicles.value) {

        case "priceLow":

            filtered.sort(
                (a, b) => a.price - b.price
            );

            break;


        case "priceHigh":

            filtered.sort(
                (a, b) => b.price - a.price
            );

            break;


        case "newest":

            filtered.sort(
                (a, b) => b.year - a.year
            );

            break;


        case "mileage":

            filtered.sort(
                (a, b) => a.mileage - b.mileage
            );

            break;


        case "featured":

            filtered.sort(
                (a, b) =>
                    Number(b.featured) -
                    Number(a.featured)
            );

            break;

    }


    renderVehicles(filtered);

}


/* =========================================================
   SEARCH
========================================================= */

function performHeroSearch() {

    const search =
        document
            .getElementById("heroSearch")
            .value
            .toLowerCase()
            .trim();


    const type =
        document.getElementById("heroType").value;


    const location =
        document.getElementById("heroLocation").value;


    filterType.value =
        type;


    filterLocation.value =
        location;


    const searchResults = () =>
        vehicles.filter(vehicle => {

            const matchesSearch =
                !search ||

                vehicle.brand
                    .toLowerCase()
                    .includes(search) ||

                vehicle.model
                    .toLowerCase()
                    .includes(search) ||

                vehicle.engine
                    .toLowerCase()
                    .includes(search);


            const matchesType =
                type === "all" ||
                vehicle.type === type;


            const matchesLocation =
                location === "all" ||
                vehicle.location === location;


            return (
                matchesSearch &&
                matchesType &&
                matchesLocation
            );

        });


    currentView = () => renderVehicles(searchResults());

    currentView();


    document
        .getElementById("vehicles")
        .scrollIntoView({
            behavior: "smooth"
        });

}


/* =========================================================
   CATEGORY FILTERS
========================================================= */

function filterCategory(type) {

    filterType.value = type;

    filterBrand.value = "all";

    filterCondition.value = "all";

    filterLocation.value = "all";

    filterPrice.value = "";

    sortVehicles.value = "featured";

    applyFilters();

    document
        .getElementById("vehicles")
        .scrollIntoView({
            behavior: "smooth"
        });

}


function filterLuxury() {

    currentView = () =>
        renderVehicles(
            vehicles.filter(
                vehicle => vehicle.luxury
            )
        );

    currentView();

    document
        .getElementById("vehicles")
        .scrollIntoView({
            behavior: "smooth"
        });

}


function filterSuperBikes() {

    currentView = () =>
        renderVehicles(
            vehicles.filter(vehicle =>
                vehicle.type === "bike" &&
                vehicle.superbike
            )
        );

    currentView();

    document
        .getElementById("vehicles")
        .scrollIntoView({
            behavior: "smooth"
        });

}


/* =========================================================
   RESET FILTERS
========================================================= */

function resetFilters() {

    filterType.value = "all";

    filterBrand.value = "all";

    filterCondition.value = "all";

    filterLocation.value = "all";

    filterPrice.value = "";

    sortVehicles.value = "featured";

    document.getElementById("heroSearch").value = "";

    applyFilters();

}


/* =========================================================
   FAVORITES
========================================================= */

function toggleFavorite(id) {

    if (favorites.includes(id)) {

        favorites =
            favorites.filter(
                favoriteId => favoriteId !== id
            );

        showToast(
            "Vehicle Removed",
            "Vehicle was removed from favourites."
        );

    } else {

        favorites.push(id);

        showToast(
            "Vehicle Saved",
            "Vehicle was added to your favourites."
        );

    }


    saveFavorites();

    updateFavoriteCount();

    refreshVehicles();


    // keep open modals in sync with the new favourite state

    if (favoritesModal.classList.contains("active")) {

        renderFavorites();

    }


    if (
        vehicleModal.classList.contains("active") &&
        openVehicleId === id
    ) {

        openVehicleModal(id);

    }

}


function updateFavoriteCount() {

    favoriteCount.textContent =
        favorites.length;

}


/* =========================================================
   FAVORITES MODAL
========================================================= */

function openFavorites() {

    favoritesModal.classList.add("active");

    document.body.classList.add("modal-open");

    renderFavorites();

}


function closeFavorites() {

    favoritesModal.classList.remove("active");

    unlockScrollIfNoModal();

}


// page scroll stays locked while any modal is still open

function unlockScrollIfNoModal() {

    if (!document.querySelector(".modal-overlay.active")) {

        document.body.classList.remove("modal-open");

    }

}


function renderFavorites() {

    const favoriteVehicles =
        vehicles.filter(vehicle =>
            favorites.includes(vehicle.id)
        );


    if (favoriteVehicles.length === 0) {

        favoritesContent.innerHTML = `

            <div class="compare-empty">

                <div class="compare-icon">
                    ♡
                </div>

                <h3>
                    No saved vehicles
                </h3>

                <p>
                    Save vehicles from the marketplace
                    to see them here.
                </p>

                <a
                    href="#vehicles"
                    class="btn btn-outline"
                    onclick="closeFavorites()"
                >
                    Browse Vehicles
                </a>

            </div>

        `;

        return;

    }


    favoritesContent.innerHTML = `
        <div class="favorite-list">
            ${favoriteVehicles.map(vehicle =>
                createFavoriteCard(vehicle)
            ).join("")}
        </div>
    `;

}


function createFavoriteCard(rawVehicle) {

    const vehicle = escapeVehicle(rawVehicle);

    return `

        <article class="vehicle-card">

            <div class="vehicle-image">

                <img
                    src="${vehicle.image}"
                    alt="${vehicle.brand} ${vehicle.model}"
                >

            </div>

            <div class="vehicle-content">

                <div class="vehicle-brand">
                    ${vehicle.brand}
                </div>

                <h3 class="vehicle-title">
                    ${vehicle.model}
                </h3>

                <div class="vehicle-price">
                    ${formatPrice(vehicle.price)}
                </div>

                <button
                    class="btn btn-outline"
                    onclick="openVehicleModal(${vehicle.id})"
                >
                    View Details
                </button>

            </div>

        </article>

    `;

}


/* =========================================================
   COMPARE
========================================================= */

function toggleCompare(id) {

    if (compareList.includes(id)) {

        compareList =
            compareList.filter(
                vehicleId => vehicleId !== id
            );

        showToast(
            "Removed",
            "Vehicle removed from comparison."
        );

    } else {

        if (compareList.length >= 3) {

            showToast(
                "Comparison Full",
                "You can compare up to 3 vehicles."
            );

            return;

        }


        compareList.push(id);

        showToast(
            "Added to Compare",
            "Vehicle added to comparison."
        );

    }


    saveCompare();

    refreshVehicles();

    renderCompare();

}


/* =========================================================
   RENDER COMPARE
========================================================= */

function renderCompare() {

    const wrapper =
        document.getElementById("compareWrapper");


    if (compareList.length === 0) {

        wrapper.innerHTML = `

            <div class="compare-empty">

                <div class="compare-icon">
                    +
                </div>

                <h3>
                    Add vehicles to compare
                </h3>

                <p>
                    Use the Compare button on any vehicle listing.
                </p>

                <a
                    href="#vehicles"
                    class="btn btn-outline"
                >
                    Browse Vehicles
                </a>

            </div>

        `;

        return;

    }


    const compareVehicles =
        vehicles
            .filter(vehicle =>
                compareList.includes(vehicle.id)
            )
            .map(escapeVehicle);


    const rows = [

        ["Price", vehicle =>
            formatPrice(vehicle.price)
        ],

        ["Year", vehicle =>
            vehicle.year
        ],

        ["Condition", vehicle =>
            vehicle.condition
        ],

        ["Mileage", vehicle =>
            formatNumber(vehicle.mileage) + " KM"
        ],

        ["Engine", vehicle =>
            vehicle.engine
        ],

        ["Fuel", vehicle =>
            vehicle.fuel
        ],

        ["Transmission", vehicle =>
            vehicle.transmission
        ],

        ["Location", vehicle =>
            vehicle.location
        ]

    ];


    wrapper.innerHTML = `

        <div class="compare-table">

            <table>

                <thead>

                    <tr>

                        <th>Specification</th>

                        ${compareVehicles.map(vehicle => `

                            <th>

                                <div class="compare-vehicle-head">

                                    ${vehicle.brand}
                                    ${vehicle.model}

                                </div>

                                <button
                                    class="clear-filters"
                                    onclick="toggleCompare(${vehicle.id})"
                                >
                                    Remove
                                </button>

                            </th>

                        `).join("")}

                    </tr>

                </thead>


                <tbody>

                    ${rows.map(row => `

                        <tr>

                            <td>
                                ${row[0]}
                            </td>

                            ${compareVehicles.map(vehicle => `

                                <td>
                                    ${row[1](vehicle)}
                                </td>

                            `).join("")}

                        </tr>

                    `).join("")}

                </tbody>

            </table>

        </div>

    `;

}


/* =========================================================
   VEHICLE MODAL
========================================================= */

let openVehicleId = null;


function openVehicleModal(id) {

    const rawVehicle =
        vehicles.find(
            item => item.id === id
        );


    if (!rawVehicle) return;


    const vehicle = escapeVehicle(rawVehicle);

    openVehicleId = id;


    modalContent.innerHTML = `

        <div class="modal-vehicle-grid">

            <div class="modal-vehicle-image">

                <img
                    src="${vehicle.image}"
                    alt="${vehicle.brand} ${vehicle.model}"
                >

            </div>


            <div class="modal-vehicle-info">

                <div class="vehicle-brand">
                    ${vehicle.brand}
                </div>

                <h2>
                    ${vehicle.model}
                </h2>

                <span class="vehicle-year">
                    ${vehicle.year} • ${vehicle.condition}
                </span>

                <div class="modal-price">
                    ${formatPrice(vehicle.price)}
                </div>


                <div class="modal-spec-list">

                    <div>
                        <span>Engine</span>
                        <strong>${vehicle.engine}</strong>
                    </div>

                    <div>
                        <span>Fuel</span>
                        <strong>${vehicle.fuel}</strong>
                    </div>

                    <div>
                        <span>Transmission</span>
                        <strong>${vehicle.transmission}</strong>
                    </div>

                    <div>
                        <span>Mileage</span>
                        <strong>${formatNumber(vehicle.mileage)} KM</strong>
                    </div>

                    <div>
                        <span>Location</span>
                        <strong>${vehicle.location}</strong>
                    </div>

                    <div>
                        <span>Type</span>
                        <strong>${vehicle.type.toUpperCase()}</strong>
                    </div>

                </div>


                <p class="modal-description">
                    ${vehicle.description}
                </p>


                <div class="modal-actions">

                    <a
                        href="tel:+923001234567"
                        class="btn btn-primary"
                    >
                        Contact Seller
                    </a>

                    <button
                        class="btn btn-outline"
                        onclick="toggleFavorite(${vehicle.id})"
                    >
                        ${favorites.includes(vehicle.id)
                            ? "Saved"
                            : "Save Vehicle"}
                    </button>

                </div>

            </div>

        </div>

    `;


    vehicleModal.classList.add("active");

    document.body.classList.add("modal-open");

}


function closeVehicleModal() {

    vehicleModal.classList.remove("active");

    openVehicleId = null;

    unlockScrollIfNoModal();

}


/* =========================================================
   PRICE GUIDE
========================================================= */

const priceData = {

    car: [

        {
            vehicle: "Honda Civic",
            year: 2025,
            variant: "Oriel",
            condition: "New / Used",
            price: 8500000
        },

        {
            vehicle: "Toyota Corolla",
            year: 2025,
            variant: "Altis Grande",
            condition: "New / Used",
            price: 6200000
        },

        {
            vehicle: "Kia Sportage",
            year: 2025,
            variant: "AWD",
            condition: "New / Used",
            price: 9500000
        },

        {
            vehicle: "Suzuki Swift",
            year: 2025,
            variant: "GLX",
            condition: "New / Used",
            price: 4300000
        },

        {
            vehicle: "Toyota Land Cruiser",
            year: 2024,
            variant: "ZX",
            condition: "Used",
            price: 58000000
        }

    ],


    bike: [

        {
            vehicle: "Honda CB 150F",
            year: 2025,
            variant: "Standard",
            condition: "New / Used",
            price: 590000
        },

        {
            vehicle: "Yamaha YBR 125",
            year: 2025,
            variant: "Standard",
            condition: "New / Used",
            price: 485000
        },

        {
            vehicle: "BMW S1000RR",
            year: 2024,
            variant: "Standard",
            condition: "Used",
            price: 7800000
        },

        {
            vehicle: "Kawasaki ZX-10R",
            year: 2023,
            variant: "ABS",
            condition: "Used",
            price: 6900000
        },

        {
            vehicle: "Yamaha MT-07",
            year: 2024,
            variant: "Standard",
            condition: "Used",
            price: 3600000
        }

    ]

};


function renderPriceTable(type = "car") {

    const table =
        document.getElementById("priceTable");


    table.innerHTML =
        priceData[type].map(item => `

            <tr>

                <td>
                    ${item.vehicle}
                </td>

                <td>
                    ${item.year}
                </td>

                <td>
                    ${item.variant}
                </td>

                <td>
                    ${item.condition}
                </td>

                <td>
                    ${formatPrice(item.price)}
                </td>

            </tr>

        `).join("");

}


/* =========================================================
   SELL VEHICLE
========================================================= */

document
    .getElementById("vehicleForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();


        const newVehicle = {

            id: Date.now(),

            type:
                document.getElementById("sellType").value,

            brand:
                document.getElementById("sellBrand").value.trim(),

            model:
                document.getElementById("sellModel").value.trim(),

            year:
                Number(
                    document.getElementById("sellYear").value
                ),

            price:
                Number(
                    document.getElementById("sellPrice").value
                ),

            mileage:
                Number(
                    document.getElementById("sellMileage").value
                ),

            condition:
                document.getElementById("sellCondition").value,

            location:
                document.getElementById("sellLocation").value,

            fuel:
                document.getElementById("sellFuel").value,

            transmission:
                document.getElementById("sellTransmission").value,

            engine:
                "Not specified",

            luxury: false,

            featured: false,

            image:
                document.getElementById("sellType").value === "bike"

                    ?

                    "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1000&q=80"

                    :

                    "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80",

            description:
                document
                    .getElementById("sellDescription")
                    .value
                    .trim()

        };


        vehicles.unshift(newVehicle);

        saveVehicles();


        this.reset();


        showToast(
            "Listing Published",
            "Your vehicle has been added to the marketplace."
        );


        applyFilters();


        document
            .getElementById("vehicles")
            .scrollIntoView({
                behavior: "smooth"
            });

    });


/* =========================================================
   CONTACT FORM
========================================================= */

document
    .getElementById("contactForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();


        const name =
            document
                .getElementById("contactName")
                .value
                .trim();


        const email =
            document
                .getElementById("contactEmail")
                .value
                .trim();


        const message =
            document
                .getElementById("contactMessage")
                .value
                .trim();


        if (!name || !email || !message) {

            showToast(
                "Missing Information",
                "Please complete the required fields."
            );

            return;

        }


        const messages =
            JSON.parse(
                localStorage.getItem("motorvaultMessages")
            ) || [];


        messages.push({

            id: Date.now(),

            name,

            email,

            phone:
                document
                    .getElementById("contactPhone")
                    .value,

            subject:
                document
                    .getElementById("contactSubject")
                    .value,

            message,

            date:
                new Date().toISOString()

        });


        localStorage.setItem(
            "motorvaultMessages",
            JSON.stringify(messages)
        );


        this.reset();


        showToast(
            "Message Sent",
            "Thank you. Your message has been recorded."
        );

    });


/* =========================================================
   TOAST
========================================================= */

let toastTimer;


function showToast(title, message) {

    document.getElementById("toastTitle").textContent =
        title;

    document.getElementById("toastMessage").textContent =
        message;


    toast.classList.add("show");


    clearTimeout(toastTimer);


    toastTimer =
        setTimeout(() => {

            toast.classList.remove("show");

        }, 3500);

}


/* =========================================================
   SIDEBAR
========================================================= */

const menuBtn =
    document.getElementById("menuBtn");

const sidebar =
    document.getElementById("sidebar");

const sidebarOverlay =
    document.getElementById("sidebarOverlay");

const sidebarClose =
    document.getElementById("sidebarClose");


function openSidebar() {

    sidebar.classList.add("active");

    sidebarOverlay.classList.add("active");

}


function closeSidebar() {

    sidebar.classList.remove("active");

    sidebarOverlay.classList.remove("active");

}


menuBtn.addEventListener(
    "click",
    openSidebar
);


sidebarClose.addEventListener(
    "click",
    closeSidebar
);


sidebarOverlay.addEventListener(
    "click",
    closeSidebar
);


document
    .querySelectorAll(".sidebar-links a")
    .forEach(link => {

        link.addEventListener(
            "click",
            closeSidebar
        );

    });


/* =========================================================
   HEADER SCROLL
========================================================= */

const header =
    document.getElementById("header");


window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});


/* =========================================================
   ACTIVE NAVIGATION
========================================================= */

const sections =
    document.querySelectorAll("section[id]");

const navLinks =
    document.querySelectorAll(".nav-link");


window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 160;

        if (
            window.scrollY >= sectionTop
        ) {

            current =
                section.getAttribute("id");

        }

    });


    navLinks.forEach(link => {

        link.classList.remove("active");


        if (
            link.getAttribute("href") ===
            `#${current}`
        ) {

            link.classList.add("active");

        }

    });

});


/* =========================================================
   REVEAL ANIMATIONS
========================================================= */

const revealObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },

        {
            threshold: .12
        }
    );


document
    .querySelectorAll(".reveal")
    .forEach(element => {

        revealObserver.observe(element);

    });


/* =========================================================
   STATISTICS COUNTERS
========================================================= */

const stats =
    document.querySelectorAll(
        ".stat strong"
    );


const statsObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting)
                    return;


                const element =
                    entry.target;

                const target =
                    Number(
                        element.dataset.target
                    );


                let current = 0;

                const increment =
                    Math.max(
                        1,
                        Math.floor(target / 80)
                    );


                const counter =
                    setInterval(() => {

                        current += increment;


                        if (current >= target) {

                            current = target;

                            clearInterval(counter);

                        }


                        element.textContent =
                            current.toLocaleString() +
                            "+";

                    }, 20);


                statsObserver.unobserve(element);

            });

        },

        {
            threshold: .5
        }
    );


stats.forEach(stat =>
    statsObserver.observe(stat)
);


/* =========================================================
   EVENT LISTENERS
========================================================= */

[
    filterType,
    filterBrand,
    filterCondition,
    filterLocation,
    filterPrice,
    sortVehicles

].forEach(element => {

    element.addEventListener(
        "input",
        applyFilters
    );

    element.addEventListener(
        "change",
        applyFilters
    );

});


clearFilters.addEventListener(
    "click",
    resetFilters
);


document
    .getElementById("heroSearchBtn")
    .addEventListener(
        "click",
        performHeroSearch
    );


document
    .getElementById("heroSearch")
    .addEventListener(
        "keydown",
        event => {

            if (event.key === "Enter") {

                performHeroSearch();

            }

        }
    );


document
    .getElementById("favoriteNavBtn")
    .addEventListener(
        "click",
        openFavorites
    );


modalClose.addEventListener(
    "click",
    closeVehicleModal
);


favoritesClose.addEventListener(
    "click",
    closeFavorites
);


vehicleModal.addEventListener(
    "click",
    event => {

        if (
            event.target === vehicleModal
        ) {

            closeVehicleModal();

        }

    }
);


favoritesModal.addEventListener(
    "click",
    event => {

        if (
            event.target === favoritesModal
        ) {

            closeFavorites();

        }

    }
);


/* Escape closes the top-most open layer */

document.addEventListener(
    "keydown",
    event => {

        if (event.key !== "Escape") return;


        if (vehicleModal.classList.contains("active")) {

            closeVehicleModal();

        } else if (favoritesModal.classList.contains("active")) {

            closeFavorites();

        } else if (sidebar.classList.contains("active")) {

            closeSidebar();

        }

    }
);


/* =========================================================
   PRICE TABS
========================================================= */

document
    .querySelectorAll(".price-tab")
    .forEach(tab => {

        tab.addEventListener(
            "click",
            () => {

                document
                    .querySelectorAll(".price-tab")
                    .forEach(item =>
                        item.classList.remove("active")
                    );


                tab.classList.add("active");


                renderPriceTable(
                    tab.dataset.priceType
                );

            }
        );

    });


/* =========================================================
   INITIALIZE
========================================================= */

function initialize() {

    renderVehicles();

    renderPriceTable("car");

    updateFavoriteCount();

    renderCompare();

}


initialize();


/* =========================================================
   PAGE LOADER
========================================================= */

window.addEventListener(
    "load",
    () => {

        setTimeout(() => {

            document
                .getElementById("pageLoader")
                .classList.add("hide");

        }, 900);

    }
);