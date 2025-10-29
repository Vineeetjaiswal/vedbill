let selectedTime = null;

document.addEventListener("DOMContentLoaded", function() {
    const modal = document.getElementById("bookingModal");
    const openBtn = document.querySelector(".open-schedule-modal");
    const successState = document.querySelector(".success-state");
    const bookingForm = document.querySelector(".booking-form");
    const timeCards = document.querySelectorAll(".time-card");
    const phoneInput = document.getElementById("phone");

    // Open modal
    openBtn.addEventListener("click", function() {
        modal.style.display = "flex";
        bookingForm.style.display = "block";
        successState.style.display = "none";
    });

    // Select time slot
    timeCards.forEach(card => {
        card.addEventListener("click", function() {
            timeCards.forEach(tc => tc.classList.remove("selected"));
            card.classList.add("selected");
            selectedTime = card.innerText;
            console.log("Selected time:", selectedTime);
        });
    });
});

function handleSubmit() {
    const phone = document.getElementById("phone").value.trim();

    if (!selectedTime) {
        alert("Please select a time slot.");
        return;
    }

    if (!phone.match(/^\d{10}$/)) {
        alert("Please enter a valid 10-digit phone number.");
        return;
    }

    console.log("Submitting:", { phone, time: selectedTime });

    fetch("save-schedule.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ phone, time: selectedTime })
    })
    .then(response => response.json())
    .then(data => {
        console.log("Server response:", data);
        if (data.success) {
            document.querySelector(".booking-form").style.display = "none";
            document.querySelector(".success-state").style.display = "block";
        } else {
            alert(data.message || "Booking failed");
        }
    })
    .catch(err => {
        console.error("Fetch error:", err);
        alert("Server error. Please try again.");
    });
}

function closeModal() {
    document.getElementById("bookingModal").style.display = "none";
}
