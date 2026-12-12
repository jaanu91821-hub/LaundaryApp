// =========================================
// THUNDER DRY - HOME.JS
// MOCK DATA - NO BACKEND OR DATABASE
// =========================================

const mockServices = [
    {
        id: 1,
        name: "Wash & Fold",
        description: "Clothes washed, dried and neatly folded.",
        price: 99,
        image: "../media/services/washandfold.png"
    },
    {
        id: 2,
        name: "Dry Cleaning",
        description: "Professional care for delicate garments.",
        price: 199,
        image: "../media/services/dryclean.png"
    },
    {
        id: 3,
        name: "Wash & Iron",
        description: "Freshly washed and perfectly ironed clothes.",
        price: 149,
        image: "../media/services/washandiron.jpg"
    },
    {
        id: 4,
        name: "Shoe Cleaning",
        description: "Keep your favourite shoes clean and fresh.",
        price: 129,
        image: "../media/services/shoe.jpg"
    },
    {
        id: 5,
        name: "Curtain Cleaning",
        description: "Cleaning care for your home curtains.",
        price: 179,
        image: "../media/services/curtain.jpg"
    },
    {
        id: 6,
        name: "Carpet Cleaning",
        description: "Deep cleaning for carpets and rugs.",
        price: 249,
        image: "../media/services/carpet.jpg"
    },
    {
        id: 7,
        name: "Stain Removal",
        description: "Special care for stubborn clothing stains.",
        price: 79,
        image: "../media/services/stainremove.jpg"
    },
    {
        id: 8,
        name: "Steam Ironing",
        description: "Professional steam ironing for your clothes.",
        price: 59,
        image: "../media/services/steamiron.jpeg"
    }
];

let selectedServices = [];

// =========================================
// SIDEBAR
// =========================================

function toggleSidebar() {
    const sidebar = document.getElementById("sidebar");
    if (!sidebar) return;

    sidebar.style.display =
        sidebar.style.display === "block" ? "none" : "block";
}

// =========================================
// MOBILE NAVIGATION
// =========================================

function toggleMenu() {
    const navLinks = document.querySelector(".nav-links");
    if (navLinks) navLinks.classList.toggle("active");
}

document.addEventListener("click", function (event) {
    const sidebar = document.getElementById("sidebar");
    const profile = document.querySelector(".profile");

    if (
        sidebar &&
        profile &&
        !sidebar.contains(event.target) &&
        !profile.contains(event.target)
    ) {
        sidebar.style.display = "none";
    }
});

// =========================================
// LOAD MOCK SERVICES
// =========================================

function loadServices() {
    const container = document.getElementById("servicesContainer");
    if (!container) return;

    container.innerHTML = "";

    mockServices.forEach((service, index) => {
        const card = document.createElement("div");
        card.className = "card";

        if (index % 2 === 0) card.classList.add("left");

        card.innerHTML = `
            <div class="card-img">
                <img src="${service.image}"
                     alt="${service.name}"
                     loading="lazy">
            </div>

            <div class="card-content">
                <h3>${service.name}</h3>
                <p>${service.description}</p>
                <p class="service-price">Starting at ₹${service.price}</p>
            </div>

            <span class="tick">
                <i class="fa-solid fa-check"></i>
            </span>
        `;

        const image = card.querySelector("img");

        image.addEventListener("error", function () {
            this.style.display = "none";
        });

        card.addEventListener("click", function () {
            toggleService(service);
        });

        container.appendChild(card);
    });

    observeCards();
    updateUI();
}

// =========================================
// CARD ANIMATION
// =========================================

function observeCards() {
    const cards = document.querySelectorAll(".card");

    if (!("IntersectionObserver" in window)) {
        cards.forEach(card => card.classList.add("show"));
        return;
    }

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => observer.observe(card));
}

// =========================================
// SELECT / DESELECT SERVICE
// =========================================

function toggleService(service) {
    const exists = selectedServices.some(
        item => item.id === service.id
    );

    if (exists) {
        selectedServices = selectedServices.filter(
            item => item.id !== service.id
        );
    } else {
        selectedServices.push(service);
    }

    updateUI();
}

// =========================================
// UPDATE SELECTED CARDS AND BOTTOM BAR
// =========================================

function updateUI() {
    const button = document.getElementById("proceedBtn");
    const selectedItems = document.getElementById("selectedItems");

    if (!button || !selectedItems) return;

    document.querySelectorAll(".card").forEach(card => {
        const heading = card.querySelector("h3");

        if (heading) {
            const isSelected = selectedServices.some(
                service => service.name === heading.textContent
            );

            card.classList.toggle("selected", isSelected);
        }
    });

    button.disabled = selectedServices.length === 0;
    button.textContent = `Proceed (${selectedServices.length}) →`;

    selectedItems.innerHTML = "";

    selectedServices.forEach(service => {
        const tag = document.createElement("div");
        tag.className = "tag";
        tag.textContent = service.name;
        tag.title = "Click to remove this service";

        tag.addEventListener("click", function () {
            toggleService(service);
        });

        selectedItems.appendChild(tag);
    });
}

// =========================================
// PROCEED TO CHECKOUT
// =========================================

function proceedToPreview() {
    if (selectedServices.length === 0) {
        alert("Please select at least one laundry service.");
        return;
    }

    try {
        sessionStorage.setItem(
            "selectedServices",
            JSON.stringify(selectedServices)
        );

        window.location.href = "checkout.html";
    } catch (error) {
        console.error("Unable to save selections:", error);
        alert("Unable to save your selection in this browser.");
    }
}

// =========================================
// PAGE ANIMATIONS
// =========================================

function initializeAnimations() {
    document.querySelectorAll(".animate").forEach((element, index) => {
        setTimeout(() => {
            element.classList.add("show");
        }, index * 300);
    });

    document.querySelectorAll(".fade-up, .zoom-in").forEach(element => {
        element.classList.add("show");
    });

    revealSteps();
}

function revealSteps() {
    const triggerBottom = window.innerHeight * 0.85;

    document.querySelectorAll(".step-card").forEach(card => {
        if (card.getBoundingClientRect().top < triggerBottom) {
            card.classList.add("show");
        }
    });

    const stepsContainer = document.querySelector(".steps-container");

    if (
        stepsContainer &&
        stepsContainer.getBoundingClientRect().top < triggerBottom
    ) {
        stepsContainer.classList.add("show-line");
    }
}

window.addEventListener("scroll", revealSteps);

// =========================================
// INITIALIZE
// =========================================

document.addEventListener("DOMContentLoaded", function () {
    loadServices();
    initializeAnimations();

    const proceedButton = document.getElementById("proceedBtn");

    if (proceedButton) {
        proceedButton.addEventListener("click", proceedToPreview);
    }
});
function proceedToPreview() {
    sessionStorage.setItem(
        "selectedServices",
        JSON.stringify(selectedServices)
    );

    window.location.href = "checkout.html";
}

/* =========================================
   LOGOUT
========================================= */

function logoutUser() {
    // Clear the demo login session
    sessionStorage.removeItem("thunderDryDemoUser");

    // Redirect to the login page
    window.location.href = "login.html";
}
