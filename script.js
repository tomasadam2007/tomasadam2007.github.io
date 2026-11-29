const tlacitko = document.getElementById("tlacitko");
const zprava = document.getElementById("zprava");

tlacitko.addEventListener("click", function () {
  zprava.textContent = "Funguje to! Právě jsi spustil JavaScript.";
});
