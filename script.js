// Modular Names
const adjectives = ['Sun', 'Wild', 'Electric', 'Crimson', 'Red', 'Black', 'Pale'];
const nouns = ['Thunder', 'Falcon', 'Shadow', 'Blaze', 'Phantom', 'Admiral', 'Hanover', 'Colonel'];

// Locked States
let lockedAdjective = false;
let lockedNoun = false;

// Current Words Shown
let currentAdjective = '--';
let currentNoun = '--';

// DOM Elements
const adjectiveDisplay = document.getElementById('adjective-display');
const nounDisplay = document.getElementById('noun-display');
const lockAdjIcon = document.getElementById('lock-adj-icon');
const lockNounIcon = document.getElementById('lock-noun-icon');
const output = document.getElementById('output');
const generateBtn = document.getElementById('generate-btn');

// Helper: Get Random Element
function getRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Toggle CSS Class: Locking
function updateLockIcon(iconElement, locked) {
  if (locked) {
    iconElement.classList.add('locked');
    iconElement.classList.remove('unlocked');
    iconElement.setAttribute('title', 'Unlock');
  } else {
    iconElement.classList.add('unlocked');
    iconElement.classList.remove('locked');
    iconElement.setAttribute('title', 'Lock');
  }
}

// Generate Name: Lock-Sensitive
function generateName() {
  if (!lockedAdjective) {
    currentAdjective = getRandom(adjectives);
  }
  if (!lockedNoun) {
    currentNoun = getRandom(nouns);
  }

  // Update Names Shown
  adjectiveDisplay.textContent = currentAdjective;
  nounDisplay.textContent = currentNoun;

  return `${currentAdjective} ${currentNoun}`;
}

// Event Listeners: Toggling Locks
lockAdjIcon.addEventListener('click', () => {
  lockedAdjective = !lockedAdjective;
  updateLockIcon(lockAdjIcon, lockedAdjective);
});

lockNounIcon.addEventListener('click', () => {
  lockedNoun = !lockedNoun;
  updateLockIcon(lockNounIcon, lockedNoun);
});

// Generate Name: Button Click
generateBtn.addEventListener('click', () => {
  const name = generateName();
  output.textContent = name;
});

// Initialize: Page Load
generateName();
updateLockIcon(lockAdjIcon, lockedAdjective);
updateLockIcon(lockNounIcon, lockedNoun);

