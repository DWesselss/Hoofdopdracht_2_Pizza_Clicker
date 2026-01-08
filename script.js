let pizzas = 0;

let titleEl = document.getElementById("title");
let messageEl = document.getElementById("message");

let addBtn = document.getElementById("addBtn");
let resetBtn = document.getElementById("resetBtn");

let overlayEl = document.getElementById("overlay");
let againBtn = document.getElementById("againBtn");

function updateUI() {

  if (pizzas === 1) {
    titleEl.innerHTML = pizzas + " pizza!";
  } else {
    titleEl.innerHTML = pizzas + " pizza’s!";
  }

  if (pizzas === 0) {
    messageEl.innerHTML = "Klik op de knop voor pizza.";
  } else if (pizzas < 5) {
    messageEl.innerHTML = "Lekker bezig 😄";
  } else if (pizzas < 10) {
    messageEl.innerHTML = "Dat begint ergens op te lijken 😋";
  } else if (pizzas < 20) {
    messageEl.innerHTML = "Wow, pizza-machine!";
  } else {
    messageEl.innerHTML = "Klasse-traktatie! 🍕🔥";
  }

  if (pizzas >= 20) {
    document.body.style.background = "#fff0f0";
  } else if (pizzas >= 10) {
    document.body.style.background = "#fff7e6";
  } else if (pizzas >= 5) {
    document.body.style.background = "#f2fff2";
  } else {
    document.body.style.background = "#fafafa";
  }

  if (pizzas >= 10) {
    overlayEl.style.display = "grid";
  } else {
    overlayEl.style.display = "none";
  }
}

function addPizza() {
  pizzas = pizzas + 1;
  updateUI();
}

function resetGame() {
  pizzas = 0;
  updateUI();
}

addBtn.onclick = addPizza;
resetBtn.onclick = resetGame;
againBtn.onclick = resetGame;

updateUI();