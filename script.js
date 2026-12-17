const intro = document.getElementById('intro');
const letterView = document.getElementById('letterView');
const envelope = document.getElementById('envelope');
const openBtn = document.getElementById('openBtn');
const backBtn = document.getElementById('backBtn');
const passwordForm = document.getElementById('passwordForm');
const passwordInput = document.getElementById('passwordInput');
const passwordError = document.getElementById('passwordError');
const passwordPanel = document.getElementById('passwordPanel');
const unlockedContent = document.getElementById('unlockedContent');
const song = document.getElementById('song');
const musicBtn = document.getElementById('musicBtn');
const musicLabel = document.getElementById('musicLabel');

const LETTER_PASSWORD = '080726';
let isUnlocked = false;

passwordForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (passwordInput.value.trim() === LETTER_PASSWORD) {
    isUnlocked = true;
    passwordPanel.hidden = true;
    unlockedContent.hidden = false;
    passwordError.textContent = '';
  } else {
    passwordError.textContent = 'That isn’t quite right. Try again. ♡';
    passwordInput.value = '';
    passwordInput.focus();
  }
});

function openLetter() {
  if (!isUnlocked) return;
  envelope.classList.add('open');
  openBtn.disabled = true;
  openBtn.textContent = 'Opening your letter…';
  window.setTimeout(() => {
    intro.hidden = true;
    letterView.hidden = false;
    window.scrollTo({top: 0, behavior: 'smooth'});
  }, 650);
}
openBtn.addEventListener('click', openLetter);
envelope.addEventListener('click', openLetter);
envelope.addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLetter(); }
});
backBtn.addEventListener('click', () => {
  letterView.hidden = true;
  intro.hidden = false;
  envelope.classList.remove('open');
  openBtn.disabled = false;
  openBtn.innerHTML = 'Open your letter <span>↗</span>';
  window.scrollTo({top: 0, behavior: 'smooth'});
});

musicBtn.addEventListener('click', async () => {
  if (song.paused) {
    try {
      await song.play();
      musicBtn.setAttribute('aria-pressed', 'true');
      musicLabel.textContent = 'Pause our song';
    } catch (err) {
      musicLabel.textContent = 'Tap to play song';
    }
  } else {
    song.pause();
    musicBtn.setAttribute('aria-pressed', 'false');
    musicLabel.textContent = 'Play our song';
  }
});

song.addEventListener('ended', () => {
  musicBtn.setAttribute('aria-pressed', 'false');
  musicLabel.textContent = 'Play our song';
});

const snow = document.querySelector('.snow');
for (let i = 0; i < 38; i++) {
  const flake = document.createElement('span');
  flake.className = 'flake';
  flake.textContent = Math.random() > .55 ? '✦' : '•';
  flake.style.left = `${Math.random() * 100}%`;
  flake.style.fontSize = `${5 + Math.random() * 9}px`;
  flake.style.animationDuration = `${8 + Math.random() * 14}s`;
  flake.style.animationDelay = `${-Math.random() * 18}s`;
  flake.style.setProperty('--drift', `${-45 + Math.random() * 90}px`);
  snow.appendChild(flake);
}
