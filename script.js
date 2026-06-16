// Get all filter buttons and all app cards.
var tabs = document.querySelectorAll('.tab');
var cards = document.querySelectorAll('.card, .app-card');

function clearActiveTab() {
  for (var i = 0; i < tabs.length; i++) {
    tabs[i].classList.remove('active');
  }
}

function showCard(card) {
  card.style.display = '';
}

function hideCard(card) {
  card.style.display = 'none';
}

function filterCards(filterName) {
  for (var i = 0; i < cards.length; i++) {
    var card = cards[i];
    var categories = card.dataset.category.split(' ');
    if (filterName === 'all') {
      showCard(card);
    } else if (categories.indexOf(filterName) !== -1) {
      showCard(card);
    } else {
      hideCard(card);
    }
  }
}

for (var i = 0; i < tabs.length; i++) {
  tabs[i].addEventListener('click', function () {
    clearActiveTab();
    this.classList.add('active');
    var selectedFilter = this.dataset.filter;
    filterCards(selectedFilter);
  });
}
