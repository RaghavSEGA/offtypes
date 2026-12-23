const search = document.querySelector("#search");
const type = document.querySelector("#type");
const count = document.querySelector("#count");
const gallery = document.querySelector("#gallery");

const unique = list => [...new Set(list)].sort();

// "Hop's Corviknight" -> "Corviknight", so trainers' Pokémon share a heading
const pokemon = card => card[0].replace(/^.+'s /, "");

for (const t of unique(cards.map(card => card[1]))) {
  type.add(new Option(t));
}

function cardHtml([name, type, set, path, link]) {
  const image = link || `https://assets.tcgdex.net/en/${path}/high.webp`;
  const number = path.split("/").pop();
  return `
    <a href="${image}" target="_blank">
      <img src="${image}" alt="${name}" loading="lazy">
      ${name.includes("'s ") ? `<b>${name}</b><br>` : ""}${type}<br>${set} ${number}
    </a>`;
}

function render() {
  const text = search.value.trim().toLowerCase();
  const shown = cards.filter(([name, cardType]) =>
    name.toLowerCase().includes(text) && (!type.value || cardType === type.value)
  );

  count.textContent = shown.length ? `${shown.length} of ${cards.length} cards` : "No cards found";
  gallery.innerHTML = unique(shown.map(pokemon)).map(name => `
    <section>
      <h2>${name}</h2>
      <div class="cards">${shown.filter(card => pokemon(card) === name).map(cardHtml).join("")}</div>
    </section>`).join("");
  scrollTo(0, 0);
}

search.addEventListener("input", render);
type.addEventListener("change", render);
render();
