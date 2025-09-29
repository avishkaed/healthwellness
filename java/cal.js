document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("calorie-form");
  const results = document.getElementById("results");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    let age = parseInt(document.getElementById("age").value);
    let gender = document.getElementById("gender").value;
    let height = parseFloat(document.getElementById("height").value);
    let weight = parseFloat(document.getElementById("weight").value);
    let activity = parseFloat(document.getElementById("activity").value);

    let bmr = 0;
    if (gender === "male") {
      bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else if (gender === "female") {
      bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }

    let tdee = bmr * activity;

    // Macros
    let carbs = (tdee * 0.5) / 4;
    let protein = (tdee * 0.2) / 4;
    let fat = (tdee * 0.3) / 9;

    document.getElementById("bmr").textContent = "BMR: " + bmr.toFixed(2) + " kcal/day";
    document.getElementById("tdee").textContent = "TDEE: " + tdee.toFixed(2) + " kcal/day";

    document.getElementById("carbs").textContent = carbs.toFixed(0) + " g";
    document.getElementById("protein").textContent = protein.toFixed(0) + " g";
    document.getElementById("fat").textContent = fat.toFixed(0) + " g";

    document.getElementById("carbs-bar").value = 50;
    document.getElementById("protein-bar").value = 20;
    document.getElementById("fat-bar").value = 30;

    results.classList.remove("hidden");
  });
});
