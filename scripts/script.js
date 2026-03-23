// DOM Elements ----------------------------
let title = document.getElementById("title");
let input = document.getElementById("inputBox");
let form = document.querySelector("form");
let list = document.querySelector("ul");
let modalBtn = document.getElementById("modal");
let popup = document.querySelector(".popup");
let body = document.querySelector("body");

// As a user, I want to click a listitem, and have it crossed out with a strikethrough

// Form Logic ------------------------------
form.addEventListener("submit", handleSubmit);

// List logic ------------------------------
// Event delegation example
//event is on the whole list (ul), and delegates event to each listItem (li)
list.addEventListener("click", handleClick);

modalBtn.addEventListener("click", () => {
  popup.classList.toggle("hide");

  // setting attribute onto a DOM node
  console.log(modalBtn.setAttribute("disabled", true));

  // let frag = document.createDocumentFragment();

  // for (let i = 0; i < 5; i++) {
  //   let header = document.createElement("h1");
  //   header.textContent = "Me Again";
  //   frag.appendChild(header);
  // }

  // body.appendChild(frag);
});

// Event Handlers -------------------------
function handleSubmit(event) {
  // Prevents the default action of a element (forms default action is to refresh page)
  event.preventDefault();
  let listItem = createLI(input.value);

  input.value = "";
  input.focus();
  list.appendChild(listItem);
}

function handleClick(e) {
  e.target.classList.toggle("crossOff");
}

function createLI(text) {
  let newLi = document.createElement("li");
  newLi.textContent = text;

  return newLi;
}
