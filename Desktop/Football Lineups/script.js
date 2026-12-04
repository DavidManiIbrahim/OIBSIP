// This array is the single source of truth for the squad.
// Rendering the board and the stat cards from it keeps both in sync.
const players = [
  { id: 1, name: "Jordan Lee", position: "Goalkeeper", number: 1, status: "Starter" },
  { id: 2, name: "Marcus Bennett", position: "Center Back", number: 4, status: "Starter" },
  { id: 3, name: "Oliver Grant", position: "Center Back", number: 2, status: "Starter" },
  { id: 4, name: "Liam Cooper", position: "Left Back", number: 5, status: "Starter" },
  { id: 5, name: "Theo Martin", position: "Right Back", number: 3, status: "Starter" },
  { id: 6, name: "Mateo Silva", position: "Defensive Midfield", number: 6, status: "Starter" },
  { id: 7, name: "Kai Thompson", position: "Center Midfield", number: 8, status: "Starter" },
  { id: 8, name: "Ethan Brooks", position: "Attacking Midfield", number: 10, status: "Starter" },
  { id: 9, name: "Leo Parker", position: "Left Wing", number: 7, status: "Starter" },
  { id: 10, name: "Elliot James", position: "Striker", number: 9, status: "Starter" },
  { id: 11, name: "Amir Hassan", position: "Right Wing", number: 11, status: "Starter" },
  { id: 12, name: "Noah Williams", position: "Center Back", number: 12, status: "Sub" },
  { id: 13, name: "Riley Carter", position: "Center Midfield", number: 16, status: "Sub" },
];

const defaultPitchPositions = {
  Striker: { x: 50, y: 12 },
  "Left Wing": { x: 20, y: 29 },
  "Attacking Midfield": { x: 50, y: 29 },
  "Right Wing": { x: 80, y: 29 },
  "Center Midfield": { x: 40, y: 47 },
  "Defensive Midfield": { x: 60, y: 58 },
  "Left Back": { x: 17, y: 74 },
  "Center Back": { x: 50, y: 74 },
  "Right Back": { x: 83, y: 74 },
  Goalkeeper: { x: 50, y: 91 },
};

const form = document.querySelector("#player-form");
const formMessage = document.querySelector("#form-message");
const starterList = document.querySelector("#starter-list");
const pitchPlayers = document.querySelector("#pitch-players");
const subList = document.querySelector("#sub-list");
const pitchEmpty = document.querySelector("#pitch-empty");
const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

function keepPlayerWithinPitch(player, card) {
  const bounds = starterList.getBoundingClientRect();
  const horizontalMargin = ((card.offsetWidth / 2 + 4) / bounds.width) * 100;
  const verticalMargin = ((card.offsetHeight / 2 + 4) / bounds.height) * 100;
  player.pitchX = clamp(player.pitchX, horizontalMargin, 100 - horizontalMargin);
  player.pitchY = clamp(player.pitchY, verticalMargin, 100 - verticalMargin);
}

function createRemoveButton(player) {
  const removeButton = document.createElement("button");
  removeButton.className = "remove-player";
  removeButton.type = "button";
  removeButton.setAttribute("aria-label", `Remove ${player.name}`);
  removeButton.textContent = "×";
  removeButton.addEventListener("click", () => {
    const playerIndex = players.findIndex((entry) => entry.id === player.id);
    if (playerIndex !== -1) {
      players.splice(playerIndex, 1);
      renderSquad();
    }
  });
  return removeButton;
}

function createPlayerCard(player) {
  const card = document.createElement("article");
  card.className = "player-card";

  const number = document.createElement("div");
  number.className = "player-number";
  number.textContent = String(player.number).padStart(2, "0");

  const info = document.createElement("div");
  info.className = "player-info";
  const name = document.createElement("div");
  name.className = "player-name";
  name.textContent = player.name;
  const position = document.createElement("div");
  position.className = "player-position";
  position.textContent = player.position;
  info.append(name, position);

  const status = document.createElement("span");
  status.className = `status-tag${player.status === "Sub" ? " sub-tag" : ""}`;
  status.textContent = player.status;

  card.append(number, info, status, createRemoveButton(player));
  return card;
}

function createPitchPlayer(player) {
  const card = document.createElement("article");
  card.className = "pitch-player";
  card.tabIndex = 0;
  card.dataset.playerId = player.id;
  card.style.left = `${player.pitchX}%`;
  card.style.top = `${player.pitchY}%`;
  card.setAttribute(
    "aria-label",
    `${player.name}, ${player.position}, jersey ${player.number}. Use arrow keys to move.`,
  );

  const jersey = document.createElement("div");
  jersey.className = "pitch-shirt";
  jersey.setAttribute("aria-label", `${player.name}, jersey number ${player.number}`);

  const name = document.createElement("span");
  name.className = "jersey-name";
  name.textContent = player.name;

  const number = document.createElement("span");
  number.className = "jersey-number";
  number.textContent = String(player.number).padStart(2, "0");

  jersey.append(name, number);
  const position = document.createElement("span");
  position.className = "pitch-player-role";
  position.textContent = player.position;

  card.append(jersey, position, createRemoveButton(player));

  card.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 || event.target.closest("button")) return;
    event.preventDefault();
    card.setPointerCapture(event.pointerId);
    card.classList.add("is-dragging");

    const updatePosition = (moveEvent) => {
      if (moveEvent.pointerId !== event.pointerId) return;
      const bounds = starterList.getBoundingClientRect();
      player.pitchX = ((moveEvent.clientX - bounds.left) / bounds.width) * 100;
      player.pitchY = ((moveEvent.clientY - bounds.top) / bounds.height) * 100;
      keepPlayerWithinPitch(player, card);
      card.style.left = `${player.pitchX}%`;
      card.style.top = `${player.pitchY}%`;
    };

    const finishDrag = (finishEvent) => {
      if (finishEvent.pointerId !== event.pointerId) return;
      updatePosition(finishEvent);
      card.classList.remove("is-dragging");
      card.removeEventListener("pointermove", updatePosition);
      card.removeEventListener("pointerup", finishDrag);
      card.removeEventListener("pointercancel", finishDrag);
      player.position = getNearestPosition(player.pitchX, player.pitchY);
      renderSquad();
    };

    card.addEventListener("pointermove", updatePosition);
    card.addEventListener("pointerup", finishDrag);
    card.addEventListener("pointercancel", finishDrag);
  });

  card.addEventListener("keydown", (event) => {
    const step = event.shiftKey ? 5 : 2;
    const movement = {
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
    }[event.key];
    if (!movement || event.target !== card) return;
    event.preventDefault();
    player.pitchX += movement[0];
    player.pitchY += movement[1];
    keepPlayerWithinPitch(player, card);
    player.position = getNearestPosition(player.pitchX, player.pitchY);
    renderSquad();
    pitchPlayers.querySelector(`[data-player-id="${player.id}"]`)?.focus();
  });

  return card;
}

function getNearestPosition(x, y) {
  return Object.entries(defaultPitchPositions).reduce((nearest, [position, point]) => {
    const distance = (x - point.x) ** 2 + (y - point.y) ** 2;
    return distance < nearest.distance ? { position, distance } : nearest;
  }, { position: "Goalkeeper", distance: Infinity }).position;
}

function renderSquad() {
  const starters = players.filter((player) => player.status === "Starter");
  const substitutes = players.filter((player) => player.status === "Sub");

  starters.forEach((player) => {
    if (Number.isFinite(player.pitchX) && Number.isFinite(player.pitchY)) return;
    const base = defaultPitchPositions[player.position] || defaultPitchPositions.Goalkeeper;
    const samePosition = starters.filter((entry) => entry.position === player.position);
    const playerIndex = samePosition.findIndex((entry) => entry.id === player.id);
    const offset = (playerIndex - (samePosition.length - 1) / 2) * 14;
    player.pitchX = clamp(base.x + offset, 8, 92);
    player.pitchY = base.y;
  });

  pitchPlayers.replaceChildren();
  subList.replaceChildren();
  pitchEmpty.hidden = starters.length > 0;
  starters.forEach((player) => pitchPlayers.append(createPitchPlayer(player)));

  if (substitutes.length === 0) {
    subList.append(createEmptyState("No substitutes yet. Add a player to the bench."));
  } else {
    substitutes.forEach((player) => subList.append(createPlayerCard(player)));
  }

  document.querySelector("#total-count").textContent = players.length;
  document.querySelector("#starter-count").textContent = starters.length;
  document.querySelector("#sub-count").textContent = substitutes.length;
  document.querySelector("#heading-count").textContent = String(players.length).padStart(2, "0");
  document.querySelector("#starter-group-count").textContent = starters.length;
  document.querySelector("#sub-group-count").textContent = substitutes.length;
}

function createEmptyState(message) {
  const emptyState = document.createElement("div");
  emptyState.className = "empty-state";
  emptyState.textContent = message;
  return emptyState;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.textContent = "";

  const formData = new FormData(form);
  const name = String(formData.get("name")).trim();
  const position = String(formData.get("position"));
  const number = Number(formData.get("number"));
  const status = String(formData.get("status"));
  const duplicateNumber = players.some((player) => player.number === number);

  if (duplicateNumber) {
    formMessage.textContent = `Jersey number ${number} is already in use.`;
    return;
  }

  players.push({
    id: players.reduce((largestId, player) => Math.max(largestId, player.id), 0) + 1,
    name,
    position,
    number,
    status,
  });
  renderSquad();
  form.reset();
  document.querySelector("#player-status").value = "Starter";
  document.querySelector("#player-name").focus();
});

renderSquad();
