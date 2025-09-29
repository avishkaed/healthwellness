/*rotating in hero*/

const quotes = [
 "At Green Bite, we don’t chase quick fixes — we build habits that last a lifetime.",
"Wellness should feel natural, not forced — that’s why every step with Green Bite is simple, sustainable, and enjoyable.",
"We believe a healthy life isn’t about restrictions, but about balance, variety, and mindful choices.",
"Green Bite is more than a wellness brand — it’s your partner in creating a healthier, happier version of yourself."
];

let quoteIndex = 0;
document.addEventListener("DOMContentLoaded", function () {
  const quoteText = document.getElementById('quote-text');

  setInterval(() => {
    quoteIndex = (quoteIndex + 1) % quotes.length;
    quoteText.style.opacity = 0;
    setTimeout(() => {
      quoteText.textContent = quotes[quoteIndex];
      quoteText.style.opacity = 1;
    }, 800);
  }, 3000);
});





const tips = [
"Aim for 6–8 glasses of water to keep your body energized and skin glowing.",
"Take 2 minutes to pause, close your eyes, and focus on slow deep breaths to reduce stress.",
"Even a quick stretch or short walk boosts circulation and clears your mind.",
"Add colorful fruits and vegetables to your meals for a variety of vitamins and antioxidants.",
"Give your eyes (and mind) a break by following the 20-20-20 rule: every 20 minutes, look 20 feet away for 20 seconds."
];

let tipIndex = 0;

document.addEventListener("DOMContentLoaded", function () {
  const tipElement = document.getElementById("tip-text");

  // Add fade class initially
  tipElement.classList.add("fade", "show");

  function rotateTips() {
    // Start fade out
    tipElement.classList.remove("show");

    // Wait for fade-out to complete (500ms), then change text and fade in
    setTimeout(() => {
      tipIndex = (tipIndex + 1) % tips.length;
      tipElement.textContent = tips[tipIndex];
      tipElement.classList.add("show"); // Fade in
    }, 500);
  }

  setInterval(rotateTips, 3000);
});


/*subcribe*/
document.getElementById("newsletter-form").addEventListener("submit", function(e) {
  e.preventDefault();
  const email = document.getElementById("newsletter-email").value;
  
  if (email) {
    localStorage.setItem("newsletterEmail", email);
    document.getElementById("newsletter-msg").textContent = "✅ Thanks for subscribing!";
    document.getElementById("newsletter-form").reset();
  }
});
console.log("GreenBite page loaded");



