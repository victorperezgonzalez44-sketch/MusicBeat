// ========================================
// MOBILE NAVIGATION
// ========================================

const menuToggle = document.querySelector(".header__toggle");
const navigation = document.querySelector(".header__nav");
const menuIcon = menuToggle.querySelector("span");
const navigationLinks = navigation.querySelectorAll("a");

// Open or close the mobile menu
function setMenu(open) {
    navigation.classList.toggle("is-open", open);

    menuToggle.setAttribute("aria-expanded", String(open));

    menuToggle.setAttribute(
        "aria-label",
        open ? "Close navigation" : "Open navigation"
    );

    menuIcon.textContent = open ? "✕" : "☰";
}

// Toggle navigation
menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.contains("is-open");

    setMenu(!isOpen);
});

// Close navigation when selecting a link
navigationLinks.forEach((link) => {
    link.addEventListener("click", () => {
        setMenu(false);
    });
});

// Close navigation with Escape
document.addEventListener("keydown", (event) => {
    if (
        event.key === "Escape" &&
        navigation.classList.contains("is-open")
    ) {
        setMenu(false);
        menuToggle.focus();
    }
});

// Reset navigation when switching to desktop
const desktopMedia = window.matchMedia("(min-width: 1200px)");

desktopMedia.addEventListener("change", (event) => {
    if (event.matches) {
        setMenu(false);
    }
});

// ========================================
// FORM VALIDATION
// ========================================

const form = document.querySelector("#contact-form");
const fields = form.querySelectorAll(".field__input");
const formStatus = form.querySelector(".form__status");

// Use our custom validation
form.noValidate = true;

// Update the visual state of a field
function setFieldState(input, state, message = "") {
    const field = input.closest(".field");
    const helper = field.querySelector(".field__helper");

    field.classList.remove(
        "field--error",
        "field--warning",
        "field--success"
    );

    if (state !== "default") {
        field.classList.add(`field--${state}`);
    }

    helper.textContent = message;

    input.setAttribute(
        "aria-invalid",
        String(state === "error")
    );
}

// Validate a field
function validateField(input) {
    const value = input.value.trim();

    // Required fields
    if (value === "") {
        setFieldState(input, "error", "This field is required.");
        return false;
    }

    // Email validation
    if (input.type === "email" && !input.validity.valid) {
        setFieldState(
            input,
            "error",
            "Please enter a valid email address."
        );

        return false;
    }

    // Name warning
    if (input.name === "name" && value.length < 2) {
        setFieldState(
            input,
            "warning",
            "Please review your name."
        );

        return true;
    }

    // Message warning
    if (input.name === "message" && value.length < 15) {
        setFieldState(
            input,
            "warning",
            "Consider adding more details."
        );

        return true;
    }

    // Valid field
    setFieldState(input, "success", "Valid value.");

    return true;
}

// Validate fields after interaction
fields.forEach((input) => {
    input.addEventListener("blur", () => {
        validateField(input);
    });

    input.addEventListener("input", () => {
        formStatus.textContent = "";
        setFieldState(input, "default");
    });
});

// Validate form submission
form.addEventListener("submit", (event) => {
    event.preventDefault();

    formStatus.textContent = "";

    let firstInvalidField = null;

    fields.forEach((input) => {
        const isValid = validateField(input);

        if (!isValid && firstInvalidField === null) {
            firstInvalidField = input;
        }
    });

    if (firstInvalidField) {
        firstInvalidField.focus();
        return;
    }

    formStatus.textContent =
        "Validation successful! This demo does not send messages.";
});

// ========================================
// DISCOVER MUSIC
// ========================================

const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
  const button = card.querySelector(".card__button");
  const genre = card.querySelector(".card__title").textContent.trim();

  button.addEventListener("click", () => {
    const url =
      `https://open.spotify.com/search/${encodeURIComponent(genre)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  });
});
