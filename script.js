const suppliedPages = [
  { url: '/images/1.png', name: 'Rizalpabeto — cover', note: 'Before the pages became a country, there was a boy who looked closely at the world.' },
  { url: '/images/2.png', name: 'Rizalpabeto — introduction', note: 'A supplied page from the Rizalpabeto collection.' },
  { url: '/images/3.png', name: 'Rizalpabeto — Page 3', note: 'A page from the collection.' },
  { url: '/images/4.png', name: 'Rizalpabeto — Page 4', note: 'A page from the collection.' },
  { url: '/images/5.png', name: 'Rizalpabeto — Page 5', note: 'A page from the collection.' },
  { url: '/images/6.png', name: 'Rizalpabeto — Page 6', note: 'A page from the collection.' },
  { url: '/images/7.png', name: 'Rizalpabeto — Page 7', note: 'A page from the collection.' },
  { url: '/images/8.png', name: 'Rizalpabeto — Page 8', note: 'A page from the collection.' },
  { url: '/images/9.png', name: 'Rizalpabeto — Page 9', note: 'A page from the collection.' },
  { url: '/images/10.png', name: 'Rizalpabeto — Page 10', note: 'A page from the collection.' },
  { url: '/images/11.png', name: 'Rizalpabeto — Page 11', note: 'A page from the collection.' },
  { url: '/images/12.png', name: 'Rizalpabeto — Page 12', note: 'A page from the collection.' },
  { url: '/images/13.png', name: 'Rizalpabeto — Page 13', note: 'A page from the collection.' },
  { url: '/images/14.png', name: 'Rizalpabeto — Page 14', note: 'A page from the collection.' },
  { url: '/images/15.png', name: 'Rizalpabeto — Page 15', note: 'A page from the collection.' },
  { url: '/images/16.png', name: 'Rizalpabeto — Page 16', note: 'A page from the collection.' },
  { url: '/images/17.png', name: 'Rizalpabeto — Page 17', note: 'A page from the collection.' },
  { url: '/images/18.png', name: 'Rizalpabeto — Page 18', note: 'A page from the collection.' },
  { url: '/images/19.png', name: 'Rizalpabeto — Page 19', note: 'A page from the collection.' },
  { url: '/images/20.png', name: 'Rizalpabeto — Page 20', note: 'A page from the collection.' },
  { url: '/images/21.png', name: 'Rizalpabeto — Page 21', note: 'A page from the collection.' },
  { url: '/images/22.png', name: 'Rizalpabeto — Page 22', note: 'A page from the collection.' },
  { url: '/images/23.png', name: 'Rizalpabeto — Page 23', note: 'A page from the collection.' },
  { url: '/images/24.png', name: 'Rizalpabeto — Page 24', note: 'A page from the collection.' },
  { url: '/images/25.png', name: 'Rizalpabeto — Page 25', note: 'A page from the collection.' },
  { url: '/images/26.png', name: 'Rizalpabeto — Page 26', note: 'A page from the collection.' },
  { url: '/images/27.png', name: 'Rizalpabeto — Page 27', note: 'A page from the collection.' },
  { url: '/images/28.png', name: 'Rizalpabeto — Page 28', note: 'A page from the collection.' },
  { url: '/images/29.png', name: 'Rizalpabeto — Page 29', note: 'A page from the collection.' }
];

let pages = [...suppliedPages];
let activeIndex = 0;
let transitioning = false;

// DOM Elements
const topbar = document.querySelector('.topbar');
const intro = document.querySelector('#intro');
const gallery = document.querySelector('#gallery');
const painting = document.querySelector('#painting');
const currentNumber = document.querySelector('#currentNumber');
const totalNumber = document.querySelector('#totalNumber');
const noteIndex = document.querySelector('#noteIndex');
const noteTitle = document.querySelector('#noteTitle');
const noteCopy = document.querySelector('#noteCopy');
const progressBar = document.querySelector('#progressBar');
const nextButton = document.querySelector('#nextButton');
const prevButton = document.querySelector('#prevButton');
const ending = document.querySelector('#ending');
const bookScene = document.querySelector('.book-scene');
const soundButton = document.querySelector('#soundButton');

// Dynamically Inject the Heavy Fog Overlay
const fog = document.createElement('div');
fog.className = 'fog-overlay';
document.body.appendChild(fog);

// Initial Setup: Hide Gallery and Ending immediately
gallery.classList.add('is-hidden-section');
ending.classList.add('is-hidden-section');

// Audio Setup
const bgMusic = new Audio('/images/2.mp3');
bgMusic.loop = true;
bgMusic.volume = 0.6; 
bgMusic.play().catch(() => soundButton.classList.add('muted'));

function pad(value) {
  return String(value).padStart(2, '0');
}

// Pure Horizontal Gallery Sliding Logic
function showPage(index, direction = 1) {
  if (!pages.length || transitioning) return;
  if (index < 0) return; 

  activeIndex = index;
  const page = pages[activeIndex];
  transitioning = true;
  
  const oldImg = painting.querySelector('img');
  
  const newImg = document.createElement('img');
  newImg.src = page.url;
  newImg.alt = page.name;
  newImg.style.position = 'absolute';
  newImg.style.top = '0';
  newImg.style.left = '0';
  newImg.style.width = '100%';
  newImg.style.height = '100%';
  newImg.style.objectFit = 'contain';
  
  if (oldImg) {
    newImg.style.transform = `translateX(${direction * 100}%)`;
    newImg.style.transition = 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
  } else {
    newImg.style.transform = 'translateX(0)';
  }
  
  painting.appendChild(newImg);
  void newImg.offsetWidth; 
  
  if (oldImg) {
    oldImg.style.transition = 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.6s ease';
    oldImg.style.transform = `translateX(${-direction * 100}%)`;
    oldImg.style.opacity = '0';
    newImg.style.transform = 'translateX(0)';
  }
  
  window.setTimeout(() => {
    if (oldImg) oldImg.remove();
    transitioning = false;
  }, 600);

  currentNumber.textContent = pad(activeIndex + 1);
  totalNumber.textContent = pad(pages.length);
  noteIndex.textContent = pad(activeIndex + 1);
  noteTitle.textContent = page.name;
  noteCopy.textContent = page.note || 'A page from the collection.';
  progressBar.style.width = `${((activeIndex + 1) / pages.length) * 100}%`;
}

// Enter Exhibit Logic (100% Fog Cover -> Swap DOM -> Reveal)
function enterExhibit() {
  fog.classList.add('is-active'); // Fog rolls in
  
  setTimeout(() => {
    // We are now 100% blinded by the fog. Instantly swap the DOM.
    gallery.classList.remove('is-hidden-section');
    intro.classList.add('is-hidden-section');
    topbar.classList.add('is-hidden-section');
    window.scrollTo(0, 0); // Snap to top
    
    // Clear the fog
    fog.classList.remove('is-active'); 

  }, 800); // 800ms wait guarantees the CSS fog is completely solid
  
  if (bgMusic.paused) {
    bgMusic.play();
    soundButton.classList.remove('muted');
  }
}

// Next Button Logic (Final Fog Wipe to Ending)
function handleNext() {
  if (transitioning) return;
  
  if (activeIndex === pages.length - 1) {
    fog.classList.add('is-active'); // Fog rolls in
    
    setTimeout(() => {
      // 100% blinded by fog. Instantly swap the DOM to the ending.
      ending.classList.remove('is-hidden-section'); 
      gallery.classList.add('is-hidden-section');
      window.scrollTo(0, 0);
      
      // Clear the fog (this fade-out takes 0.8s in CSS)
      fog.classList.remove('is-active');
        
      // WAIT FOR THE FOG TO COMPLETELY CLEAR BEFORE CLOSING THE BOOK
      // 800ms for fog to fade + 200ms extra buffer for dramatic effect
      setTimeout(() => {
        bookScene.classList.add('is-closing', 'is-shining');
      }, 1000); 

    }, 800); // Wait for fog to be totally solid
    
  } else {
    // Normal horizontal slide within the gallery
    showPage(activeIndex + 1, 1);
  }
}

// Event Listeners
document.querySelector('#startButton').addEventListener('click', enterExhibit);

document.querySelector('#replayButton').addEventListener('click', () => {
    window.location.reload(); 
});

nextButton.addEventListener('click', handleNext);
prevButton.addEventListener('click', () => showPage(activeIndex - 1, -1));

document.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowRight') handleNext();
  if (event.key === 'ArrowLeft') showPage(activeIndex - 1, -1);
});

soundButton.addEventListener('click', () => {
  if (bgMusic.paused) {
    bgMusic.play();
    soundButton.classList.remove('muted');
  } else {
    bgMusic.pause();
    soundButton.classList.add('muted');
  }
});

// Initialize display on load
showPage(0);