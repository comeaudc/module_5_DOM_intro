// // Task
// Create a shopping list that allows users to:

// ✅ Add items dynamically with an input field.
// ✅ Remove individual items using event delegation.
// ✅ Toggle the “purchased” state of items with dynamic styling.

// DOM Elements ----------------------------------------
let form = document.querySelector("form");
let input = document.getElementById("textInput");
let list = document.getElementById("list");

input.focus(); // focus cursor on input

// JS Event Logic ---------------------------------------
form.addEventListener("submit", handleSubmit);
list.addEventListener("click", handleRemove);
list.addEventListener("click", handlePurchased);

// Event Handler Function -------------------------------
function handleSubmit(evt) {
  evt.preventDefault();

  if (input.value === "") return;
  addListItem(input.value);
  input.value = "";
  input.focus();
}

function handlePurchased(e){
    e.target.classList.toggle('crossOff')
}

function handleRemove(evt) {
  // If not button return and do NOTHING
  if (evt.target.localName !== "button") return

  list.removeChild(evt.target.parentNode);
}

// Helper Functions ------------------------------------
function addListItem(text) {
  let listItem = document.createElement("li");
  let removeBtn = document.createElement("button");

  listItem.textContent = text;

  removeBtn.textContent = "Remove Item";
  listItem.appendChild(removeBtn);

  list.appendChild(listItem);
}
