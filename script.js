/* ============================================================
   SCRIPT.JS — All JavaScript for the Animal World website

   This file has THREE jobs:
   1. scrollTo()      — smooth scroll when a nav link is clicked
   2. showFact()      — show a random animal fact on button click
   3. handleSubmit()  — handle the contact form submission
   4. (Bonus) Intersection Observer — highlight the active nav link
============================================================ */


/* ── JOB 1: scrollTo(sectionId) ───────────────────────────────
   Called by onclick="scrollTo('types')" on each nav link.
   
   Steps:
   1. Receive the section id as a text string (e.g. "gallery")
   2. Use document.getElementById() to find that HTML element
   3. Call .scrollIntoView() to animate the page scroll
──────────────────────────────────────────────────────────── */
function scrollTo(sectionId) {
  // Find the HTML element with the matching id attribute
  var targetSection = document.getElementById(sectionId);

  // Only scroll if the element was actually found
  if (targetSection) {
    targetSection.scrollIntoView({
      behavior: 'smooth', // 'smooth' = animated scroll (vs 'auto' = instant jump)
      block: 'start'      // align the top of the section to the top of the screen
    });
  }
}


/* ── JOB 2: showFact() ────────────────────────────────────────
   Called by onclick="showFact()" on the Fun Facts button.

   Steps:
   1. We have an array (list) of animal facts
   2. Pick a random index number from that array
   3. Put the chosen fact into the <p id="fact-display"> element
──────────────────────────────────────────────────────────── */

// An array is a list of items stored in one variable.
// Each item sits between " " and is separated by a comma.
var animalFacts = [
  "🐘 Elephants are the only animals that cannot jump.",
  "🦈 A group of sharks is called a 'shiver'.",
  "🐙 Octopuses have three hearts and blue blood.",
  "🦒 A giraffe's tongue is about 45–50 cm long and is dark blue or purple.",
  "🐧 Penguins propose to their mates by giving them a pebble.",
  "🐝 Honeybees can recognise human faces.",
  "🦁 A lion's roar can be heard from 8 kilometres away.",
  "🐸 A group of frogs is called an 'army'.",
  "🦋 Butterflies taste with their feet.",
  "🐬 Dolphins sleep with one eye open.",
  "🦜 African Grey Parrots can learn up to 1,000 words.",
  "🐠 Clownfish can change their gender during their lifetime."
];

function showFact() {
  // Math.random() gives a decimal between 0 and 1 (e.g. 0.73)
  // Multiply by the number of facts: 0.73 × 12 = 8.76
  // Math.floor() rounds it DOWN to the nearest whole number: 8
  // So we get a random index from 0 to 11 (the valid positions in our array)
  var randomIndex = Math.floor(Math.random() * animalFacts.length);

  // Use the random index to pick one fact from the array
  var chosenFact = animalFacts[randomIndex];

  // Find the <p id="fact-display"> element in the HTML
  var factDisplay = document.getElementById('fact-display');

  // Set its text content to the chosen fact
  factDisplay.textContent = chosenFact;

  // Add a quick fade-in animation by toggling a style
  // First remove any existing animation, then re-add it
  factDisplay.style.animation = 'none';
  // A tiny timeout lets the browser "reset" before adding the animation again
  setTimeout(function () {
    factDisplay.style.animation = 'fadeIn 0.5s ease';
  }, 10);
}

// Inject the fadeIn keyframe animation into the page via JavaScript
// (We keep it here so all fact-related code is in one place)
var styleTag = document.createElement('style');
styleTag.textContent = '@keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }';
document.head.appendChild(styleTag);


/* ── JOB 3: handleSubmit(event) ───────────────────────────────
   Called by onsubmit="return handleSubmit(event)" on the form.
   The 'event' object is automatically passed by the browser.

   Steps:
   1. event.preventDefault() stops the page from reloading
   2. Read what the user typed into each input field
   3. Log it to the browser's Console (View → Developer Tools)
   4. Show a success message on the page
   5. Clear the form so it's empty again
──────────────────────────────────────────────────────────── */
function handleSubmit(event) {
  // Prevent the default browser behaviour (which would reload the page)
  event.preventDefault();

  // Read the value (text) from each input field using their id
  var name    = document.getElementById('name').value;
  var email   = document.getElementById('email').value;
  var message = document.getElementById('message').value;

  // Log to the browser Console — open DevTools (F12) → Console tab to see this
  console.log('--- New Message Received ---');
  console.log('Name:',    name);
  console.log('Email:',   email);
  console.log('Message:', message);

  // Find the success message paragraph and display a thank-you note
  var successMsg = document.getElementById('success-msg');
  successMsg.textContent = '✅ Thank you, ' + name + '! We received your message.';

  // Clear all form fields using the built-in .reset() method
  document.getElementById('contact-form').reset();

  // After 5 seconds (5000 ms), hide the success message automatically
  // setTimeout(function, delay_in_milliseconds) runs code after a delay
  setTimeout(function () {
    successMsg.textContent = ''; // clear the text
  }, 5000);

  // Return false for extra safety — prevents any accidental page reload
  return false;
}


/* ── BONUS: Highlight active nav link while scrolling ──────────
   This uses the IntersectionObserver API — a built-in browser
   tool that tells us when an element becomes visible on screen.

   How it works:
   - We "observe" (watch) each section
   - When a section becomes visible, we find its matching nav link
   - We add the class "active" to that link (CSS colours it green)
   - We remove "active" from all other links
──────────────────────────────────────────────────────────── */

// The IDs of all sections we want to watch
var sections = ['home', 'types', 'gallery', 'funfacts', 'contact'];

// Observer settings:
// rootMargin shrinks the detection zone so the link updates
// slightly before the section fully reaches the top
var observerSettings = {
  root: null,                           // watch relative to the browser window
  rootMargin: '-64px 0px -45% 0px',    // offset by navbar height (64px) at top
  threshold: 0                          // trigger as soon as any part is visible
};

// This function runs every time a section enters or exits the screen
var observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      // Get the id of the section now on screen (e.g. "gallery")
      var activeId = entry.target.id;

      // Loop through ALL nav links and remove the active class from each
      document.querySelectorAll('.nav-links a').forEach(function (link) {
        link.classList.remove('active');
      });

      // Find the nav link whose href ends with "#activeId" and highlight it
      var activeLink = document.querySelector('.nav-links a[href="#' + activeId + '"]');
      if (activeLink) {
        activeLink.classList.add('active');
      }
    }
  });
}, observerSettings);

// Start observing each section
sections.forEach(function (id) {
  var el = document.getElementById(id);
  if (el) {
    observer.observe(el);
  }
});

// Inject CSS for the active nav link state
var activeStyle = document.createElement('style');
activeStyle.textContent = '.nav-links a.active { color: #3a7d44; border-bottom: 2px solid #3a7d44; }';
document.head.appendChild(activeStyle);