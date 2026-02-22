const letters = document.querySelectorAll('.green-base [data-word]');
const base = document.querySelector(".green-base");
const overlay = document.querySelector(".green-overlay");

let active = false;

letters.forEach(letter => {

  letter.addEventListener("mouseenter", () => {
    overlay.textContent = letter.dataset.word;

    base.style.opacity = "0";
    overlay.style.opacity = "1";
    overlay.style.transform = "translateX(-50%) translateY(0px)";

    active = true;
  });

  letter.addEventListener("mouseleave", () => {
    if (!active) return;

    base.style.opacity = "1";
    overlay.style.opacity = "0";
    overlay.style.transform = "translateX(-50%) translateY(10px)";

    active = false;
  });

});