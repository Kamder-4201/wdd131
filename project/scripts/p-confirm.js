const reviewForm = document.querySelector("form");
const countDisplay = document.getElementById("review-count");

// ========== Review page ==========
if (reviewForm) {
    // Don't allow review dates in the future
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    document.getElementById("review-date").max = `${year}-${month}-${day}`;

    // Count this review (localStorage)
    reviewForm.addEventListener("submit", function () {
        const reviewCount = Number(localStorage.getItem("reviewCount")) || 0;
        localStorage.setItem("reviewCount", reviewCount + 1);
    });
}

// ========== Confirmation page ==========
if (countDisplay) {
    countDisplay.textContent = localStorage.getItem("reviewCount") || 0;
}
