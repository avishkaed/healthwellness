// Modal logic
function openModal(id) {
  document.getElementById(id).style.display = "flex";
}
function closeModal(id) {
  document.getElementById(id).style.display = "none";
}

// Search + Filter
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const cards = document.querySelectorAll('.recipe-card');

function filterRecipes() {
  const search = searchInput.value.toLowerCase();
  const category = categoryFilter.value;

  cards.forEach(card => {
    const title = card.querySelector('h3').textContent.toLowerCase();
    const matchSearch = title.includes(search);
    const matchCategory = category === "all" || card.textContent.toLowerCase().includes(category);

    if (matchSearch && matchCategory) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

searchInput.addEventListener('input', filterRecipes);
categoryFilter.addEventListener('change', filterRecipes);





