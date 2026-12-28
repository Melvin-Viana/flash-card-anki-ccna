// CCNA Flashcards App - Inspired by Jeremy's IT Lab
let cards = [];
let currentIndex = 0;
let isFlipped = false;
let originalCards = [];

const cardEl = document.getElementById('card');
const frontText = document.getElementById('frontText');
const backText = document.getElementById('backText');
const progressEl = document.getElementById('progress');
const topicEl = document.getElementById('topic');
const flipBtn = document.getElementById('flipBtn');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
const shuffleBtn = document.getElementById('shuffleBtn');
const knownBtn = document.getElementById('knownBtn');
const resetBtn = document.getElementById('resetBtn');
const importFile = document.getElementById('importFile');

// Load cards
async function loadCards() {
  try {
    const res = await fetch('cards.json');
    const data = await res.json();
    cards = data.cards || [];
    originalCards = JSON.parse(JSON.stringify(cards));
    if (cards.length === 0) {
      showEmpty();
      return;
    }
    showCard(0);
  } catch (err) {
    console.error(err);
    showEmpty('Failed to load cards. Make sure cards.json is present.');
  }
}

function showEmpty(msg = 'No cards loaded.') {
  frontText.textContent = msg;
  backText.textContent = '';
  progressEl.textContent = '0 / 0';
  topicEl.textContent = '';
}

function showCard(index) {
  if (cards.length === 0) return;
  currentIndex = (index + cards.length) % cards.length;
  const card = cards[currentIndex];
  
  frontText.textContent = card.front;
  backText.textContent = card.back;
  topicEl.textContent = card.topic || 'General';
  progressEl.textContent = `${currentIndex + 1} / ${cards.length}`;
  
  // Reset flip
  isFlipped = false;
  cardEl.classList.remove('flipped');
}

function flipCard() {
  isFlipped = !isFlipped;
  cardEl.classList.toggle('flipped', isFlipped);
}

function nextCard() {
  showCard(currentIndex + 1);
}

function prevCard() {
  showCard(currentIndex - 1);
}

function shuffleCards() {
  // Fisher-Yates
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  showCard(0);
}

function markKnown() {
  if (cards.length <= 1) {
    alert('Last card! Reset to continue.');
    return;
  }
  cards.splice(currentIndex, 1);
  if (currentIndex >= cards.length) currentIndex = 0;
  showCard(currentIndex);
}

function resetCards() {
  cards = JSON.parse(JSON.stringify(originalCards));
  showCard(0);
}

function handleImport(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      let imported = [];
      
      // Support several formats
      if (Array.isArray(data)) {
        imported = data;
      } else if (data.cards && Array.isArray(data.cards)) {
        imported = data.cards;
      } else if (data.notes) {
        // Anki-style export attempt
        imported = data.notes.map(n => ({
          front: n.fields?.[0] || n.front || '',
          back: n.fields?.[1] || n.back || '',
          topic: n.tags?.[0] || 'Imported'
        }));
      }

      // Normalize
      imported = imported.map(c => ({
        front: c.front || c.question || c.Front || '',
        back: c.back || c.answer || c.Back || '',
        topic: c.topic || c.Topic || c.tags || 'Imported'
      })).filter(c => c.front && c.back);

      if (imported.length === 0) {
        alert('No valid cards found in the file.');
        return;
      }

      cards = imported;
      originalCards = JSON.parse(JSON.stringify(cards));
      showCard(0);
      alert(`Imported ${imported.length} cards!`);
    } catch (err) {
      alert('Invalid JSON file.');
      console.error(err);
    }
  };
  reader.readAsText(file);
  event.target.value = ''; // reset
}

// Events
flipBtn.addEventListener('click', flipCard);
cardEl.addEventListener('click', flipCard);
nextBtn.addEventListener('click', nextCard);
prevBtn.addEventListener('click', prevCard);
shuffleBtn.addEventListener('click', shuffleCards);
knownBtn.addEventListener('click', markKnown);
resetBtn.addEventListener('click', resetCards);
importFile.addEventListener('change', handleImport);

// Keyboard
document.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  
  switch (e.code) {
    case 'Space':
      e.preventDefault();
      flipCard();
      break;
    case 'ArrowRight':
      nextCard();
      break;
    case 'ArrowLeft':
      prevCard();
      break;
    case 'KeyS':
      shuffleCards();
      break;
    case 'KeyK':
      markKnown();
      break;
  }
});

// Init
loadCards();