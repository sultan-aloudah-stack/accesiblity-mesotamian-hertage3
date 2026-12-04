"use strict";

const newsletterForm = document.querySelector("#newsletter-form");
const fullNameField = document.querySelector("#full-name");
const emailAddressField = document.querySelector("#email-address");
const formMessage = document.querySelector("#form-message");
const subscribeButton = document.querySelector("#subscribe-button");
const dialog = document.querySelector("#report-details");
const dialogTrigger = document.querySelector("#report-details-trigger");
const dialogClose = document.querySelector("#dialog-close");

if (dialog instanceof HTMLDialogElement && typeof dialog.showModal === "function") {
    dialogTrigger.hidden = false;
    dialogTrigger.addEventListener("click", () => dialog.showModal());
    dialogClose.addEventListener("click", () => dialog.close());
    dialog.addEventListener("cancel", (event) => {
        event.preventDefault();
        dialog.close();
    });
    dialog.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            event.preventDefault();
            dialog.close();
        }
    });
    dialog.addEventListener("close", () => dialogTrigger.focus());
}

const validatedFields = [fullNameField, emailAddressField];

function updateFieldError(field) {
    const errorMessage = document.querySelector(`#${field.id}-error`);

    if (field.validity.valid) {
        field.removeAttribute("aria-invalid");
        errorMessage.textContent = "";
        return true;
    }

    if (field.validity.customError) {
        errorMessage.textContent = field.validationMessage;
    } else if (field.validity.valueMissing) {
        errorMessage.textContent = field.id === "full-name"
            ? "Enter your full name."
            : "Enter your email address.";
    } else if (field.validity.typeMismatch) {
        errorMessage.textContent = "Enter a valid email address, such as name@example.com.";
    }

    field.setAttribute("aria-invalid", "true");
    return false;
}

validatedFields.forEach((field) => {
    field.addEventListener("input", () => {
        if (field === fullNameField) {
            field.setCustomValidity("");
        }

        formMessage.textContent = "";
        updateFieldError(field);
    });
});

newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formMessage.textContent = "";
    fullNameField.setCustomValidity(
        fullNameField.value.trim() ? "" : "Enter your name, using at least one non-space character."
    );
    const fieldsAreValid = validatedFields
        .map(updateFieldError)
        .every(Boolean);
    const formIsValid = newsletterForm.reportValidity();

    if (!fieldsAreValid || !formIsValid) {
        formMessage.textContent = "Please correct the highlighted fields and try again.";
        return;
    }

    formMessage.textContent =
        "Your details are valid. This demonstration does not send or store a subscription.";
    newsletterForm.reset();
});

subscribeButton.hidden = false;
