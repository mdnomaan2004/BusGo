
document.addEventListener("DOMContentLoaded", () => {

    // Confirm before cancelling a booking
    document.querySelectorAll(".cancel-button").forEach((button) => {
        button.addEventListener("click", (event) => {
            const bookingRef = button.dataset.bookingRef;

            const confirmed = window.confirm(
                `Are you sure you want to cancel booking ${bookingRef}?`
            );

            if (!confirmed) {
                event.preventDefault();
            }
        });
    });

    // Prevent accidental double submission
    document.querySelectorAll(".sidebar-bottom form").forEach((form) => {
        form.addEventListener("submit", () => {
            const button = form.querySelector("button[type='submit']");
            if (button) {
                button.disabled = true;
                button.textContent = "Signing out...";
            }
        });
    });

});
