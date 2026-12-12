
/* ==========================================
   THUNDER DRY - CHECKOUT
   MOCK DATA ONLY
   NO BACKEND OR DATABASE
========================================== */

let selectedServices = [];
let orderTotal = 0;
let orderPlaced = false;


/* ==========================================
   INITIALIZE PAGE
========================================== */

document.addEventListener("DOMContentLoaded", function () {
    loadSelectedServices();
    renderServices();
});


/* ==========================================
   LOAD SELECTED SERVICES FROM HOME PAGE
========================================== */

function loadSelectedServices() {
    try {
        const savedServices =
            sessionStorage.getItem("selectedServices");

        const parsedServices = savedServices
            ? JSON.parse(savedServices)
            : [];

        if (!Array.isArray(parsedServices)) {
            selectedServices = [];
            return;
        }

        selectedServices = parsedServices
            .filter(service =>
                service &&
                typeof service === "object" &&
                typeof service.name === "string"
            )
            .map(service => ({
                id: service.id ?? null,
                name: service.name,
                price: Number(service.price) || 0
            }));

    } catch (error) {
        console.error("Error loading selected services:", error);
        selectedServices = [];
    }
}


/* ==========================================
   FORMAT PRICE
========================================== */

function formatPrice(price) {
    return "₹" + Number(price).toFixed(2);
}


/* ==========================================
   DISPLAY SERVICES AND TOTAL PRICE
========================================== */

function renderServices() {
    const servicesList =
        document.getElementById("servicesList");

    const totalPriceElement =
        document.getElementById("totalPrice");

    const confirmButton =
        document.getElementById("confirmBtn");

    servicesList.innerHTML = "";
    orderTotal = 0;

    // No services selected
    if (selectedServices.length === 0) {
        const message = document.createElement("p");

        message.textContent =
            "No services selected. Please return to the Home page.";

        servicesList.appendChild(message);

        totalPriceElement.textContent = formatPrice(0);
        confirmButton.disabled = true;

        return;
    }

    confirmButton.disabled = false;

    // Display each service and its price
    selectedServices.forEach(function (service) {
        const price = Math.max(0, Number(service.price) || 0);

        orderTotal += price;

        const serviceItem = document.createElement("div");
        serviceItem.className = "service-item";

        const serviceName = document.createElement("span");
        serviceName.textContent = service.name;

        const servicePrice = document.createElement("span");
        servicePrice.textContent = formatPrice(price);

        serviceItem.appendChild(serviceName);
        serviceItem.appendChild(servicePrice);

        servicesList.appendChild(serviceItem);
    });

    // Display total
    totalPriceElement.textContent = formatPrice(orderTotal);
}


/* ==========================================
   CONFIRM ORDER
========================================== */

window.confirmOrder = function () {
    const confirmButton =
        document.getElementById("confirmBtn");

    const confirmText =
        document.getElementById("confirmBtnText");

    const spinner =
        document.getElementById("confirmBtnSpinner");

    const popup =
        document.getElementById("orderPopup");

    const popupOrderId =
        document.getElementById("popupOrderId");

    // Prevent duplicate confirmation
    if (confirmButton.disabled || orderPlaced) {
        return;
    }

    if (selectedServices.length === 0) {
        alert("Please select at least one service.");
        return;
    }

    confirmButton.disabled = true;
    confirmText.textContent = "Placing Order...";
    spinner.classList.remove("hidden");

    // Create mock order data
    const order = {
        id: "TD" + Date.now().toString().slice(-6),

        services: selectedServices.map(service => ({
            id: service.id,
            name: service.name,
            price: service.price
        })),

        totalPrice: orderTotal,
        orderDate: new Date().toISOString(),
        status: "Confirmed"
    };

    try {
        const savedOrders = JSON.parse(
            sessionStorage.getItem("demoOrders") || "[]"
        );

        const orders = Array.isArray(savedOrders)
            ? savedOrders
            : [];

        orders.unshift(order);

        sessionStorage.setItem(
            "demoOrders",
            JSON.stringify(orders)
        );

        sessionStorage.setItem(
            "lastDemoOrder",
            JSON.stringify(order)
        );

        orderPlaced = true;

        spinner.classList.add("hidden");
        confirmText.textContent = "✓ Order Placed";

        popupOrderId.textContent = "Order ID: " + order.id;
        popup.classList.remove("hidden");

    } catch (error) {
        console.error("Unable to save mock order:", error);

        spinner.classList.add("hidden");
        confirmText.textContent = "Confirm Order";
        confirmButton.disabled = false;

        alert("Unable to save the order. Please try again.");
    }
};


/* ==========================================
   CLOSE POPUP AND OPEN ORDER HISTORY
========================================== */

window.closePopup = function () {
    document.getElementById("orderPopup")
        .classList.add("hidden");

    window.location.href = "order_history.html";
};



/* ==========================================
   PROFILE SIDEBAR
========================================== */

window.toggleSidebar = function () {
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebarOverlay");

    if (sidebar) {
        sidebar.classList.toggle("active");
    }

    if (overlay) {
        overlay.classList.toggle("active");
    }
};


/* ==========================================
   LOGOUT
========================================== */

window.logoutUser = function () {
    sessionStorage.removeItem("thunderDryDemoUser");
    window.location.href = "login.html";
};


/* ==========================================
   MOBILE NAVIGATION
========================================== */

window.toggleMenu = function () {
    const navLinks = document.getElementById("navLinks");

    if (navLinks) {
        navLinks.classList.toggle("active");
    }
};




/* ==========================================
   KEYBOARD ACCESSIBILITY
========================================== */

document.addEventListener("DOMContentLoaded", function () {
    const profileButton = document.getElementById("profileBtn");
    const hamburgerButton = document.getElementById("hamburgerBtn");

    if (profileButton) {
        profileButton.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                toggleSidebar();
            }
        });
    }

    if (hamburgerButton) {
        hamburgerButton.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                toggleMenu();
            }
        });
    }
});
