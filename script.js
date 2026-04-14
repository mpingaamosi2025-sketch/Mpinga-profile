let currentCard = 0;
const cards = document.querySelectorAll('.card');
const dots = document.querySelectorAll('.dot');

function showCard(index) {
    if(index < 0) index = cards.length - 1;
    if(index >= cards.length) index = 0;

    cards.forEach((card, i) => {
        card.classList.remove('active');
        dots[i].classList.remove('active');
    });

    cards[index].classList.add('active');
    dots[index].classList.add('active');
    currentCard = index;
}

function nextCard() { showCard(currentCard + 1); }
function prevCard() { showCard(currentCard - 1); }
function goToCard(index) { showCard(index); }

// Initialize
showCard(0);

// Animate skill bars when card becomes active
function animateSkills(cardIndex) {
    if(cardIndex === 3) { // Skills card index
        const skills = document.querySelectorAll('#card4 .skill-progress');
        skills.forEach(skill => {
            const progress = skill.getAttribute('data-progress');
            skill.style.width = progress;
        });
    } else {
        // Reset progress if leaving the skills card
        const skills = document.querySelectorAll('#card4 .skill-progress');
        skills.forEach(skill => skill.style.width = '0');
    }
}

// Update showCard to include skills animation
function showCard(index) {
    if(index < 0) index = cards.length - 1;
    if(index >= cards.length) index = 0;

    cards.forEach((card, i) => {
        card.classList.remove('active');
        dots[i].classList.remove('active');
    });

    cards[index].classList.add('active');
    dots[index].classList.add('active');
    currentCard = index;

    animateSkills(index);
}

// Initialize
showCard(0);