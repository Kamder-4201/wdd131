// Read the saved count (null the first time), add 1, save it, show it
let reviewCount = Number(localStorage.getItem("reviewCount")) || 0;
reviewCount++;
localStorage.setItem("reviewCount", reviewCount);

document.querySelector("#review-count").textContent = reviewCount;
