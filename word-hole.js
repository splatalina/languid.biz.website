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



const vocabulary = [
  {
    english: ["Pace yourself"],
    spanish: ["Tome su tiempo", "Vaya a su ritmo"],
    grammar: "V",
    note: "Used to encourage someone not to rush or overexert themselves."
  },
  {
    english: ["Refrain"],
    spanish: ["Abstenerse"],
    grammar: "V"
  },
  {
    english: ["To seek assistance/go somewhere"],
    spanish: ["Acudir"],
    grammar: "V"
  },
  {
    english: ["Steward"],
    spanish: ["Administrar", "Gestionar", "Custodiar"],
    grammar: "V",
    note: "Implies responsible management or care of resources entrusted to someone."
  },
  {
    english: ["Quashed"],
    spanish: ["Anulad(a/o/e)", "Desestimad(a/o/e)", "Sofocad(a/o/e)"],
    grammar: "ADJ (P.P.)",
    note: "'Desestimado' can describe a dismissed legal claim; 'anulado' an overturned decision; 'sofocado' a suppressed protest."
  },
  {
    english: ["Ingrained"],
    spanish: ["Arraigad(a/o/e)"],
    grammar: "ADJ",
    note: "Describes habits, beliefs, or attitudes that are deeply established."
  },
  {
    english: ["Wary"],
    spanish: ["Cautelos(a/o/e)", "Desconfiad(a/o/e)", "Recelos(a/o/e)"],
    grammar: "ADJ",
    note: "'Desconfiado' and 'receloso' emphasize suspicion; 'cauteloso' emphasizes caution."
  },
  {
    english: ["Supportive"],
    spanish: ["De apoyo", "Comprensiv(a/o/e)", "Que brinda apoyo"],
    grammar: "ADJ",
    note: "'Comprensivo' often describes an understanding person; 'de apoyo' can describe an environment or service."
  },
  {
    english: ["Triggers"],
    spanish: ["Desencadenantes", "Detonantes"],
    grammar: "N",
    note: "Often used for stimuli that provoke emotional, psychological, or physical reactions."
  },
  {
    english: ["Distraught"],
    spanish: ["Angustiad(a/o/e)", "Desconsolad(a/o/e)", "Consternad(a/o/e)"],
    grammar: "ADJ"
  },
  {
    english: ["Detach"],
    spanish: ["Desprender", "Separar", "Desvincular"],
    grammar: "V",
    note: "'Desprender' and 'separar' can be physical; 'desvincular' often refers to relationships or associations."
  },
  {
    english: ["Dissipate"],
    spanish: ["Disipar", "Disiparse", "Desvanecerse"],
    grammar: "V",
    note: "'Disiparse' and 'desvanecerse' describe something fading or dispersing on its own."
  },
  {
    english: ["Pour down"],
    spanish: ["Diluviar", "Llover a cántaros"],
    grammar: "V",
    note: "Used for very heavy rainfall."
  },
  {
    english: ["Address"],
    spanish: ["Abordar", "Tratar", "Atender"],
    grammar: "V",
    note: "For addressing an issue or problem. 'Dirigirse a' is used when addressing a person."
  },
  {
    english: ["Erode"],
    spanish: ["Erosionar", "Erosionarse"],
    grammar: "V"
  },
  {
    english: ["Explode"],
    spanish: ["Estallar", "Explotar"],
    grammar: "V"
  },
  {
    english: ["Stewardship"],
    spanish: ["Gestión responsable", "Administración responsable"],
    grammar: "N",
    note: "Responsible care or management of resources, institutions, or the environment."
  },
  {
    english: ["Envision"],
    spanish: ["Imaginarse", "Visualizar"],
    grammar: "V"
  },
  {
    english: ["Resourcefulness"],
    spanish: ["Ingeniosidad", "Inventiva"],
    grammar: "N",
    note: "The ability to find creative, practical solutions with available resources."
  },
  {
    english: ["Snapshot"],
    spanish: ["Instantánea"],
    grammar: "N",
    note: "Can mean a photograph or a brief picture of a situation at a particular moment."
  },
  {
    english: ["Fenceline"],
    spanish: ["Línea de cerco", "Línea de cerca"],
    grammar: "N"
  },
  {
    english: ["Keychain"],
    spanish: ["Llavero"],
    grammar: "N"
  },
  {
    english: ["Locator"],
    spanish: ["Localizador"],
    grammar: "N"
  },
  {
    english: ["Nuance", "Subtlety"],
    spanish: ["Matiz", "Matices"],
    grammar: "N",
    note: "'Hue' can also mean 'matiz' when discussing color, but is not generally interchangeable with 'nuance'."
  },
  {
    english: ["Slighted"],
    spanish: ["Menospreciad(a/o/e)", "Desairad(a/o/e)"],
    grammar: "ADJ (P.P.)",
    note: "'Desairado' emphasizes feeling snubbed or overlooked; 'menospreciado' emphasizes being undervalued."
  },
  {
    english: ["Mold", "Cast"],
    spanish: ["Molde"],
    grammar: "N"
  },
  {
    english: ["Social background"],
    spanish: ["Origen social"],
    grammar: "N"
  },
  {
    english: ["Landscape", "Lay of the land"],
    spanish: ["Panorama", "Paisaje"],
    grammar: "N",
    note: "'Paisaje' is literal; 'panorama' or 'situación general' can describe the broader circumstances."
  },
  {
    english: ["Prayer"],
    spanish: ["Plegaria", "Oración"],
    grammar: "N"
  },
  {
    english: ["Postpone"],
    spanish: ["Postergar", "Posponer", "Aplazar"],
    grammar: "V"
  },
  {
    english: ["Article of clothing", "Garment"],
    spanish: ["Prenda de vestir"],
    grammar: "N"
  },
  {
    english: ["Bow (boat)"],
    spanish: ["Proa"],
    grammar: "N"
  },
  {
    english: ["Enact"],
    spanish: ["Promulgar", "Aprobar"],
    grammar: "V",
    note: "'Aprobar' means pass a law; 'promulgar' means formally enact or proclaim it. The steps can differ by legal system."
  },
  {
    english: ["Proselytizing"],
    spanish: ["Proselitismo"],
    grammar: "N",
    note: "'Hacer proselitismo' is the corresponding verbal expression."
  },
  {
    english: ["Stem from"],
    spanish: ["Provenir de", "Derivarse de"],
    grammar: "V"
  },
  {
    english: ["Highlight"],
    spanish: ["Punto culminante", "Aspecto llamativo"],
    grammar: "N",
    note: "The most memorable or important part of an event or experience."
  },
  {
    english: ["Receiver (electronic device)"],
    spanish: ["Receptor"],
    grammar: "N"
  },
  {
    english: ["Sender"],
    spanish: ["Remitente"],
    grammar: "N"
  },
  {
    english: ["Non-judgmentally"],
    spanish: ["Sin emitir juicios", "Sin juzgar"],
    grammar: "ADV",
    note: "Common in counseling, healthcare, and supportive communication."
  },
  {
    english: ["Synonym"],
    spanish: ["Sinónimo"],
    grammar: "N"
  },
  {
    english: ["Exceed"],
    spanish: ["Sobrepasar", "Superar", "Exceder"],
    grammar: "V"
  },
  {
    english: ["Overlap"],
    spanish: ["Solapar", "Superponerse"],
    grammar: "V"
  },
  {
    english: ["Translated closed captions"],
    spanish: ["Subtítulos traducidos"],
    grammar: "N",
    note: "Closed captions may include sound descriptions and speaker identification, unlike ordinary subtitles."
  },
  {
    english: ["Surplus"],
    spanish: ["Superávit", "Excedente", "Exceso", "Sobrante"],
    grammar: "N",
    note: "'Superávit' is common in financial contexts; 'excedente' is a more general term."
  },
  {
    english: ["Overlap"],
    spanish: ["Superposición"],
    grammar: "N"
  },
  {
    english: ["Flag"],
    spanish: ["Señalar", "Marcar"],
    grammar: "V",
    note: "Often means drawing attention to an issue or marking something for review."
  },
  {
    english: ["Highlight"],
    spanish: ["Destacar", "Resaltar"],
    grammar: "V"
  },
  {
    english: ["Whistleblower"],
    spanish: ["Denunciante"],
    grammar: "N",
    note: "Alguien que denuncia sospechas de irregularidades, a menudo dentro de una organización. Not every 'denunciante' is a 'whistleblower'."
  },
  {
    english: ["Fall through the cracks"],
    spanish: ["Quedar desatendid(a/o/e)", "Pasar inadvertid(a/o/e)", "Quedar fuera del sistema"],
    grammar: "V",
    note: "Describes someone or something overlooked or neglected because of gaps in a system."
  }
];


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
