const form = document.querySelector("form");
const wrap = document.querySelector(".submit-wrap");
const button = document.querySelector(".submit-btn");
const text = document.querySelector(".submit-text");
const bar = document.querySelector(".progress-bar");
const tick = document.querySelector(".tick");
const check = document.querySelector(".check");

// Run one animation step and keep its final look
function play(element, finalStyle, duration) {
    return element.animate(finalStyle, {
        duration: duration,
        easing: "ease-in-out",
        fill: "forwards",
    }).finished;
}

form.addEventListener("submit", async function (event) {
    event.preventDefault(); // wait for the animation
    button.disabled = true; // no double submits

    const barWidth = Math.min(300, wrap.offsetWidth) + "px";
    const length = check.getTotalLength();
    check.style.strokeDasharray = length;
    check.style.strokeDashoffset = length; // hide the tick line

    // 1. Hide the text
    await play(text, { opacity: 0 }, 100);
    // 2. Shrink the button into a thin bar
    await play(button, { width: barWidth, height: "10px", borderRadius: "100px", borderWidth: "0px" }, 800);
    // 3. Fill the progress bar
    await play(bar, { width: barWidth }, 1500);
    // 4. Hide the button and turn the bar into a circle
    button.style.visibility = "hidden";
    await play(bar, { width: "80px", height: "80px", borderRadius: "80px" }, 600);
    // 5. Draw the tick
    tick.style.opacity = 1;
    await play(check, { strokeDashoffset: 0 }, 600);

    form.submit(); // now really send the form
});
