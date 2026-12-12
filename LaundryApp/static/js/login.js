// ==========================================
// THUNDER DRY LOGIN
// MOCK DATA - NO BACKEND OR DATABASE
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("loginForm");
    const identifier = document.getElementById("identifier");
    const password = document.getElementById("password");

    const identifierError = document.getElementById("identifierError");
    const passwordError = document.getElementById("passwordError");
    const apiError = document.getElementById("apiError");

    const togglePassword = document.getElementById("togglePassword");
    const icon = document.querySelector("#togglePassword i");
    const loginButton = document.getElementById("loginButton");

    // ======================================
    // MOCK USER DATA
    // ======================================

    const mockUsers = [
        {
            id: 1,
            name: "Demo User",
            identifier: "demo@thunderdry.com",
            password: "Thunder123"
        },
        {
            id: 2,
            name: "Test User",
            identifier: "user123@gmail.com",
            password: "Test123"
        }
    ];

    // ======================================
    // ERROR HANDLING
    // ======================================

    function showError(element, message) {
        element.textContent = message;
        element.style.display = "block";
    }

    function clearErrors() {
        [
            identifierError,
            passwordError,
            apiError
        ].forEach(element => {
            element.textContent = "";
            element.style.display = "none";
        });
    }

    function validate() {
        clearErrors();

        let valid = true;

        if (!identifier.value.trim()) {
            showError(
                identifierError,
                "Identifier is required."
            );
            valid = false;
        }

        if (!password.value) {
            showError(
                passwordError,
                "Password is required."
            );
            valid = false;
        }

        return valid;
    }

    identifier.addEventListener("input", clearErrors);
    password.addEventListener("input", clearErrors);

    // ======================================
    // SHOW / HIDE PASSWORD
    // ======================================

    function changePasswordVisibility() {
        if (password.type === "password") {
            password.type = "text";

            icon.classList.remove("fa-eye-slash");
            icon.classList.add("fa-eye");

            togglePassword.setAttribute(
                "aria-label",
                "Hide password"
            );
        } else {
            password.type = "password";

            icon.classList.remove("fa-eye");
            icon.classList.add("fa-eye-slash");

            togglePassword.setAttribute(
                "aria-label",
                "Show password"
            );
        }
    }

    togglePassword.addEventListener(
        "click",
        changePasswordVisibility
    );

    togglePassword.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            changePasswordVisibility();
        }
    });

    // ======================================
    // OWL EYES FOLLOW THE MOUSE
    // ======================================

    const pupils = document.querySelectorAll(".pupil");

    document.addEventListener("mousemove", function (event) {
        pupils.forEach(pupil => {
            const rect = pupil.parentElement.getBoundingClientRect();

            const eyeX = rect.left + rect.width / 2;
            const eyeY = rect.top + rect.height / 2;

            const angle = Math.atan2(
                event.clientY - eyeY,
                event.clientX - eyeX
            );

            const moveX = Math.cos(angle) * 5;
            const moveY = Math.sin(angle) * 5;

            pupil.style.transform =
                `translate(-50%, -50%) translate(${moveX}px, ${moveY}px)`;
        });
    });

    // ======================================
    // BUBBLE ANIMATION
    // ======================================

    const canvas = document.getElementById("bubbleCanvas");
    const ctx = canvas ? canvas.getContext("2d") : null;

    if (canvas && ctx) {
        const colors = [
            "rgba(255,255,255,",
            "rgba(187,222,251,",
            "rgba(144,202,249,",
            "rgba(100,181,246,",
            "rgba(207,226,255,"
        ];

        let bubbles = [];
        let frame = 0;
        let animationId;

        function resizeCanvas() {
            const container = canvas.parentElement;

            canvas.width = container.clientWidth;
            canvas.height = container.clientHeight;

            createBubbles();
        }

        function createBubble() {
            return {
                x: Math.random() * canvas.width,
                y: canvas.height + Math.random() * 120,
                radius: 7 + Math.random() * 44,
                speed: 0.38 + Math.random() * 1.15,
                drift: (Math.random() - 0.5) * 0.55,
                color: colors[
                    Math.floor(Math.random() * colors.length)
                ],
                opacity: Math.random() * 0.45,
                phase: Math.random() * Math.PI * 2
            };
        }

        function createBubbles() {
            bubbles = Array.from(
                { length: 30 },
                () => {
                    const bubble = createBubble();

                    bubble.y = Math.random() * canvas.height;
                    bubble.opacity = Math.random() * 0.45;

                    return bubble;
                }
            );
        }

        function animateBubbles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            frame++;

            bubbles.forEach((bubble, index) => {
                bubble.y -= bubble.speed;

                bubble.x +=
                    bubble.drift +
                    Math.sin(frame * 0.013 + bubble.phase) * 0.45;

                if (bubble.y < -bubble.radius * 2) {
                    bubbles[index] = createBubble();
                    return;
                }

                if (bubble.opacity < 0.55 &&
                    bubble.y < canvas.height - 20) {
                    bubble.opacity = Math.min(
                        bubble.opacity + 0.007,
                        0.55
                    );
                }

                if (bubble.y < bubble.radius * 3) {
                    bubble.opacity = Math.max(
                        bubble.opacity - 0.018,
                        0
                    );
                }

                ctx.save();
                ctx.globalAlpha = bubble.opacity;

                const gradient = ctx.createRadialGradient(
                    bubble.x - bubble.radius * 0.35,
                    bubble.y - bubble.radius * 0.35,
                    bubble.radius * 0.08,
                    bubble.x,
                    bubble.y,
                    bubble.radius
                );

                gradient.addColorStop(0, bubble.color + "0.95)");
                gradient.addColorStop(0.4, bubble.color + "0.2)");
                gradient.addColorStop(1, bubble.color + "0.03)");

                ctx.beginPath();

                ctx.arc(
                    bubble.x,
                    bubble.y,
                    bubble.radius,
                    0,
                    Math.PI * 2
                );

                ctx.fillStyle = gradient;
                ctx.fill();

                ctx.strokeStyle = bubble.color + "0.5)";
                ctx.lineWidth = 1.2;
                ctx.stroke();

                ctx.globalAlpha = bubble.opacity * 0.55;

                ctx.beginPath();

                ctx.arc(
                    bubble.x - bubble.radius * 0.33,
                    bubble.y - bubble.radius * 0.33,
                    bubble.radius * 0.2,
                    0,
                    Math.PI * 2
                );

                ctx.fillStyle = "rgba(255,255,255,0.9)";
                ctx.fill();

                ctx.restore();
            });

            animationId = requestAnimationFrame(animateBubbles);
        }

        resizeCanvas();
        animateBubbles();

        window.addEventListener("resize", resizeCanvas);

        window.addEventListener("pagehide", function () {
            cancelAnimationFrame(animationId);
        });
    }

    // ======================================
    // MOCK LOGIN - NO FETCH OR API
    // ======================================

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!validate()) {
            return;
        }

        const enteredIdentifier = identifier.value.trim().toLowerCase();
        const enteredPassword = password.value;

        const user = mockUsers.find(item =>
            item.identifier.toLowerCase() === enteredIdentifier &&
            item.password === enteredPassword
        );

        if (!user) {
            showError(
                apiError,
                "Invalid username/email or password. Please try again."
            );
            return;
        }

        // Store demo session in this browser tab.
        try {
            sessionStorage.setItem(
                "thunderDryDemoUser",
                JSON.stringify({
                    id: user.id,
                    name: user.name,
                    identifier: user.identifier,
                    loggedIn: true
                })
            );

            apiError.style.display = "none";

            loginButton.disabled = true;
            loginButton.textContent = "Login successful...";

            // Login and home pages are in the same folder.
            window.location.href = "home.html";

        } catch (error) {
            showError(
                apiError,
                "Browser session storage is unavailable."
            );

            loginButton.disabled = false;
        }
    });

});