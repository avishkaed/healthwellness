document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("workout-form");
  const resultDiv = document.getElementById("workout-result");
  const workoutList = document.getElementById("workout-list");
  const timerBtn = document.getElementById("start-timer");
  const timerDisplay = document.getElementById("timer-display");

  const workouts = {
    arms: ["Push-ups", "Bicep Curls", "Tricep Dips"],
    legs: ["Squats", "Lunges", "Calf Raises"],
    fullbody: ["Burpees", "Mountain Climbers", "Jumping Jacks"]
  };

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    let bodypart = document.getElementById("bodypart").value;

    workoutList.innerHTML = "";
    let chosen = workouts[bodypart];

    chosen.forEach(function (exercise) {
      let li = document.createElement("li");
      li.textContent = exercise;
      workoutList.appendChild(li);
    });

    resultDiv.classList.remove("hidden");
  });

  timerBtn.addEventListener("click", function () {
    let time = 30; // 30 seconds per exercise
    timerDisplay.textContent = "00:" + time;

    let interval = setInterval(function () {
      time--;
      timerDisplay.textContent = "00:" + (time < 10 ? "0" + time : time);

      if (time <= 0) {
        clearInterval(interval);
        timerDisplay.textContent = "Done!";
      }
    }, 1000);
  });
});
