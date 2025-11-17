// Google Sheets CSV -osoite
const sheetUrl =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vQu9ZkWP4uWfNEBz72s-dH66CfscrhSPcgiK7sKbKmNhEyCJKID3B6EcrNw2kpHP0hWwXWOMUw-h_7g/pub?output=csv";

let categories = {}; // tänne tulee { all: [...], basic:[...], ... }

// Lataa sheet
async function loadQuestions() {
  const response = await fetch(sheetUrl);
  const csv = await response.text();

  const rows = csv.trim().split("\n").map(r => r.split(",")[0].trim());

  let currentCategory = null;

  rows.forEach(line => {
    if (!line) return;

    // KATEGORIA = rivi jossa EI OLE ? lopussa
    if (!line.endsWith("?")) {
      currentCategory = line.toLowerCase();
      if (!categories[currentCategory]) categories[currentCategory] = [];
    }

    // KYSYMYS = rivi jossa on ?
    else {
      if (currentCategory) {
        categories[currentCategory].push(line);
      }
    }
  });

  populateDropdown();
}

// Lisää kategoriat dropdowniin
function populateDropdown() {
  const select = document.getElementById("category");

  const order = ["all", "basic", "deepfake", "copyright", "privacy", "future"];

  order.forEach(cat => {
    if (categories[cat]) {
      const option = document.createElement("option");
      option.value = cat;
      option.textContent = cat.toUpperCase();
      select.appendChild(option);
    }
  });
}

// Arvo kysymys
function randomQuestion() {
  const select = document.getElementById("category");
  const category = select.value;

  const list = categories[category];
  if (!list || list.length === 0) return;

  const question = list[Math.floor(Math.random() * list.length)];

  const box = document.getElementById("question-box");
  box.classList.remove("visible");
  setTimeout(() => {
    box.textContent = question;
    box.classList.add("visible");
  }, 150);
}

// Nappi
document.getElementById("random-btn").addEventListener("click", randomQuestion);

// Lataa kysymykset
loadQuestions();
