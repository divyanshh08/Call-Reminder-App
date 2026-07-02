/*

// ============================================
// DATA
// ============================================
// Each call entry's priority drives the colored dot AND card accent.
// priority values: "emergency" | "important" | "urgent" | "no-rush"

let calls = [
  { id: 1, image: "https://i.pravatar.cc/100?img=5",  name: "Fatima Uma",   homeTown: "Singapore", bookings: 3, purpose: "Follow-up consult", priority: "urgent" },
  { id: 2, image: "https://i.pravatar.cc/100?img=12", name: "Aarav Mehta",  homeTown: "Mumbai",     bookings: 1, purpose: "First appointment",  priority: "emergency" },
  { id: 3, image: "https://i.pravatar.cc/100?img=20", name: "Lena Cho",     homeTown: "Seoul",      bookings: 5, purpose: "Routine checkup",    priority: "important" },
  { id: 4, image: "https://i.pravatar.cc/100?img=33", name: "Omar Said",    homeTown: "Dubai",      bookings: 2, purpose: "Reschedule",         priority: "no-rush" },
  { id: 5, image: "https://i.pravatar.cc/100?img=45", name: "Priya Nair",   homeTown: "Kochi",      bookings: 4, purpose: "Lab results",        priority: "important" },
  { id: 6, image: "https://i.pravatar.cc/100?img=51", name: "Ben Carter",   homeTown: "Toronto",    bookings: 1, purpose: "New patient intake",  priority: "urgent" },
  { id: 7, image: "https://i.pravatar.cc/100?img=60", name: "Zoya Khan",    homeTown: "Lahore",     bookings: 6, purpose: "Annual review",       priority: "no-rush" },
];

// Index of the call currently at the FRONT of the visible 3-card stack.
let startIndex = 0;

// ============================================
// DOM REFS
// ============================================
const cardStack = document.getElementById("cardStack");
const upBtn = document.getElementById("upBtn");
const downBtn = document.getElementById("downBtn");
const addBtn = document.getElementById("addBtn");
const modalOverlay = document.getElementById("modalOverlay");
const closeModalBtn = document.getElementById("closeModalBtn");
const newCallForm = document.getElementById("newCallForm");

// ============================================
// RENDERING
// ============================================

function buildCardElement(call, stackPosition) {
  const card = document.createElement("div");
  card.className = "call-card";
  card.dataset.priority = call.priority;
  card.dataset.stackPosition = stackPosition;
  card.dataset.id = call.id;

  card.innerHTML = `
    <div class="call-card__top">
      <img class="call-card__avatar" src="${call.image}" alt="${call.name}">
    </div>
    <h3 class="call-card__name">${call.name}</h3>

    <div class="call-card__row">
      <span class="call-card__label">Home town</span>
      <span class="call-card__value">${call.homeTown}</span>
    </div>
    <div class="call-card__row">
      <span class="call-card__label">Bookings</span>
      <span class="call-card__value">${call.bookings} times</span>
    </div>

    <div class="call-card__actions">
      <button class="btn btn--call" type="button">
        <span class="btn-icon">&#128222;</span> Call
      </button>
      <button class="btn btn--message" type="button">Message</button>
    </div>
  `;

  return card;
}

function renderStack() {
  cardStack.innerHTML = "";

  const total = calls.length;
  if (total === 0) return;

  // How many cards to show behind the front one (2 = total of 3 visible).
  const visibleCount = Math.min(3, total);

  // Render back-to-front so the front card (position 0) ends up on top in the DOM/z-index.
  for (let i = visibleCount - 1; i >= 0; i--) {
    const callIndex = (startIndex + i) % total;
    const card = buildCardElement(calls[callIndex], i);
    cardStack.appendChild(card);
  }
}

// ============================================
// UP / DOWN NAVIGATION
// ============================================
// "Down" brings the next card in the array to the front (stack moves forward).
// "Up" brings the previous card back to the front.
// Wraps around so you can keep scrolling endlessly through 7-8 cards.

function goDown() {
  const total = calls.length;
  if (total === 0) return;
  startIndex = (startIndex + 1) % total;
  renderStack();
}

function goUp() {
  const total = calls.length;
  if (total === 0) return;
  startIndex = (startIndex - 1 + total) % total;
  renderStack();
}

downBtn.addEventListener("click", goDown);
upBtn.addEventListener("click", goUp);

// ============================================
// MODAL: OPEN / CLOSE
// ============================================

function openModal() {
  modalOverlay.classList.add("active");
}

function closeModal() {
  modalOverlay.classList.remove("active");
  newCallForm.reset();
}

addBtn.addEventListener("click", openModal);
closeModalBtn.addEventListener("click", closeModal);

// Click outside the modal box closes it too.
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) closeModal();
});

// ============================================
// FORM SUBMIT: CREATE NEW CALL CARD
// ============================================

newCallForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const imageUrl = document.getElementById("imageUrl").value.trim();
  const fullName = document.getElementById("fullName").value.trim();
  const homeTown = document.getElementById("homeTown").value.trim();
  const purpose = document.getElementById("purpose").value.trim();

  // Only one category is meant to apply per call — if the user checks
  // multiple boxes, take the highest-priority one that's checked.
  const priorityOrder = ["emergency", "urgent", "important", "no-rush"];
  const checked = Array.from(
    newCallForm.querySelectorAll('input[name="category"]:checked')
  ).map((cb) => cb.value);

  const priority = priorityOrder.find((p) => checked.includes(p)) || "no-rush";

  if (!fullName) {
    alert("Please enter a full name.");
    return;
  }

  const newCall = {
    id: Date.now(),
    image: imageUrl || "https://i.pravatar.cc/100?img=1",
    name: fullName,
    homeTown: homeTown || "—",
    bookings: 0,
    purpose: purpose || "",
    priority,
  };

  calls.push(newCall);

  // Bring the new card to the front of the stack so the user sees it right away.
  startIndex = calls.length - 1;
  renderStack();
  closeModal();
});

// ============================================
// INITIAL RENDER
// ============================================
renderStack();

*/

// new cards create karne hai, data local storage mein save karna hai
// localstorage se hi cards ko show karna hai
// buttons ko handle karna hai
// filters ko handle karna hai

let addNote = document.getElementById("addBtn");
let newForm = document.getElementById("modalOverlay");
let newCallModal = document.getElementById("newCallModal");
let closeForm = document.getElementById("closeModalBtn");
let form = document.getElementById("newCallForm");
const imageUrl = document.querySelector("#imageUrl");
const fullName = document.querySelector("#fullName");
const homeTown = document.querySelector("#homeTown");
const purpose = document.querySelector("#purpose");
const sumbitBtn = document.querySelector(".submit-btn");

// Open Modal
addNote.addEventListener("click", function () {
  newForm.style.display = "flex";
});

// Close Modal
closeForm.addEventListener("click", function () {
  newForm.style.display = "none";
});

// Save to Local Storage
function saveToLocalStorage(obj) {
  let oldTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  oldTasks.push(obj);
  localStorage.setItem("tasks", JSON.stringify(oldTasks));
}

// Form Submission
form.addEventListener("submit", function (evt) {
  evt.preventDefault();

  const selectedCategory = document.querySelector(
    'input[name="category"]:checked'
  );

  if (
    imageUrl.value.trim() === "" ||
    fullName.value.trim() === "" ||
    homeTown.value.trim() === "" ||
    purpose.value.trim() === "" ||
    !selectedCategory
  ) {
    alert("Please fill all the fields.");
    return;
  }

  saveToLocalStorage({
    imageUrl: imageUrl.value,
    fullName: fullName.value,
    homeTown: homeTown.value,
    purpose: purpose.value,
    category: selectedCategory.value,
  });

  form.reset();
  newForm.style.display = "none";
  
  // Re-render cards immediately after saving
  showCards(); 
});

// Render Cards to UI
function showCards() {
  const cardStack = document.getElementById("cardStack");
  cardStack.innerHTML = ""; // Clear existing cards to prevent duplicates on re-render

  let allTasks = JSON.parse(localStorage.getItem("tasks")) || [];

  allTasks.forEach(function (task) {
    const callCard = document.createElement("div");
    callCard.classList.add("call-card");
    callCard.dataset.priority = task.category; // Uses dynamic priority

    // Top section
    const cardTop = document.createElement("div");
    cardTop.classList.add("call-card__top");

    const avatar = document.createElement("img");
    avatar.classList.add("call-card__avatar");
    avatar.src = task.imageUrl;
    avatar.alt = task.fullName;

    cardTop.appendChild(avatar);

    // Name
    const name = document.createElement("h3");
    name.classList.add("call-card__name");
    name.textContent = task.fullName;

    // Home town row
    const homeTownRow = document.createElement("div");
    homeTownRow.classList.add("call-card__row");

    const homeTownLabel = document.createElement("span");
    homeTownLabel.classList.add("call-card__label");
    homeTownLabel.textContent = "Home town";

    const homeTownValue = document.createElement("span");
    homeTownValue.classList.add("call-card__value");
    homeTownValue.textContent = task.homeTown;

    homeTownRow.append(homeTownLabel, homeTownValue);

    // Purpose row (Fixed: Changed from Bookings to Purpose)
    const purposeRow = document.createElement("div");
    purposeRow.classList.add("call-card__row");

    const purposeLabel = document.createElement("span");
    purposeLabel.classList.add("call-card__label");
    purposeLabel.textContent = "Purpose";

    const purposeValue = document.createElement("span");
    purposeValue.classList.add("call-card__value");
    purposeValue.textContent = task.purpose; // Fixed variable mapping

    purposeRow.append(purposeLabel, purposeValue);

    // Actions
    const actions = document.createElement("div");
    actions.classList.add("call-card__actions");

    // Call button
    const callBtn = document.createElement("button");
    callBtn.classList.add("btn", "btn--call");

    const callIcon = document.createElement("span");
    callIcon.classList.add("btn-icon");
    callIcon.innerHTML = "&#128222;";

    callBtn.append(callIcon, " Call");

    // Message button
    const messageBtn = document.createElement("button");
    messageBtn.classList.add("btn", "btn--message");
    messageBtn.textContent = "Message";

    actions.append(callBtn, messageBtn);

    // Assemble the card
    callCard.append(cardTop, name, homeTownRow, purposeRow, actions);

    // Append to card stack
    cardStack.appendChild(callCard);
  });

  // Apply the stack visual effect once all cards are rendered
  updateStackPositions();
}

// Function to handle the CSS stacking logic
function updateStackPositions() {
  const cards = document.querySelectorAll(".call-card");
  
  cards.forEach((card, index) => {
    // Only stack up to 4 cards (indexes 0, 1, 2, 3) based on your CSS
    if (index <= 3) {
      card.dataset.stackPosition = index;
      card.style.display = "block";
    } else {
      card.removeAttribute("data-stack-position");
      card.style.display = "none"; // Hide extra cards entirely so they don't break the layout
    }
  });
}

// Initial render
showCards();