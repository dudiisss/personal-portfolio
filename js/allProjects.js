const allCards = document.querySelectorAll('.gameCard');
const filterButtons = document.querySelectorAll('.filterGames button');

//Feature 1: filter the cards by category
function filterGames(category) {
    for (const card of allCards) {
        const show = category === 'all' || card.dataset.category.toLowerCase() === category.toLowerCase();
        card.hidden = !show;
        card.classList.remove('pop', 'reveal', 'visible');
        if (show) {
            void card.offsetWidth;   // restarts the animation
            card.classList.add('pop');
        }
    }
    for (const button of filterButtons) {
        button.classList.toggle('active', button.getAttribute('onclick').includes("'" + category + "'"));
    }
}
filterButtons[0].classList.add('active');

// Feature 2: click a card (or press Enter) to show or hide its details
for (const card of allCards) {
    card.tabIndex = 0;
    card.addEventListener('click', function () {
        card.classList.toggle('open');
    });
    card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && e.target === card) card.classList.toggle('open');
    });
}
