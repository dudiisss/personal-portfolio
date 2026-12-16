//Feature 1: filter the cards by category
function filterGames(category) {
    const cardsList = document.querySelectorAll('.gameCard');

    for (const card of cardsList) {
        if (category === 'all' || card.dataset.category.toLowerCase() === category.toLowerCase()) {
            card.hidden = false;
        } else {
            card.hidden = true;
        }
    }
}

// Feature 2: click a card to show or hide its details
const allCards = document.querySelectorAll('.gameCard');

for (const card of allCards) {
    card.addEventListener('click', function () {
        card.classList.toggle('open');
    });
}