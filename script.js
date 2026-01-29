const cakeBtn = document.getElementById("cake-btn");
const cakeRain = document.querySelector(".cake-rain");

cakeBtn.addEventListener("click", () => {
  // Slice cake
  cakeBtn.classList.add("slice");

  // Glow other cakes
  cakeRain.classList.add("glow");

  // After 2 seconds → open another page
  setTimeout(() => {
    window.location.href = "index2.html";
  }, 2000);
});
