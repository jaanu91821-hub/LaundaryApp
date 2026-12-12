
/* ==========================================
   THUNDER DRY - ORDER HISTORY
   MOCK DATA ONLY - NO BACKEND OR DATABASE
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const tableBody = document.getElementById("ordersTableBody");
    const filterButtons = document.querySelectorAll(".tab-btn[data-filter]");
    const dateInput = document.getElementById("dateRange");

    let activeFilter = "all";
    let dateRange = null;

    // Existing sample orders
    const mockOrders = [
        {
            id: "TD1001",
            services: ["Wash & Fold", "Steam Iron"],
            date: "2026-10-14",
            status: "In Progress"
        },
        {
            id: "TD1002",
            services: ["Dry Cleaning", "Stain Removal"],
            date: "2026-10-12",
            status: "Completed"
        },
        {
            id: "TD1003",
            services: ["Shoe Cleaning"],
            date: "2026-10-10",
            status: "In Progress"
        },
        {
            id: "TD1004",
            services: ["Wash & Fold"],
            date: "2026-10-05",
            status: "Completed"
        },
        {
            id: "TD1005",
            services: ["Curtain Cleaning"],
            date: "2026-10-01",
            status: "Completed"
        }
    ];

    // Convert checkout orders into the format used by this page
    function getConfirmedOrders() {
        try {
            const savedOrders = JSON.parse(
                sessionStorage.getItem("demoOrders") || "[]"
            );

            if (!Array.isArray(savedOrders)) {
                return [];
            }

            return savedOrders
                .filter(order => order && order.id)
                .map(order => {

                    const services = Array.isArray(order.services)
                        ? order.services.map(service => {
                            // Checkout stores services as objects.
                            // Also support older orders stored as strings.
                            return typeof service === "string"
                                ? service
                                : service.name || "Laundry Service";
                        })
                        : [];

                    const orderDate = order.orderDate || order.date || "";

                    return {
                        id: order.id,
                        services: services,
                        date: orderDate
                            ? orderDate.substring(0, 10)
                            : "",
                        status: order.status || "Confirmed"
                    };
                });

        } catch (error) {
            console.error("Unable to load confirmed orders:", error);
            return [];
        }
    }

    function formatDate(dateString) {
        if (!dateString) {
            return "—";
        }

        const date = new Date(dateString + "T00:00:00");

        if (Number.isNaN(date.getTime())) {
            return "—";
        }

        return date.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    }

    function renderOrders() {
        tableBody.innerHTML = "";

        // Combine confirmed user orders with existing demo orders.
        // Avoid duplicates by order ID.
        const confirmedOrders = getConfirmedOrders();
        const orderMap = new Map();

        [...mockOrders, ...confirmedOrders].forEach(order => {
            orderMap.set(order.id, order);
        });

        const allOrders = Array.from(orderMap.values());

        const filteredOrders = allOrders.filter(order => {

            let matchesStatus = true;

            if (activeFilter === "in-progress") {
                // Newly confirmed orders are active orders.
                matchesStatus =
                    order.status === "In Progress" ||
                    order.status === "Confirmed";
            } else if (activeFilter === "completed") {
                matchesStatus = order.status === "Completed";
            }

            let matchesDate = true;

            if (dateRange && dateRange.length === 2) {
                if (!order.date) {
                    matchesDate = false;
                } else {
                    const orderDate = new Date(
                        order.date + "T00:00:00"
                    );

                    const startDate = new Date(dateRange[0]);
                    const endDate = new Date(dateRange[1]);

                    startDate.setHours(0, 0, 0, 0);
                    endDate.setHours(23, 59, 59, 999);

                    matchesDate =
                        orderDate >= startDate &&
                        orderDate <= endDate;
                }
            }

            return matchesStatus && matchesDate;
        });

        // Show message when no orders match the filters.
        if (filteredOrders.length === 0) {
            const row = document.createElement("tr");
            const cell = document.createElement("td");

            cell.colSpan = 4;
            cell.textContent = "No orders found.";
            cell.style.textAlign = "center";
            cell.style.padding = "25px";

            row.appendChild(cell);
            tableBody.appendChild(row);

            return;
        }

        // Display orders newest first.
        filteredOrders.sort((a, b) => {
            const dateA = a.date || "";
            const dateB = b.date || "";
            return dateB.localeCompare(dateA);
        });

        filteredOrders.forEach(order => {
            const row = document.createElement("tr");

            const idCell = document.createElement("td");
            idCell.textContent = order.id;

            const servicesCell = document.createElement("td");
            servicesCell.textContent = order.services.length
                ? order.services.join(", ")
                : "No services listed";

            const dateCell = document.createElement("td");
            dateCell.textContent = formatDate(order.date);

            const statusCell = document.createElement("td");
            statusCell.textContent = order.status;

            row.append(
                idCell,
                servicesCell,
                dateCell,
                statusCell
            );

            tableBody.appendChild(row);
        });
    }

    // Order status filters
    filterButtons.forEach(button => {
        button.addEventListener("click", function () {

            activeFilter = button.dataset.filter;

            filterButtons.forEach(item => {
                item.classList.toggle("active", item === button);
            });

            renderOrders();
        });
    });

    // Date range picker
    if (dateInput && typeof flatpickr === "function") {
        flatpickr(dateInput, {
            mode: "range",
            dateFormat: "Y-m-d",

            onChange: function (selectedDates) {
                dateRange = selectedDates.length === 2
                    ? selectedDates
                    : null;

                renderOrders();
            }
        });
    }

    // Initial display
    renderOrders();

});
