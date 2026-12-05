/*
CSS
  Hide #bye and #card as default

ON LOAD
  Attach welcome button functionality to #consult addEventListener("click", showRandomCard)
  #exit-button.addEventListener("click", sayBye) <- we'll define say by to show #bye and hide others
  attach otra vez to showRandomCard

showRandomCard(){
  - get the full card list
  - pick one at random
  - populate #first-card etc...
  - handle timing/delay
    0. hide 2,3,4
    1. first card + part of speech
    2. last-card
    3. bottom border
    4. otra vez
}

sayBye(){
}
*/

const cards = document.querySelectorAll("#cards > div");
const consult = document.querySelector("#consult-button");
const dontFear = document.querySelector("#titulo");
const cardsContainer = document.querySelector("#cards");

let revealTimer = null;

// Prepare each card once, using your existing HTML
cards.forEach(card => {
  const paragraphs = Array.from(card.querySelectorAll("p"));
  const english = paragraphs[0];
  const spanish = paragraphs.filter(p =>
    p !== english && !p.querySelector("button")
  );
  const buttonParagraph = paragraphs.find(p => p.querySelector("button"));

  // Extract the part of speech from the English word
  const englishText = english.textContent
    .replace(/☉/g, "")
    .trim();

  const partOfSpeech = englishText.match(/\((N|V|ADJ|ADV(?:\s*-\s*P\.P\.)?)\)$/);

  const label = partOfSpeech ? partOfSpeech[0] : "";

  // Remove the old decorations and part-of-speech label
  english.textContent = englishText
    .replace(/\s*\((N|V|ADJ|ADV(?:\s*-\s*P\.P\.)?)\)$/, "")
    .trim();

  spanish.forEach(p => {
    p.textContent = p.textContent.replace(/☉/g, "").trim();
  });

  // Create permanent decorative borders
  const topBorder = document.createElement("p");
  topBorder.className = "circumpunct top-border";
  topBorder.textContent = "☉ ".repeat(13).trim();

  const bottomBorder = document.createElement("p");
  bottomBorder.className = "circumpunct bottom-border";
  bottomBorder.textContent = "☉ ".repeat(13).trim();

  // Separate part-of-speech label
  const grammar = document.createElement("span");
  grammar.className = "grammar";
  grammar.textContent = label;

  card.prepend(topBorder);
  card.insertBefore(bottomBorder, buttonParagraph);

  card.dataset.ready = "true";
  card.style.display = "none";

  // Save references for later
  card._english = english;
  card._spanish = spanish;
  card._buttonParagraph = buttonParagraph;
  card._grammar = grammar;
  card._topBorder = topBorder;
  card._bottomBorder = bottomBorder;
});

function showRandomCard() {
  cardsContainer.classList.add("active");

  consult.style.display = "none";
  dontFear.style.display = "none";

  clearTimeout(revealTimer);

  cards.forEach(card => {
    card.style.display = "none";
  });

  const randomIndex = Math.floor(Math.random() * cards.length);
  const card = cards[randomIndex];

  const english = card._english;
  const spanish = card._spanish;
  const buttonParagraph = card._buttonParagraph;
  const grammar = card._grammar;

  // Randomly choose the starting language
  const spanishFirst = Math.random() < 0.5;

  const prompts = spanishFirst ? spanish : [english];
  const translations = spanishFirst ? [english] : spanish;

  // Clear previous roles and hide vocabulary
  [english, ...spanish].forEach(p => {
    p.classList.remove("prompt", "translation", "first-translation");
    p.style.display = "none";
  });

  buttonParagraph.style.display = "none";

  // Rebuild the card in the correct order
  card.replaceChildren();

  card.appendChild(card._topBorder);

  prompts.forEach(p => {
    p.classList.add("prompt");
    p.style.display = "block";
    card.appendChild(p);
  });

  // Put grammar immediately after the prompt
  grammar.style.display = labelVisible(grammar) ? "block" : "none";
  card.appendChild(grammar);

  translations.forEach((p, index) => {
    p.classList.add("translation");

    if (index === 0) {
      p.classList.add("first-translation");
    }

    card.appendChild(p);
  });

  card.appendChild(card._bottomBorder);
  card.appendChild(buttonParagraph);

  card.style.display = "block";

  // Reveal translations and bottom border after 3 seconds
  card._bottomBorder.style.display = "none";

  revealTimer = setTimeout(() => {
    translations.forEach(p => {
      p.style.display = "block";
    });

    card._bottomBorder.style.display = "block";
    buttonParagraph.style.display = "block";
  }, 3000);
}

function labelVisible(grammar) {
  return grammar.textContent.trim() !== "";
}

// Click the oracle image to begin
consult.addEventListener("click", showRandomCard);

// Click Otra vez for another random card
cards.forEach(card => {
  const button = card.querySelector("button");

  button.addEventListener("click", event => {
    event.preventDefault();
    showRandomCard();
  });
});
