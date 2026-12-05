// ---------- Review counter (localStorage) ----------
document.querySelector("form").addEventListener("submit", function () {
    const reviewCount = Number(localStorage.getItem("reviewCount")) || 0;
    localStorage.setItem("reviewCount", reviewCount + 1);
});
